-- Хмарні акаунти Vesperith (Supabase, схема private + тонкі обгортки в public).
-- Таблиці закриті для всіх ключів: гра бачить лише функції vs_*, і кожна сама перевіряє пароль або сесію.
-- Зберігаємо тільки нік, відбиток пароля, відбиток коду порятунку й сейв. Ні пошти, ні імені, ні адреси.

alter default privileges for role postgres revoke execute on functions from public;
alter default privileges for role postgres in schema public revoke all on tables from anon, authenticated, service_role;
alter default privileges for role postgres in schema public revoke all on sequences from anon, authenticated, service_role;
alter default privileges for role postgres in schema public revoke all on functions from anon, authenticated, service_role;

create schema private;
revoke all on schema private from public;
grant usage on schema private to anon;

create table private.players(
  id bigint generated always as identity primary key,
  nick text not null check (nick ~ '^[0-9A-Za-zА-Яа-яЁёІіЇїЄєҐґ_-]{3,16}$'),
  nkey text not null unique,
  pass text not null,           -- bcrypt; сам пароль на сервер не приходить, браузер шле його PBKDF2
  rescue bytea not null,        -- sha256 коду порятунку (100 випадкових бітів)
  made timestamptz not null default now()
);
create table private.saves(
  player bigint primary key references private.players on delete cascade,
  rev integer not null,
  data text not null check (octet_length(data) <= 131072),
  at timestamptz not null default now()
);
create table private.sessions(
  hash bytea primary key,       -- sha256 жетона; жетон знає лише браузер гравця
  player bigint not null references private.players on delete cascade,
  made timestamptz not null default now(),
  used timestamptz not null default now()
);
create index sessions_player on private.sessions(player);
create table private.hits(k text primary key, n integer not null, since timestamptz not null);
create index hits_since on private.hits(since);
create table private.salt(one boolean primary key default true check (one), s bytea not null);
insert into private.salt(s) values (extensions.gen_random_bytes(32));

alter table private.players enable row level security;
alter table private.saves enable row level security;
alter table private.sessions enable row level security;
alter table private.hits enable row level security;
alter table private.salt enable row level security;
revoke all on all tables in schema private from public, anon, authenticated, service_role;

-- лічильник спроб: true, поки ліміт не вичерпано. Рядок замикається, тож паралельні спроби стають у чергу
create function private.hit(kind text, who text, lim integer, win interval) returns boolean
language plpgsql security definer set search_path = '' as $$
declare c integer; key text;
begin
  select kind || encode(extensions.hmac(convert_to(who,'UTF8'), s, 'sha256'), 'hex') into key from private.salt;
  insert into private.hits as h values (key, 1, now())
  on conflict (k) do update set
    n = case when h.since < now() - win then 1 else h.n + 1 end,
    since = case when h.since < now() - win then now() else h.since end
  returning h.n into c;
  return c <= lim;
end $$;
create function private.unhit(kind text, who text) returns void
language sql security definer set search_path = '' as $$
  delete from private.hits where k = (select kind || encode(extensions.hmac(convert_to(who,'UTF8'), s, 'sha256'), 'hex') from private.salt)
$$;

-- адреса потрібна лише лічильнику спроб і лежить там тільки солоним відбитком, добу
create function private.addr() returns text
language plpgsql stable security definer set search_path = '' as $$
declare h json; a text;
begin
  h := nullif(current_setting('request.headers', true), '')::json;
  a := coalesce(nullif(trim(h->>'cf-connecting-ip'), ''), nullif(trim(split_part(h->>'x-forwarded-for', ',', 1)), ''), 'none');
  if a like '%:%' then a := network(set_masklen(a::inet, 64))::text; end if;
  return a;
exception when others then return 'none';
end $$;

create function private.nkey(n text) returns text
language sql immutable set search_path = '' as $$ select lower(normalize(coalesce(n,''), nfkc)) $$;

-- службові імена зайняті назавжди, зокрема написані схожими літерами
create function private.taboo(n text) returns boolean
language sql immutable set search_path = '' as $$
  select translate(private.nkey(n), 'aeiopcyxkmthb0134ё_-', 'аеіорсухкмтнвоізче') in
   (select translate(x, 'aeiopcyxkmthb0134ё_-', 'аеіорсухкмтнвоізче') from unnest(array[
    'адмін','админ','admin','administrator','адміністратор','администратор','тестовий','тестовый','тест','test','tester','гість','гость','guest','root','system','vesperith','весперіт','claude','розробник','developer','moderator','модератор']) x)
$$;

create function private.okpass(p text) returns boolean
language sql immutable set search_path = '' as $$ select coalesce(p ~ '^p[A-Za-z0-9+/]{43}=$', false) $$;

create function private.session(pid bigint) returns text
language plpgsql security definer set search_path = '' as $$
declare t text := encode(extensions.gen_random_bytes(32), 'hex');
begin
  delete from private.sessions where used < now() - interval '180 days';
  delete from private.hits where since < now() - interval '1 day';
  delete from private.sessions where hash in (select hash from private.sessions where player = pid order by used desc, made desc offset 7);
  insert into private.sessions(hash, player) values (extensions.digest(t, 'sha256'), pid);
  return t;
end $$;

create function private.rescue() returns text
language sql volatile security definer set search_path = '' as $$
  select string_agg(substr('23456789ABCDEFGHJKMNPQRSTVWXYZ99', 1 + (get_byte(b, i) & 31), 1) || case when i in (4,9,14) then '-' else '' end, '' order by i)
  from (select extensions.gen_random_bytes(20) b offset 0) q, generate_series(0, 19) i
$$;
create function private.rhash(c text) returns bytea
language sql immutable set search_path = '' as $$
  select extensions.digest(regexp_replace(upper(coalesce(c,'')), '[^0-9A-Z]', '', 'g'), 'sha256')
$$;

create function private.who(token text) returns bigint
language plpgsql security definer set search_path = '' as $$
declare p bigint; u timestamptz;
begin
  if token is null or token !~ '^[0-9a-f]{64}$' then return null; end if;
  select player, used into p, u from private.sessions where hash = extensions.digest(token, 'sha256') and used > now() - interval '180 days';
  if p is not null and u < now() - interval '1 day' then
    update private.sessions set used = now() where hash = extensions.digest(token, 'sha256');
  end if;
  return p;
end $$;

create function private.signup(nick text, pass text) returns json
language plpgsql security definer set search_path = '' as $$
declare a text := private.addr(); pid bigint; code text;
begin
  if nick is null or nick !~ '^[0-9A-Za-zА-Яа-яЁёІіЇїЄєҐґ_-]{3,16}$' or not private.okpass(pass) then return json_build_object('ok', false, 'e', 'bad'); end if;
  if private.taboo(nick) then return json_build_object('ok', false, 'e', 'taken'); end if;
  if not private.hit('new', a, 20, '1 hour') then return json_build_object('ok', false, 'e', 'slow'); end if;
  if exists (select 1 from private.players p where p.nkey = private.nkey(signup.nick)) then return json_build_object('ok', false, 'e', 'taken'); end if;
  if not private.hit('made', a, 6, '1 day') then return json_build_object('ok', false, 'e', 'slow'); end if;
  if (select count(*) from private.players) >= 3000 or pg_database_size(current_database()) > 400000000 then return json_build_object('ok', false, 'e', 'full'); end if;
  code := private.rescue();
  insert into private.players(nick, nkey, pass, rescue)
  values (signup.nick, private.nkey(signup.nick), extensions.crypt(signup.pass, extensions.gen_salt('bf', 10)), private.rhash(code))
  on conflict (nkey) do nothing returning id into pid;
  if pid is null then return json_build_object('ok', false, 'e', 'taken'); end if;
  return json_build_object('ok', true, 'nick', signup.nick, 't', private.session(pid), 'code', code, 'rev', 0);
end $$;

-- однакова відповідь і однаковий час для чужого ніка й для хибного пароля
create function private.check_pass(nick text, pass text) returns bigint
language plpgsql security definer set search_path = '' as $$
declare r record;
begin
  select p.id, p.pass into r from private.players p where p.nkey = private.nkey(check_pass.nick);
  if extensions.crypt(coalesce(check_pass.pass, ''), coalesce(r.pass, '$2a$10$abcdefghijklmnopqrstuuJ8Jx1m9vP0aVt2k9JqkqQ5bO1n2xW9C')) = r.pass then return r.id; end if;
  return null;
end $$;

create function private.gate(nick text) returns boolean
language plpgsql security definer set search_path = '' as $$
declare a text := private.addr(); k text := private.nkey(left(nick, 40));
begin
  if not private.hit('ip', a, 40, '1 hour') then return false; end if;
  if not private.hit('ipn', a || ' ' || k, 8, '15 minutes') then return false; end if;
  return private.hit('nick', k, 60, '1 hour');
end $$;
create function private.pass_ok(nick text) returns void
language sql security definer set search_path = '' as $$
  select private.unhit('ipn', private.addr() || ' ' || private.nkey(left(nick, 40)))
$$;

create function private.login(nick text, pass text) returns json
language plpgsql security definer set search_path = '' as $$
declare pid bigint;
begin
  if not private.gate(nick) then return json_build_object('ok', false, 'e', 'slow'); end if;
  pid := private.check_pass(nick, pass);
  if pid is null then return json_build_object('ok', false, 'e', 'wrong'); end if;
  perform private.pass_ok(nick);
  return json_build_object('ok', true, 'nick', (select p.nick from private.players p where p.id = pid), 't', private.session(pid), 'rev', coalesce((select s.rev from private.saves s where s.player = pid), 0));
end $$;

create function private.recover(nick text, code text, pass text) returns json
language plpgsql security definer set search_path = '' as $$
declare pid bigint; fresh text;
begin
  if not private.okpass(pass) then return json_build_object('ok', false, 'e', 'bad'); end if;
  if not private.gate(nick) then return json_build_object('ok', false, 'e', 'slow'); end if;
  select p.id into pid from private.players p where p.nkey = private.nkey(recover.nick) and p.rescue = private.rhash(recover.code);
  if pid is null then return json_build_object('ok', false, 'e', 'wrong'); end if;
  fresh := private.rescue();
  update private.players p set pass = extensions.crypt(recover.pass, extensions.gen_salt('bf', 10)), rescue = private.rhash(fresh) where p.id = pid;
  delete from private.sessions where player = pid;
  perform private.pass_ok(nick);
  return json_build_object('ok', true, 'nick', (select p.nick from private.players p where p.id = pid), 't', private.session(pid), 'code', fresh, 'rev', coalesce((select s.rev from private.saves s where s.player = pid), 0));
end $$;

create function private.pull(token text, have integer) returns json
language plpgsql security definer set search_path = '' as $$
declare pid bigint := private.who(token); s record;
begin
  if pid is null then return json_build_object('ok', false, 'e', 'auth'); end if;
  if not private.hit('pull', pid::text, 200, '10 minutes') then return json_build_object('ok', false, 'e', 'slow'); end if;
  select rev, data, at into s from private.saves where player = pid;
  if not found then return json_build_object('ok', true, 'rev', 0); end if;
  return json_build_object('ok', true, 'rev', s.rev, 'at', (extract(epoch from s.at) * 1000)::bigint, 'data', case when s.rev is distinct from have then s.data end);
end $$;

-- base: яку версію бачив браузер. Не збіглася: нічого не перезаписуємо, а віддаємо ту, що в хмарі
create function private.push(token text, base integer, data text) returns json
language plpgsql security definer set search_path = '' as $$
declare pid bigint := private.who(token); s record; r integer;
begin
  if pid is null then return json_build_object('ok', false, 'e', 'auth'); end if;
  if data is null or octet_length(data) > 131072 or data !~ '^BG1\.[A-Za-z0-9+/]+={0,2}$' then return json_build_object('ok', false, 'e', 'bad'); end if;
  if not private.hit('push', pid::text, 60, '10 minutes') then return json_build_object('ok', false, 'e', 'slow'); end if;
  if base = 0 then
    if pg_database_size(current_database()) > 450000000 then return json_build_object('ok', false, 'e', 'full'); end if;
    insert into private.saves(player, rev, data) values (pid, 1, push.data) on conflict (player) do nothing returning rev into r;
  else
    update private.saves v set rev = v.rev + 1, data = push.data, at = now() where v.player = pid and v.rev = push.base returning v.rev into r;
  end if;
  if r is not null then return json_build_object('ok', true, 'rev', r, 'at', (extract(epoch from now()) * 1000)::bigint); end if;
  select v.rev, v.data, v.at into s from private.saves v where v.player = pid;
  if not found then return json_build_object('ok', false, 'e', 'differs', 'rev', 0); end if;
  return json_build_object('ok', false, 'e', 'differs', 'rev', s.rev, 'at', (extract(epoch from s.at) * 1000)::bigint, 'data', s.data);
end $$;

create function private.password(token text, old text, pass text) returns json
language plpgsql security definer set search_path = '' as $$
declare pid bigint := private.who(token); n text;
begin
  if pid is null then return json_build_object('ok', false, 'e', 'auth'); end if;
  if not private.okpass(pass) then return json_build_object('ok', false, 'e', 'bad'); end if;
  select p.nick into n from private.players p where p.id = pid;
  if not private.gate(n) then return json_build_object('ok', false, 'e', 'slow'); end if;
  if private.check_pass(n, old) is distinct from pid then return json_build_object('ok', false, 'e', 'wrong'); end if;
  update private.players p set pass = extensions.crypt(password.pass, extensions.gen_salt('bf', 10)) where p.id = pid;
  delete from private.sessions where player = pid and hash <> extensions.digest(token, 'sha256');
  perform private.pass_ok(n);
  return json_build_object('ok', true);
end $$;

create function private.newcode(token text, pass text) returns json
language plpgsql security definer set search_path = '' as $$
declare pid bigint := private.who(token); n text; fresh text;
begin
  if pid is null then return json_build_object('ok', false, 'e', 'auth'); end if;
  select p.nick into n from private.players p where p.id = pid;
  if not private.gate(n) then return json_build_object('ok', false, 'e', 'slow'); end if;
  if private.check_pass(n, pass) is distinct from pid then return json_build_object('ok', false, 'e', 'wrong'); end if;
  fresh := private.rescue();
  update private.players p set rescue = private.rhash(fresh) where p.id = pid;
  perform private.pass_ok(n);
  return json_build_object('ok', true, 'code', fresh);
end $$;

create function private.logout(token text) returns json
language plpgsql security definer set search_path = '' as $$
begin
  if token ~ '^[0-9a-f]{64}$' then delete from private.sessions where hash = extensions.digest(token, 'sha256'); end if;
  return json_build_object('ok', true);
end $$;

create function private.leave(token text, pass text) returns json
language plpgsql security definer set search_path = '' as $$
declare pid bigint := private.who(token); n text;
begin
  if pid is null then return json_build_object('ok', false, 'e', 'auth'); end if;
  select p.nick into n from private.players p where p.id = pid;
  if not private.gate(n) then return json_build_object('ok', false, 'e', 'slow'); end if;
  if private.check_pass(n, pass) is distinct from pid then return json_build_object('ok', false, 'e', 'wrong'); end if;
  delete from private.players where id = pid;
  perform private.pass_ok(n);
  return json_build_object('ok', true);
end $$;

-- те, що видно з гри: обгортки без власних прав
create function public.vs_signup(nick text, pass text) returns json language sql volatile security invoker set search_path = '' as $$ select private.signup(nick, pass) $$;
create function public.vs_login(nick text, pass text) returns json language sql volatile security invoker set search_path = '' as $$ select private.login(nick, pass) $$;
create function public.vs_recover(nick text, code text, pass text) returns json language sql volatile security invoker set search_path = '' as $$ select private.recover(nick, code, pass) $$;
create function public.vs_pull(token text, have integer) returns json language sql volatile security invoker set search_path = '' as $$ select private.pull(token, have) $$;
create function public.vs_push(token text, base integer, data text) returns json language sql volatile security invoker set search_path = '' as $$ select private.push(token, base, data) $$;
create function public.vs_password(token text, old text, pass text) returns json language sql volatile security invoker set search_path = '' as $$ select private.password(token, old, pass) $$;
create function public.vs_newcode(token text, pass text) returns json language sql volatile security invoker set search_path = '' as $$ select private.newcode(token, pass) $$;
create function public.vs_logout(token text) returns json language sql volatile security invoker set search_path = '' as $$ select private.logout(token) $$;
create function public.vs_leave(token text, pass text) returns json language sql volatile security invoker set search_path = '' as $$ select private.leave(token, pass) $$;

revoke all on all functions in schema private from public, anon, authenticated, service_role;
revoke all on all functions in schema public from public, anon, authenticated, service_role;
grant execute on function private.signup(text, text), private.login(text, text), private.recover(text, text, text), private.pull(text, integer), private.push(text, integer, text), private.password(text, text, text), private.newcode(text, text), private.logout(text), private.leave(text, text) to anon;
grant execute on function public.vs_signup(text, text), public.vs_login(text, text), public.vs_recover(text, text, text), public.vs_pull(text, integer), public.vs_push(text, integer, text), public.vs_password(text, text, text), public.vs_newcode(text, text), public.vs_logout(text), public.vs_leave(text, text) to anon;
