// node stat.js src : частка здоров'я за один удар, статично, для кожного героя й локації
const {load}=require('./h.js'),fs=require('fs');const src=process.argv[2]||__dirname+'/../../../src',CL=(process.argv[3]||'bar,ama,sor,nec,pal,dru,asa,spe').split(',');
const J=JSON.parse(fs.readFileSync(__dirname+'/bot4.json','utf8'));const sp=J.BOT.match(/const spend=[\s\S]*?stats\(\)\};\n/)[0],bt=J.BOT.match(/const BT=\{.*?\};/)[0];
const LV=(process.env.LV||'2,8,14,16,19,22,24,26,28,30,32,34,35,37,38').split(',').map(Number);const out={};
const g=load(src);if(g.errs.length)console.log(g.errs);const r=c=>g.run(c,'m');
r(`warm=()=>{};save=()=>{};A2R=3;A3R=7;A4R=7;A5R=1;for(const q of[...A2F,...A3F,...A4F,...A5F])BS[q]={m:{},im:null};frame=()=>({width:20,height:40,oy:36,top:4});AK.cur='Т';var mkSpend=()=>{${bt}BT.dru=0;BT.asa=0;BT.spe=0;let id0=0;${sp};return spend};
function setH(k,lv,n){S={v:2,p:newHero(k),a:null};P=null;Object.assign(S.p,{pr:1,kd:1,rg:1,wk:1,chr:1,lv,pt:lv+3,ap:lv*4+(lv>10?8:0),acts:n/3|0});n<3?newArea(n):n<6?a2New(n):a3New(n);S.tw=1;
 for(let i=0;i<(lv<4?5:45);i++){const q=mk2(lv,Math.random()<(lv<4?0:.25)?2:1,k);q.un=0;stats();if(better(q))equip(q)}S.p.bag=[];S.p.qr={};if(n>0)S.p.qr.lit=2;if(n>3)S.p.qr.vug=2;if(n>6)S.p.qr.plid=2;if(n>8)S.p.qr.isk=2;if(n>11)S.p.qr.rosa=2;
 stats();P={x:75,y:75,hp:1e9,mp:1,dir:1,sk:{},bf:{},roll:0,rcd:0,inv:0,spin:0,hit:0,last:0,de:0,dcd:0};stats();try{mkSpend()()}catch(e){self.SE=e.message}stats();P.hp=sf.life;S.tw=0;S.a.dt_=0}
function one(d,s){sf.dod=0;P.hp=sf.life;P.inv=0;P.es=0;P.stT=T+9;hurt(d,s);return (sf.life-P.hp)/sf.life}`);
for(let n=0;n<15;n++){for(const c of CL){r(`setH('${c}',${LV[n]},${n})`);const o=JSON.parse(r(`(()=>{const A=AREA[${n}],L=lvA(${n}),B=MOB[A.mb];const o={L,life:sf.life,arm:sf.arm|0,reg:sf.reg/sf.life,ls:sf.ls,pw:power()};let s=0,w=0;o.k={};for(const [k,q] of A.m){const m=mkMob({k,lv:L,el:0,pk:1,x:70,y:70,id:null});const f=one(m.dm,null);o.k[k]=+(f*100).toFixed(1);s+=f*q;w+=q}o.n=s/w;const e=mkMob({k:A.m[0][0],lv:L+1,el:2,pk:1,x:70,y:70,id:null});o.e=one(e.dm,null);S.tw=2;const b=mkMob({k:A.mb,lv:L+2,el:0,pk:1,x:70,y:70,id:null});o.b=one(b.dm,null);S.tw=0;o.hp=mkMob({k:A.m[0][0],lv:L,el:0,pk:1,x:1,y:1,id:null}).mx/power();return JSON.stringify(o)})()`));(out[n]=out[n]||{})[c]=o}}
if(r('self.SE'))console.log('SE',r('self.SE'));
const pc=x=>(x*100).toFixed(1).padStart(5);
for(const[t,f]of[['звичайний удар %','n'],['лютий ватажок %','e'],['бос, базовий удар %','b']]){console.log(t.padEnd(22),CL.map(c=>c.padStart(5)).join(' '),'  сер');for(let n=0;n<15;n++){const v=CL.map(c=>out[n][c][f]);console.log(('лок '+n+' рів'+LV[n]+'/'+out[n][CL[0]].L).padEnd(22),v.map(pc).join(' '),pc(v.reduce((a,b)=>a+b)/v.length))}}
console.log('здоров.',[0,2,5,8,11,14].map(n=>n+': '+CL.map(c=>out[n][c].life+'/'+out[n][c].arm+'/r'+(out[n][c].reg*100).toFixed(1)+'/ls'+out[n][c].ls.toFixed(1)).join(' ')).join('\n'));console.log(JSON.stringify([0,1,2,3,5,8,11,14].map(n=>out[n].bar.k)));process.exit();
