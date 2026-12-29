// node nu.js src теки(JSON з best.js, наприклад /tmp/p/мітка) клас рівень:локація [очок] : чи варті особливі вміння своїх очок.
// Найсильніша збірка героя проти тієї ж збірки, де очки перейшли з іншого вміння в особливе й воно б'є щоразу, як перезарядиться. 1.00 = так само сильно.
const fs=require('fs'),{r}=require('./lib.js').open(process.argv[2]);const c=process.argv[4],[lv,n]=process.argv[5].split(':').map(Number),SEC=+(process.env.SEC||28);
r(`setB('${c}',${lv},${n})`);const B=JSON.parse(fs.readFileSync(process.argv[3]+'.'+c+'.'+lv))[0];
r(`{const F=${process.env.FX||'{}'};for(const k in F)SKL[k].m*=F[k];if(${+process.env.FA||1}!=1)for(const k in SKL)if(SKL[k].tr==3&&SKL[k].m)SKL[k].m*=${+process.env.FA||1}}`);
const ev=(sk,m,nu)=>JSON.parse(r(`(()=>{const p=S.p;p.sk=${JSON.stringify(sk)};p.au=null;P.bf={};P.ge=[];P.nw_=null;P.nx_=0;P.se_=0;stats();const f=fight('${m}',${n},${SEC},${nu?`'${nu}'`:0});f.v=Math.sqrt(f.s*f.p);return JSON.stringify(f)})()`));
const b0=ev(B.sk,B.m);let o=`${c} ${lv} ${b0.v.toFixed(2)} ${B.nm}`;
for(const i of[0,1]){const id=c+'3'+i;o+='\n   '+r(`SKL['${id}'].nm`).padEnd(18);for(const q of(process.argv[6]||'1,5,10,15').split(',').map(Number)){let best=null;
 for(const from of['main','oth','even']){const sk={...B.sk};let left=q;const ks=()=>Object.keys(sk).filter(k=>sk[k]>1&&(from!='main'||k==B.m)&&(from!='oth'||k!=B.m)).sort((x,y)=>sk[y]-sk[x]);while(left>0){const k=ks()[0];if(!k)break;sk[k]--;left--}if(left)continue;sk[id]=q;const f=ev(sk,B.m,id);if(!best||f.v>best.v)best=f}
 o+=best?` | ${q}: ${(best.v/b0.v).toFixed(2)} (бос ${(best.s/b0.s).toFixed(2)} зграя ${(best.p/b0.p).toFixed(2)})`:` | ${q}: -`}}
console.log(o);if(r('self.SE'))console.log(r('self.SE'));process.exit();
