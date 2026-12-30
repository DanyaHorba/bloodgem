// node bench.js [src] [класи] : шкода кожного вміння: % здоров'я боса за секунду й скільки разів за секунду гине кожен у зграї з шести. STG=рівень:локація,...
const fs=require('fs'),{r}=((L)=>L.open(process.argv[2]))(require('./lib.js'));const CL=(process.argv[3]||'bar,ama,sor,nec,pal,dru,asa,spe,alc,mnk').split(',');
const STG=(process.env.STG||'5:1,12:3,20:6,28:9,36:13').split(',').map(s=>s.split(':').map(Number)),SEC=+(process.env.SEC||20);
const out={},f1=x=>x==null?'   - ':x.toFixed(x<10?2:1).padStart(5);
for(const c of CL)for(const [lv,n] of STG){r(`setB('${c}',${lv},${n})`);const o=JSON.parse(r(`(()=>{const o={},L=lvA(${n}),mh=mkMob({k:AREA[${n}].m[0][0],lv:L,el:0,pk:1,x:0,y:0,id:null}).mx,bh=mkMob({k:AREA[${n}].mb,lv:L+2,el:0,pk:1,x:0,y:0,id:null}).mx;o._={mh,bh,L};
 S.p.sk={};stats();o.atk={s:sim('atk',${n},1,${SEC}).d/bh*100,p:sim('atk',${n},6,${SEC}).d/6/mh};
 for(const id of Object.keys(SKL)){const K=SKL[id];if(K.cls!='${c}'||K.k=='tele'||K.k=='x'&&(!ROT[K.cls]||K.tr==3)||K.k=='pas'||K.k=='curse')continue;if(!build(id,${lv})){o[id]=null;continue}const a=sim(id,${n},1,${SEC}),b=sim(id,${n},6,${SEC});o[id]={s:a.d/bh*100,p:b.d/6/mh,c:a.casts,mp:a.mp,q:slv(id)}}return JSON.stringify(o)})()`));out[c+lv]=o}
if(r('self.SE'))console.log('SE',r('self.SE'));
// таблиця: s % здоров'я боса за секунду, p скільки разів за секунду гине кожен у зграї з шести
const names=JSON.parse(r('JSON.stringify(Object.fromEntries(Object.values(SKL).map(K=>[K.id,[K.nm,K.k]])))'));names.atk=['Звичайний удар','atk'];
for(const c of CL){console.log('\n== '+c+'   рівні '+STG.map(s=>s[0]).join('/')+'   | бос: % здоров’я за с | зграя: смертей кожного за с');const ids=Object.keys(out[c+STG[STG.length-1][0]]).filter(i=>i!='_');for(const id of ids){const v=STG.map(s=>out[c+s[0]][id]);console.log((id+' '+names[id][0]+' ('+names[id][1]+')').padEnd(38),v.map(x=>f1(x&&x.s)).join(' '),' | ',v.map(x=>f1(x&&x.p)).join(' '))}}
if(process.env.OUT)fs.writeFileSync(process.env.OUT,JSON.stringify({out,names,STG}));process.exit();
