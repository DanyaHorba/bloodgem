const{load}=require('./h.js');const g=load('../../../src');const R=(c)=>g.run(c,'d');
R("surf=()=>[.5,[60,60,60],0];scene=()=>({});save=()=>{};AK.cur='Т'");
R("function PUT(n,tw,a,hp,cls){S={v:2,p:newHero(cls||'bar'),a:null};Object.assign(S.p,{pr:1,kd:1,rg:1,rn:1,wk:1,lv:6+n*5},hp||{});newArea(n);Object.assign(S.a,{seed:77,hi:1,q:1,qx:1},a);S.tw=tw;stats();enter();show('play')}");
const o=[];for(let s=1;s<25;s++)o.push(R(`PUT(0,0,{seed:${s*7919},nt:2});NT?NT.L.length:S.a.nt`));console.log('L',o.join(' '));
R("PUT(0,4,{nt:3,nf:[['zomb',0,0]]})");console.log(R("JSON.stringify([!!DN,DN&&[DN.x,DN.y,DN.st],[P.x,P.y],(goal_()||{}).k,q1on(),M.den,M.obj.map(o=>o.k).join()])"));
