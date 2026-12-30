// node best.js src клас рівень:локація [сек] : найсильніша розкладка очок (жадібний пошук) і її шкода; пише JSON у OUT.клас.рівень
const fs=require('fs'),{r}=require('./lib.js').open(process.argv[2]);const c=process.argv[3],[lv,n]=process.argv[4].split(':').map(Number),SEC=+(process.argv[5]||8);
r(`setB('${c}',${lv},${n})`);
const R=JSON.parse(r(`(()=>{const c='${c}',lv=${lv},n=${n},SC=${SEC},p=S.p,PT_=PT(lv),st=lv>25?4:lv>14?3:lv>8?2:1;const ids=Object.keys(SKL).filter(i=>SKL[i].cls==c);
 const need=(sk,id)=>{const K=SKL[id],o=[];for(let i=0;i<K.i;i++){const q=c+K.tr+i;if(!sk[q])o.push(q)}return o};
 const ev=(sk,m)=>{p.sk={...sk};p.au=null;P.bf={};stats();const f=fight(m,n,SC);f.v=Math.sqrt(f.s*f.p);f.life=sf.life;f.arm=sf.arm|0;f.ls=+sf.ls.toFixed(1);return f};
 const res=[];const mains=ids.filter(i=>(ROT[c]&&SKL[i].k=='x'&&SKL[i].tr<3||!['x','pas','tele','curse','buff','aura'].includes(SKL[i].k))&&lv>=SKL[i].rq&&SKL[i].i<PT_).map(m=>{const sk={};for(const q of need(sk,m))sk[q]=1;sk[m]=Math.min(20,PT_-Object.keys(sk).length);return[m,ev(sk,m).v]}).sort((a,b)=>b[1]-a[1]).slice(0,4).map(x=>x[0]);
 for(const m of mains){let sk={},left=PT_;for(const q of need(sk,m)){sk[q]=1;left--}sk[m]=1;left--;let cur=ev(sk,m);
  while(left>0){let b=null;for(const id of ids){const K=SKL[id];if(lv<K.rq||(sk[id]||0)>=20||K.k=='tele'||K.k=='x'&&(!ROT[c]||K.tr==3))continue;if(!['pas','buff','aura','curse','sum'].includes(K.k)&&K.tr!=SKL[m].tr&&!ROT[c])continue;const s={...sk},nd=need(sk,id);let k=Math.min(left,Math.max(st,nd.length+1));if(nd.length>=k)continue;for(const q of nd)s[q]=1;s[id]=Math.min(20,(s[id]||0)+k-nd.length);const u=Object.values(s).reduce((a,b)=>a+b,0)-Object.values(sk).reduce((a,b)=>a+b,0),e=ev(s,m),gain=Math.log(e.v/cur.v)/u;if(!b||gain>b.g)b={g:gain,s,u,e}}
   if(!b||b.g<=0)break;sk=b.s;left-=b.u;cur=b.e}
  res.push({m,nm:SKL[m].nm,sk,left,...cur})}
 res.sort((a,b)=>b.v-a.v);return JSON.stringify(res)})()`));
if(process.env.OUT)fs.writeFileSync(process.env.OUT+'.'+c+'.'+lv,JSON.stringify(R));
for(const x of R)console.log(c,lv,x.v.toFixed(2).padStart(6),'бос '+x.s.toFixed(1)+'%/с','зграя '+x.p.toFixed(1),'хп '+x.life+' бр '+x.arm+' жит '+x.ls,x.nm,JSON.stringify(x.sk).replace(/"/g,''));process.exit();
