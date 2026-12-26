// node camp.js src out.json act:cls [mode fight|skill|novice] : похід бота; act 0 = увесь похід підряд з першого акту
const {load}=require('./h.js'),fs=require('fs');const [,,src,out,spec,md='fight',mx='120']=process.argv;const[a,k]=spec.split(':');const J=JSON.parse(fs.readFileSync(__dirname+'/bot4.json','utf8'));
let B=J.BOT.replace("const c=new MessageChannel();c.port1.onmessage=r;c.port2.postMessage(0)","r()").replace("  if(mode=='cine')","  RT(D);\n  if(mode=='cine')");
if(a=='0')B=B.replace("if(aN_<5&&S.a.n==aN_*3&&S.tw==7)","if(0)");
B=B.replace("if(deaths>25)","if(deaths>"+(a=='0'?120:40)+")");
const rp=(x,y)=>{if(!B.includes(x))throw Error('нема '+x);B=B.replace(x,y)};
if(md=='skill'){rp("if(t.t<.2&&Math.random()<.07)","if(t.t<.22&&Math.random()<.5)");rp("if(l<1.4&&Math.random()<.12)","if(l<1.1&&P.roll<=0&&Math.random()<.5)");
 // бачить замах ближнього ворога й іноді відкочується чи відступає
 rp("  if(P.hp<sf.life*(nw?","  {const w=es.filter(z=>z.hp>0&&z.st=='wind'&&z.d.ai!='r'&&!z.d.boss&&Math.hypot(z.x-P.x,z.y-P.y)<z.r+1.5);if(w.length>1||w.length&&w[0].wm>.4){const z=w[0],l=Math.hypot(P.x-z.x,P.y-z.y)||1;if(z.t<.2){v=[(P.x-z.x)/l,(P.y-z.y)/l];if(w.length>1&&Math.random()<.08){P.lx=v[0];P.ly=v[1];P.mv=1;dodge()}}}}\n  if(P.hp<sf.life*(nw?")}
const PRE=`var LG__={},CR__=null,SR__='',HP0__=0;var UK__='';
{const h0=hurt;hurt=function(d,s){const a=P.hp,r=h0(d,s);if(P.hp<a&&CR__){const f=(a-Math.max(0,P.hp))/sf.life;CR__.dm+=f;CR__.nh++;CR__.H.push([+T.toFixed(2),+f.toFixed(3),s?(s.d&&s.d.boss?'B':s.el?'E':s.ep?'E':'n'):'t',s&&s.k||'']);HP0__=P.hp;if(P.hp<=0)CR__.D.push(CR__.H.slice(-8).map(x=>x[2]+x[3]+' '+(x[1]*100|0)+'% -'+(T-x[0]).toFixed(1)))}return r}}
{const f0=flask;flask=function(m){const h=P.heal>0?P.heal:0,r=f0(m);if(!m&&P.heal>h&&CR__)CR__.fl++;return r}}
function RT(D){if(!S||!S.a||!P)return;const w=S.a.n+'/'+S.tw;if(w!=SR__){SR__=w;CR__=LG__[w]=LG__[w]||{t:0,tf:0,dm:0,nh:0,d:0,fl:0,H:[],D:[],lv:S.p.lv,life:sf.life,arm:sf.arm|0,k:0,low:0,min:1};UK__=S.p.kills}
 CR__.t+=D;const F=es.some(e=>e.hp>0&&e.st!='idle'&&!e.sleep&&Math.hypot(e.x-P.x,e.y-P.y)<9);if(F){CR__.tf+=D;if(P.hp<sf.life*.35)CR__.low+=D}CR__.k+=S.p.kills-UK__;UK__=S.p.kills;CR__.lv2=S.p.lv;if(P.hp>0)CR__.min=Math.min(CR__.min,P.hp/sf.life);if(P.hp<=0&&!CR__.x){CR__.x=1;CR__.d++}if(P.hp>0)CR__.x=0}`;
(async()=>{const g=load(src);if(g.errs.length)console.log(g.errs);if(process.env.PRE)g.run(process.env.PRE,'env');g.run(PRE,'pre');g.run('(()=>{'+B+'})()','bot');const t0=Date.now();
 const r=await g.run('('+J.SET+')','set')([a=='0'?1:+a,k,+mx,md=='novice'?1:0]);const L=JSON.parse(g.run('JSON.stringify(LG__)'));
 for(const w in L){const c=L[w];let b=0;const H=c.H;for(let i=0;i<H.length;i++){let s=0;for(let j=i;j<H.length&&H[j][0]-H[i][0]<=3;j++)s+=H[j][1];b=Math.max(b,s);H[i].b=s}c.b3=+b.toFixed(2);const bs=H.map(h=>h.b).sort((x,y)=>x-y);c.b390=bs.length?+bs[bs.length*.9|0].toFixed(2):0;const q=t=>{const z=H.filter(h=>h[2]==t).map(h=>h[1]);return z.length?[+(z.reduce((x,y)=>x+y)/z.length).toFixed(3),Math.max(...z),z.length]:0};c.by={n:q('n'),E:q('E'),B:q('B'),t:q('t')};delete c.H}
 fs.writeFileSync(out,JSON.stringify({spec,md,end:r[r.length-1],log:r.filter(x=>/ЗАСТ|ПОМ|ЗАБАГ|БОС|НЕМА|ПОРОЖ|ТАЙМ|ЧАС|КІН|ПРОЙД/.test(x)),sec:(Date.now()-t0)/1000,L}));process.exit()})().catch(e=>{fs.writeFileSync(out,JSON.stringify({spec,end:'EXC '+e.stack}));process.exit(1)});
