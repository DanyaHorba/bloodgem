// node save.js ../../../src : частини переживають збереження й хмару; скриня спільна, куб, продаж зайвого, стара версія речі
const {load}=require('../threat/h.js');const G=load(process.argv[2]);
console.log(G.run(`(()=>{const o=[];HR.st=[];HR.h={};AK.cur='Т';S={v:2,p:newHero('pal'),a:null};newArea(7);const p=S.p;for(let k=0;k<4;k++){const i=hsMake('pal',k,30);if(k<2)p.eq[i.sl]=i;else if(k==2)put(i);else put(i,'stash')}stats();o.push('є '+hsHas()+' одягнено '+hsN);HR.h.pal=S;
const j=JSON.stringify({last:'pal',h:HR.h,st:HR.st});const z=svOpen(j);const s=x=>JSON.stringify([x.h.pal.p.eq.ar,x.h.pal.p.eq.of,x.h.pal.p.bag,x.st]);o.push('після хмари те саме: '+(s(z)==s(JSON.parse(j)))+' розмір '+j.length);
S=z.h.pal;HR.st=z.st;stats();o.push('знову є '+hsHas()+' '+[0,1,2,3].map(k=>hsWh(k)[1]));$('junk').onclick();o.push('після продажу зайвого '+hsHas());
p.a2=null;const g=S.p.bag.find(isHs);equip(g);const a=HR.st.find(isHs);rm(a);put(a);equip(a);stats();o.push('цілий '+hsF);S.p.sk.pal10=3;S.p.sk.pal14=3;P={x:20,y:20,hp:9,mp:99,bf:{},sk:{},cd:0,roll:0,spin:0};M=M||{dec:[]};for(const q of['pal10','pal14','pal10','pal14']){P.cd=0;P.sk={};cast(q,21,20);o.push(q+' -> '+S.p.au+' + '+S.p.a2)}
S.p.eq.gl=null;P.cd=0;P.sk={};cast('pal10',21,20);cast;P.cd=0;P.sk={};cast('pal14',21,20);stats();o.push('без частини '+S.p.au+' + '+S.p.a2);return o.join('\\n')})()`));process.exit()
