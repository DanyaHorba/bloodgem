-- гра не збирає пошти: вбудована реєстрація Supabase за поштою вимкнена, щоб з відкритим ключем туди нічого не записали
create function private.no_mail() returns trigger language plpgsql security definer set search_path = '' as $$
begin raise exception 'mail accounts are off'; end $$;
create trigger no_mail before insert on auth.users for each row execute function private.no_mail();
