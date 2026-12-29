// node unit.js ../../../src : рівні, камені, куб, шанси, здобич боса
const {load}=require('../threat/h.js');const g=load(process.argv[2]);console.log('помилки завантаження',g.errs);
console.log(g.run(`(()=>{const o=[];S={v:2,p:newHero('bar'),a:{n:0,sh:[],br:[],ch:[]}};HR.st=HR.st||[];save=()=>{};
 // підняття не послаблює нічого, для всіх класів і старих речей теж
 let bad=0,n=0,tot=0;for(const c of CK)for(const sl of Object.keys(RQK))for(let q=0;q<60;q++){S.p.cls=c;const r=Math.random()*3|0,old=q%2,i=(old?mkI1:mkItem)(1+Math.random()*50|0,r,sl,c);if(q%5==0){delete i.th}const b={...i.s},n0=i.n,so=(i.so||[]).length,s=rqStone(r+1);S.p.bag=[];S.p.cube=[];S.p.eq.wp=i;put(s);P=null;const s0=score(i);rm(s);rqStep(i,Math.random);tot++;for(const k in b)if((i.s[k]||0)<b[k]-1e-9){bad++;if(n++<5)o.push('ГІРШЕ '+sl+' '+k+' '+b[k]+'>'+i.s[k])}if((i.so||[]).length<so||score(i)<=s0||i.r!=r+1||!i.n||Object.values(i.s).some(v=>!isFinite(v)))o.push('ПОГАНО '+JSON.stringify(i))}
 o.push('піднято '+tot+', гірших '+bad);
 // кожен рівень, кожна річ
 for(const c of CK)for(const sl of Object.keys(RQK))for(const r of[0,1,2,3])for(let q=0;q<30;q++){const i=mkItem(1+q*2,r,sl,c);if(i.r!=r||!i.n||/undefined|NaN/.test(JSON.stringify(i))||Object.values(i.s).some(v=>v<0))o.push('РІЧ '+JSON.stringify(i))}
 for(let q=0;q<400;q++){const i=mk2(20,3,'sor');if(!(i.r>2)||i.un||/undefined|NaN|null,/.test(JSON.stringify(i.s)))o.push('ЛЕГ '+JSON.stringify(i))}
 // шанси
 for(const k of Object.keys(RQT)){const t=[0,0,0,0];for(let i=0;i<2e5;i++)t[rqR(k)]++;o.push(k.padEnd(6)+t.map(v=>(v/2e3).toFixed(2)).join(' '))}
 // куб
 const cu=(l)=>{const c=CUBE.find(c=>c[1](l));return c?c[0]+' => '+(x=>x.n+' r'+x.r)(c[2]([...l])):'нема'};S.p.cls='bar';const R=(r,s)=>mkItem(10,r,s,'bar');
 o.push(cu([1,1,1].map(rqStone)),cu([2,2,2,2].map(rqStone)),cu([3,3,3].map(rqStone)),cu([1,1,2].map(rqStone)),cu([R(1,'ri'),R(2,'ri'),R(1,'ri')]),cu([R(1,'ri'),R(0,'ri'),R(1,'ri')]),cu([R(1,'bo'),R(1,'ar'),R(1,'wp')]),cu([mkCharm(4),mkCharm(4),mkCharm(4)]),cu([mkCharm(4),mkCharm(4),rqStone(1)]));
 // бос: рівно одна річ, без двох порожніх поспіль
 let cnt=0,nr=0,prev=1,two=0,st=0;const it0=item;let got=[];item=i=>got.push(i);const B=[0,0,0,0,0];for(let q=0;q<20000;q++){got=[];rqLoot({d:{boss:1},lv:20,x:1,y:1});if(got.length!=1)cnt++;const i=got[0];if(i.st){st++;continue}B[i.r]++;const lo=i.r<2;if(lo&&!prev)two++;prev=lo?0:1}item=it0;
 o.push('бос не одна річ '+cnt+', двічі поспіль без рідкісної '+two+', камінь '+(st/200).toFixed(1)+'%, рівні '+B.map(v=>(v/200).toFixed(1)));
 return o.join('\\n')})()`,'u'));process.exit()
