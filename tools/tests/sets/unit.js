// node unit.js ../../../src : речі комплектів, їхня ціна поруч із рідкісними й легендарними, перековування, старі набори, чужий герой
const {load}=require('../threat/h.js');const G=load(process.argv[2]);console.log('помилки завантаження',G.errs.length);
console.log(G.run(`(()=>{const o=[];HR.st=[];save=()=>{};const mk=c=>{S={v:2,p:newHero(c),a:{n:9,sh:[],br:[],ch:[]}}};const real=score;
 const raw=i=>{const s=i.set;i.set=null;const v=score(i);i.set=s;return v};
 for(const c of CK){mk(c);const r=[];HSD[c].p.forEach((q,k)=>{for(const il of[18,34,52]){const i=hsMake(c,k,il),j=hsMake(c,k,il);if(JSON.stringify(i.s)!=JSON.stringify(j.s))o.push('РІЗНІ '+i.n);if(/NaN|undefined/.test(JSON.stringify(i))||!i.w||rcl(i)!='#62d06c')o.push('ПОГАНО '+JSON.stringify(i));for(const b in i.kb)if(b[0]!='T'&&!SKL[b])o.push('ВМІННЯ '+b);
   const av=R=>{let s=0;for(let n=0;n<300;n++)s+=raw(mkItem(il,R,q[0],c));return s/300};const v=raw(i),a=av(2),b=av(3);r.push(q[0]+il+' '+((v-a)/(b-a)).toFixed(2)+' ('+a.toFixed(0)+'/'+v.toFixed(0)+'/'+b.toFixed(0)+')')}});o.push(c+' '+r.join('  '))}
 // перековування: рівень росте, гнізда, ім'я й камінь лишаються, нічого не слабшає
 mk('bar');P=null;for(let k=0;k<4;k++){const i=hsMake('bar',k,16),s=rqStone(2);if(i.so)i.so[0]={k:'ruby',t:3};const b={...i.s};S.p.bag=[];put(i);put(s);const can=[1,2,3].map(t=>rqCan(i,t));P={hp:1,mp:1,x:0,y:0,bf:{},sk:{}};rqRaise(i,s);P=null;o.push(i.n+' '+can+' рівень 16>'+i.il+' слабше: '+Object.keys(b).filter(z=>!(i.s[z]>=b[z]))+' гніздо '+(i.so&&i.so[0]&&i.so[0].k)+' ще раз '+rqCan(i,2)+' '+rqWhy(i,2))}
 // бонуси: 0..4 речі, чужому герою не діють
 for(const c of['bar','sor']){mk(c);const e=[];for(let n=0;n<5;n++){S.p.eq={wp:S.p.eq.wp};for(let k=0;k<n;k++){const i=hsMake('bar',k,30);S.p.eq[i.sl]=i}stats();e.push(n+':'+sf.life+'/'+sf.sk+'/'+hsN+hsF)}o.push(c+' '+e.join(' '))}
 // старі набори рахуються, як раніше
 mk('bar');for(const[k,sl]of[['ar'],['of'],['be']]){const i=mkItem(10,0,k,'bar');i.r=4;i.set=0;i.s={};S.p.eq[k]=i}stats();o.push('стара варта: '+sf.last+' '+hsN+' '+body_(S.p.eq.ar).includes('друге дихання'));
 const t=body_(hsMake('bar',0,30));o.push(t.replace(/<[^>]+>/g,'|').replace(/\\|+/g,' | '));return o.join('\\n')})()`));process.exit();
