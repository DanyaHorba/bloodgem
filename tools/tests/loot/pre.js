var DB={it:{},g:{},m:{},pw:{},eqr:{},sold:0};
{const src={s:'інше'},w=(n,f)=>{const o=self[n]||eval(n);return function(...a){const q=src.s;src.s=f(...a);try{return o.apply(this,a)}finally{src.s=q}}};
const K=()=>Math.min(4,(S.vs?S.vs.a.n:S.a.n)/3|0);
loot=w('loot',e=>e.d.boss?'бос':e.k=='bear'?'ведмідь':e.ep?'ватажок':e.el?'еліта':'моб');
chestOpen=w('chestOpen',()=>'скриня');
{const i0=item;item=function(i,x,y){const zz=src.s=='інше'&&/smash/.test(new Error().stack)?'бочка':src.s,a=DB.it[K()]=DB.it[K()]||{},c=a[zz]=a[zz]||{},r=i.st?'к'+i.st:i.sl=='ch'?'т':i.r;c[r]=(c[r]||0)+1;return i0(i,x,y)}}
{const d0=drop;drop=function(o,x,y){if(o.k=='gem'){const a=DB.g[K()]=DB.g[K()]||{},r=o.g.k[0]=='r'&&o.g.k!='ruby'?'руна':'камінь';a[r]=(a[r]||0)+1}return d0.apply(this,arguments)}}
{const e0=enter;enter=function(){const r=e0.apply(this,arguments);try{if(self.rqRaise||typeof rqRaise!='undefined')for(const s of S.p.bag.filter(i=>i.st).sort((a,b)=>b.st-a.st)){const c=Object.values(S.p.eq).filter(i=>rqCan(i,s.st)).sort((a,b)=>b.il-a.il)[0];if(c&&rqRaise(c,s))DB.up=(DB.up||0)+1}const k=S.a.n+'/'+S.tw;if(!DB.m[k]&&!S.vs){const C={n:0,e:0,p:0,b:0,ch:0,br:0,gold:S.p.gold};for(const z of es){z.d.boss?C.b++:z.ep?C.p++:z.el?C.e++:C.n++}for(const o of M.obj)o.k=='chest'?C.ch++:o.k=='bar'?C.br++:0;DB.m[k]=C;
 const q={},rr={};for(const s in S.p.eq){const i=S.p.eq[s];if(i&&i.sl!='ds'){q[s]=Math.round(score(i));rr[s]=i.r+(i.sh?'s':'')+(i.w4?'w':'')+'@'+i.il}}DB.pw[k]={lv:S.p.lv,el:+elv().toFixed(1),q,rr,dmg:Math.round(power()),life:Math.round(sf.life),arm:Math.round(sf.arm)}}}catch(e){DB.err=e.message}return r}}
}
