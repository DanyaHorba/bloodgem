// node fit.js src : підганяє множник шкоди m кожного вміння під спільну мірку (T нижче) і друкує нові числа; файлів не змінює
const {r}=require('./lib.js').open(process.argv[2]);const CL=(process.argv[3]||'bar,ama,sor,nec,pal,dru,asa,spe').split(',');
const STG=[[12,3],[20,6],[28,9],[36,13]],REF=(process.env.REF||'').split(',').map(Number),SEC=+(process.env.SEC||10);
r(`var CF=${process.env.CF||'{}'};var TI=[.9,.95,1,1.05,1.12];var TG=(K)=>{let t=TI[K.i];if(['melee','leap','charge','whirl','nova'].includes(K.k)||SHP[K.id]=='ham')t*=1.15;if(K.ho&&K.k=='bolt')t*=.9;if(K.k=='corpse')t*=1.1;if(K.pi>5)t*=.95;if(K.id=='sor03')t*=1.2;if(K.st>=1.1)t*=K.k=='nova'?.6:.85;return t*(CF[K.cls]||1)}`);
const S={};for(const c of CL)for(let q=0;q<STG.length;q++){const[lv,n]=STG[q];r(`setB('${c}',${lv},${n})`);
 const o=JSON.parse(r(`(()=>{const o={};for(const id of Object.keys(SKL)){const K=SKL[id];if(K.cls!='${c}'||!K.m||K.k=='sum')continue;if(!build(id,${lv}))continue;S.p.au=null;const a=fight(id,${n},${SEC});o[id]=[a.s,a.p]}return JSON.stringify(o)})()`));for(const id in o)(S[id]=S[id]||[])[q]=o[id]}
const med=a=>a.sort((x,y)=>x-y)[a.length>>1],R=REF.length>1?REF:STG.map((_,q)=>med(Object.values(S).filter(x=>x[q]).map(x=>Math.sqrt(x[q][0]*x[q][1]))));console.log('REF='+R.map(x=>x.toFixed(2)).join(','));
const N=JSON.parse(r('JSON.stringify(Object.fromEntries(Object.values(SKL).map(K=>[K.id,[K.nm,K.k,K.m,K.m?TG(K):0]])))'));
for(const id in S){const v=S[id].map((x,q)=>x&&Math.sqrt(x[0]*x[1])/R[q]).filter(Boolean),g=Math.exp(v.reduce((a,b)=>a+Math.log(b),0)/v.length),[nm,k,m,t]=N[id];console.log(id,nm.padEnd(18),k.padEnd(7),'міра '+g.toFixed(2),'ціль '+t.toFixed(2),'m '+m+' => '+(m*t/g).toFixed(2),(t/g>1?'+':'')+Math.round((t/g-1)*100)+'%',' ',v.map(x=>x.toFixed(2)).join(' '))}
process.exit();
