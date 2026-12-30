// node meas.js <src> cls out.json [gems] : чого вартий кожен самоцвіт у кожному гнізді. Одиниця шкоди: сила удару героя за секунду
const{load}=require('./h.js'),fs=require('fs');const[,,src,CL,out,only]=process.argv;const g=load(src);if(g.errs.length)console.log(g.errs);const r=c=>g.run(c);
r(`AK.cur='Т';save=()=>{};var DMG=0,HURT=0,CC=0,HEAL=0,PW0=1,NEW=typeof DP!='undefined';
{const h0=hit;hit=function(e,m,o){const a=e.hp,x=h0(e,m,o);if(e.hp<a)DMG+=(a-e.hp)/PW0;return x};const u0=hurt;hurt=function(d,s){const a=P.hp,x=u0(d,s);if(P.hp<a)HURT+=(a-P.hp)/sf.life;return x}}
function setup(cls,sl,k,bs_,lv){S={v:2,p:newHero(cls),a:{n:1,seed:5,sh:[1,1,1],dead:[],ch:[],sr:[],br:[],wp:[],cp:0,fog:'0'.repeat(FG*FG),bd:1},tw:2};const p=S.p;p.lv=lv||14;p.kills=900;p.pr=p.kd=p.rg=1;p.eq.ds=p.eq.d2=p.eq.d3=null;p.pv=[];
 M=genArena(0);M.obj=[];for(let i=0;i<N*N;i++)if(!M.g[i]&&M.wl[i]==4)M.g[i]=1;P=null;stats();const C=M.ar||{x:75,y:75};
 P={x:C.x,y:C.y,hp:1,mp:9999,dir:1,fr:0,at:0,atm:1,cd:0,sk:{},bf:{},roll:0,rcd:0,inv:0,spin:0,hit:0,lx:1,ly:0,last:0,bl:0,sc:0,at_:0,goal:null,de:60,dcd:0};stats();PW0=power();p.eq[sl]=k?mkDs(k,1):null;stats();P.hp=sf.life;P.mp=sf.mana;
 al=[];pr_=[];tel=[];dr=[];fx=[];fire=[];nums=[];corp=[{k:'zomb',x:C.x+3,y:C.y+2,dir:1,age:9},{k:'zomb',x:C.x-3,y:C.y+1,dir:1,age:9}];es=[];boss=null;lat.length=0;win=0;mode='play';banner=null;
 if(bs_){const m=mkMob({k:'knig',el:0,x:C.x+3,y:C.y,lv:14,pk:1,id:null});m.d={...m.d,boss:1};m.hp=m.mx=1e9;m.st='chase';m.bossd=1;es.push(m)}else for(let i=0;i<9;i++){const a=i*TAU/9,m=mkMob({k:['zomb','skel','knig'][i%3],el:0,x:C.x+Math.cos(a)*(3+i%3),y:C.y+Math.sin(a)*(3+i%3),lv:14,pk:1,id:null});m.hp=m.mx=1e9;m.st='chase';es.push(m)}
 DMG=HURT=CC=HEAL=0}
const _ba=bossAI;bossAI=function(e,dt,dx,dy,d,sl,dm){if(!e.bossd)return _ba(e,dt,dx,dy,d,sl,dm);if(d>e.r+.9){go(e,dx/d,dy/d,e.v*.8*sl,dt);return 1}if(e.cd<=0){dm(e.dm);e.cd=1.3}return 1};
function simu(sl,k,sec,mel){const D=1/30;for(let i=0;i<sec*30;i++){__sim+=D;const e=near_(P.x,P.y,30);In.wv=null;P.hp=sf.life*.6;const u0=HURT;if(e){const d=Math.hypot(e.x-P.x,e.y-P.y);if(P.cd<=0&&(!mel||d<e.r+2)){cast('atk',e.x,e.y)}else if(mel&&d>e.r+1.2)In.wv=[(e.x-P.x)/d,(e.y-P.y)/d];if(sl=='ds'&&k&&P.de>=DSP[k].co&&P.dcd<=0&&castDs(e.x,e.y))P.dsx=T+1}
  if(i%150==149){const a=i*2;P.lx=Math.cos(a);P.ly=Math.sin(a);P.mv=1;dodge()}
  for(const z of es)if(z.fz>0||z.sn>0||z.fe_>T)CC+=D/es.length;const pk=es.length>2;if(pk&&i%45==20){const z=es[i%es.length];if(NEW&&S.p.eq.d2){const Q=dqP();if(Q&&Q.kill)dqOn(()=>Q.kill(z,dqM,P.dv))}if(corp.length<8)corp.push({k:'zomb',x:z.x,y:z.y,dir:1,age:9})}
  if(pk&&i%240==60)dsTrg('kill',es[0].x,es[0].y);if(i%420==200)dsTrg('low',es[0].x,es[0].y);if(NEW&&i%360==100)dsTrg('flask');step(D);HEAL+=(P.hp-sf.life*.6)/sf.life+HURT-u0;es.forEach((e,j)=>{e.hp=1e9*(1-.78*((T*.07+j/9)%1))})}}`);
const res={},mel=['bar','pal','asa','spe','mnk'].includes(CL),SEC=+process.env.SEC||14;
const one=(sl,k,b)=>{r(`setup('${CL}','${sl}',${k?`'${k}'`:'null'},${b})`);try{r(`simu('${sl}',${k?`'${k}'`:'null'},${SEC},${mel})`)}catch(e){res.err=(res.err||[]).concat(k+' '+sl+' '+e.stack.slice(0,300))}return[+(r('DMG')/SEC).toFixed(2),+(r('HURT-HEAL')/SEC).toFixed(3),+(r('CC')/SEC).toFixed(2)]};
const av=(k,n)=>['ds','d2','d3'].reduce((o,s)=>{o[s]=[0,1].map(b=>{const L=[...Array(n)].map(()=>one(s,k,b));return[0,1,2].map(i=>+(L.reduce((a,q)=>a+q[i],0)/n).toFixed(3))});return o},{});
res.base=av(null,3);for(const k of(only?only.split(','):r('DSK.join()').split(',')))res[k]=av(k,1);
fs.writeFileSync(out,JSON.stringify(res));if(res.err)console.log(CL,[...new Set(res.err)].slice(0,6).join('\n'));process.exit()
