// node drop.js ../../../src : скільки частин комплекту має гравець після першого проходження, Кошмару й Пекла
const{r}=require('../power/lib.js').open(process.argv[2]);
console.log(r(`(()=>{const C=[];for(let n=0;n<15;n++){setB('bar',20,n);S.tw=0;enter();C.push([es.filter(e=>e.ep).length,es.filter(e=>e.el&&!e.ep).length])}
 const o=['ватажків на локацію '+C.map(c=>c[0]).join(' ')],R=600,H=[0,1,2].map(()=>[0,0,0,0,0]),A=[0,0,0],bk=[[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0]];Math.random=(()=>{let a=9;return()=>{a=(a*16807)%2147483647;return a/2147483647}})();let fin=0,full=0;
 for(let q=0;q<R;q++){S={v:2,p:newHero(CK[q%8]),a:{n:0,sh:[]},df:0};HR.st=[];P=null;dr=[];let done=0;const p0=item;item=i=>{if(isHs(i)){S.p.bag.push(i)}};
  for(let d=0;d<3;d++){S.df=d;for(let n=0;n<15;n++){S.a.n=n;const lv=lvA(n);for(let k=0;k<C[n][0];k++)rqLoot({ep:1,d:{},lv,x:1,y:1});for(let k=0;k<3;k++)rqQuest(lv,1,1);const b=item;item=i=>{bk[d][i.st?5:i.r]++;b(i)};rqLoot({d:{boss:1},lv:lv+2,x:1,y:1});item=b;if(!done&&hsHas()==4){done=1;full++;fin+=d*15+n}}const h=hsHas();H[d][h]++;A[d]+=h}item=p0}
 for(let d=0;d<3;d++)o.push(['звичайна','Кошмар','Пекло'][d]+': у середньому '+(A[d]/R).toFixed(2)+' частини; 0/1/2/3/4: '+H[d].map(v=>(v/R*100).toFixed(0)+'%').join(' ')+' | з босів, % 0/1/2/3/набір/камінь '+bk[d].map(v=>(v/R/15*100).toFixed(1)).join(' '));
 o.push('цілий комплект за три проходи: '+(full/R*100).toFixed(0)+'%, у середньому на босі №'+(fin/full+1).toFixed(0)+' із 45');return o.join('\\n')})()`));process.exit()
