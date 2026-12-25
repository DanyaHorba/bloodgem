const N=196,CS=24,FG=49;
/* --- карта --- */
let M=null;
const sol=(x,y)=>x<0||y<0||x>=N||y>=N||M.g[(y|0)*N+(x|0)]==0;
function genArea(n,seed){const r=rng(seed),g=new Uint8Array(N*N),rooms=[],G=7,GG=49;
 for(let j=0;j<G;j++)for(let i=0;i<G;i++)rooms.push({i:rooms.length,x:2+i*CS+CS/2+(r()*11-5.5|0),y:2+j*CS+CS/2+(r()*11-5.5|0),w:n?7+r()*5:8.5+r()*6,h:n?7+r()*5:8.5+r()*6,e:[]});
 const nb=a=>{const x=a%G,y=a/G|0,o=[];if(x)o.push(a-1);if(x<G-1)o.push(a+1);if(y)o.push(a-G);if(y<G-1)o.push(a+G);return o};
 const start=42,seen=new Set([start]),stk=[start],ed=[];while(stk.length){const a=stk[stk.length-1],o=nb(a).filter(b=>!seen.has(b));if(!o.length){stk.pop();continue}const b=o[r()*o.length|0];seen.add(b);stk.push(b);ed.push([a,b])}
 for(let k=0;k<30;k++){const a=r()*GG|0,o=nb(a),b=o[r()*o.length|0];if(!ed.some(e=>e.includes(a)&&e.includes(b)))ed.push([a,b])}
 for(const[a,b]of ed){rooms[a].e.push(b);rooms[b].e.push(a)}
 const ds=Array(GG).fill(99);ds[start]=0;const q=[start];while(q.length){const a=q.shift();for(const b of rooms[a].e)if(ds[b]>98){ds[b]=ds[a]+1;q.push(b)}}
 let ex=start;for(let i=0;i<GG;i++)if(ds[i]>ds[ex])ex=i;rooms[ex].w=rooms[ex].h=9.6;rooms[ex].x=clamp(rooms[ex].x,11,N-12);rooms[ex].y=clamp(rooms[ex].y,11,N-12);
 const set=(x,y,v)=>{x|=0;y|=0;if(x>1&&y>1&&x<N-2&&y<N-2)g[y*N+x]=v};
 for(const[a,b]of ed){let x=rooms[a].x,y=rooms[a].y;const c=rooms[b],hf=r()<.5;let i=0;while((Math.abs(x-c.x)>.6||Math.abs(y-c.y)>.6)&&i++<200){if(hf?Math.abs(x-c.x)>.6:Math.abs(y-c.y)<=.6)x+=Math.sign(c.x-x);else y+=Math.sign(c.y-y);const w=n?2+(r()<.35):3+(r()<.5);for(let u=-w;u<=w;u++)for(let v=-w;v<=w;v++)if(!g[((y+v)|0)*N+((x+u)|0)])set(x+u,y+v,1)}}
 for(const o of rooms){const p1=r()*6,p2=r()*6;for(let y=-16;y<=16;y++)for(let x=-16;x<=16;x++){const inn=n?Math.abs(x)<=o.w&&Math.abs(y)<=o.h:(x/o.w)**2+(y/o.h)**2<1.02+Math.sin(Math.atan2(y,x)*3+p1)*.3+Math.sin(Math.atan2(y,x)*5+p2)*.16+(r()-.5)*.2;if(inn)set(o.x+x,o.y+y,1)}}
 // згладжені краї: жодних поодиноких дерев і вузьких щілин, у яких застрягають
 for(let q=0;q<4;q++){const o=g.slice();for(let y=2;y<N-2;y++)for(let x=2;x<N-2;x++){const i=y*N+x;if(o[i])continue;const c=o[i-1]+o[i+1]+o[i-N]+o[i+N],d=o[i-N-1]+o[i-N+1]+o[i+N-1]+o[i+N+1];if(c>=3||c+d>=5||o[i-1]&&o[i+1]||o[i-N]&&o[i+N])g[i]=1}}
 const reach=()=>{const v=new Uint8Array(N*N),q=[(rooms[start].y|0)*N+(rooms[start].x|0)];v[q[0]]=1;for(let h=0;h<q.length;h++)for(const k of[1,-1,N,-N])if(!v[q[h]+k]&&g[q[h]+k]){v[q[h]+k]=1;q.push(q[h]+k)}return v};
 let rv=reach();for(const[a,b]of ed)for(const c of[a,b])if(!rv[(rooms[c].y|0)*N+(rooms[c].x|0)]){let x=rooms[a].x|0,y=rooms[a].y|0;const X=rooms[b].x|0,Y=rooms[b].y|0;while(x!=X||y!=Y){set(x,y,1);set(x+1,y,1);set(x,y+1,1);if(x!=X)x+=Math.sign(X-x);else y+=Math.sign(Y-y)}rv=reach()}
 for(let i=0;i<N*N;i++)if(g[i]&&!rv[i])g[i]=0;
 // ролі кімнат
 const used=[start,ex],far=()=>{let b=-1,bd=-1;for(const o of rooms)if(!used.includes(o.i)){const d=Math.min(...used.map(u=>Math.hypot(rooms[u].x-o.x,rooms[u].y-o.y)))+ds[o.i]*1.2;if(d>bd){bd=d;b=o.i}}used.push(b);return b};
 const sh=[far(),far(),far()],cp=[start,far(),far(),far()],wps=[far(),far(),far(),far(),far(),far()],obj=[],mobs=[];let id=0;
 const add=(k,x,y,o)=>obj.push({k,x:x+.5,y:y+.5,...o});
 cp.forEach((c,i)=>{add('cool',rooms[c].x|0,rooms[c].y|0,{i});add('merch',(rooms[c].x|0)+2,(rooms[c].y|0)-1,{i})});
 wps.forEach((c,i)=>add('wp',(rooms[c].x|0)+3,(rooms[c].y|0)-3,{i:i+4}));sh.forEach((c,i)=>add('shard',rooms[c].x|0,rooms[c].y|0,{i}));
 add('portal',rooms[ex].x|0,(rooms[ex].y|0)-4);
 const spare=rooms.filter(o=>!used.includes(o.i)).sort(()=>r()-.5);spare.slice(0,14).forEach((o,i)=>add('chest',(o.x|0)+(i%2?2:-2),(o.y|0)-2,{i}));spare.slice(14,20).forEach((o,i)=>add('shrine',o.x|0,o.y|0,{i}));
 const A=AREA[n],roll=()=>{let t=A.m.reduce((a,m)=>a+m[1],0)*r();for(const m of A.m)if((t-=m[1])<=0)return m[0];return A.m[0][0]};
 const free=(x,y)=>{for(let i=0;i<20;i++){const a=x+r()*6-3,b=y+r()*6-3;if(g[(b|0)*N+(a|0)]&&g[(b|0)*N+(a+.4|0)]&&g[(b+.4|0)*N+(a|0)])return[a,b]}return[x,y]};
 const pack=(x,y,c,el,d)=>{const lv=lvA(n)+Math.min(4,Math.round(d*4/Math.max(...ds.filter(v=>v<99)))),k1=roll(),k2=roll(),pk=id;for(let i=0;i<c;i++){const[a,b]=free(x,y);mobs.push({id:id++,pk,k:i%3==2?k2:k1,x:a,y:b,lv,el:el&&i==0?1+(r()*ELITE.length|0):0,ep:el&&i==0&&r()<.3?1:0})}};
 for(const o of rooms){if(cp.includes(o.i))continue;if(o.i==ex){pack(o.x,o.y+2,4,1,9);continue}
  const s=sh.includes(o.i),c=s?2:1+(r()<.45);for(let k=0;k<c;k++){const a=r()*TAU;pack(o.x+Math.cos(a)*o.w*.5,o.y+Math.sin(a)*o.h*.5,s?4+(r()*2|0):3+(r()*3|0),s||r()<.26,ds[o.i])}}
 for(const[a,b]of ed)if(r()<.24&&!cp.includes(a)&&!cp.includes(b))pack((rooms[a].x+rooms[b].x)/2,(rooms[a].y+rooms[b].y)/2,2+(r()*2|0),0,ds[a]);
 for(const m of mobs)if(!g[(m.y|0)*N+(m.x|0)]){const o=rooms.reduce((a,b)=>Math.hypot(a.x-m.x,a.y-m.y)<Math.hypot(b.x-m.x,b.y-m.y)?a:b);m.x=o.x+.5;m.y=o.y+2.5}
 // вигляд
 const vf=new Uint8Array(N*N),wl=new Uint8Array(N*N),lights=[];for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){const i=y*N+x;vf[i]=r()*6|0;if(g[i])continue;let any=0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)any|=g[i+a*N+b];if(!any)continue;const south=g[i+1]||g[i+N]||g[i+N+1];wl[i]=south?2:1;if(n&&south&&g[i+N]&&r()<.09){wl[i]=3;lights.push([x+.5,y+1.1])}}
 const dec=[];for(const o of rooms)for(let k=0;k<5;k++){const x=o.x+(r()-.5)*o.w*1.7,y=o.y+(r()-.5)*o.h*1.7;if(g[(y|0)*N+(x|0)]&&Math.hypot(x-o.x,y-o.y)>2)dec.push([x,y,r()<(n?.12:.4)?'grave':'bones'])}
 for(const o of[...obj])if(o.k=='cool')obj.push({k:'stash',x:o.x-1.9,y:o.y+.5,i:o.i});
 let bi=0;for(const o of rooms){if(cp.includes(o.i)||o.i==ex)continue;for(let k=0;k<(r()*4|0);k++){const a=r()*TAU,x=o.x+Math.cos(a)*o.w*.72,y=o.y+Math.sin(a)*o.h*.72;for(let q=0;q<1+(r()*3|0);q++){const X=x+(r()-.5)*1.6,Y=y+(r()-.5)*1.6;if(g[(Y|0)*N+(X|0)])obj.push({k:'bar',x:X,y:Y,i:bi++,v:r()<.1?1:0})}}}
 for(const o of rooms)for(let k=0;k<(n?16:44);k++){const x=o.x+(r()-.5)*o.w*1.9,y=o.y+(r()-.5)*o.h*1.9;if(g[(y|0)*N+(x|0)])dec.push([x,y,n?(q=>q<.4?'rub':q<.76?'stain':q<.85?'candle':q<.93?'urn':'skp')(r()):(q=>q<.42?'tuft':q<.62?'fern':q<.74?'flow':'rub')(r()),r()*3|0])}
 return{n,g,rooms,obj,mobs,vf,wl,lights,dec,start:rooms[start],ex:rooms[ex],car:n==2}}
// арена боса: окреме місце, де більше нікого немає
function genArena(n){const r=rng(S.a.seed+7),g=new Uint8Array(N*N),wl=new Uint8Array(N*N),vf=new Uint8Array(N*N),obj=[],dec=[],lights=[],C=56,R=n==2?11.5:10.6,ar={x:C+.5,y:C+.5,R:R-.6,c:['#a8d03a','#3affb0','#ff2a48'][n],n};
 for(let y=-13;y<=13;y++)for(let x=-13;x<=13;x++)if(Math.hypot(x,y)<=R)g[(C+y)*N+C+x]=1;
 const pil=[];for(const[x,y]of n==2?[-6,-2,2,6].flatMap(y=>[[-6,y],[6,y]]):[0,1,2,3,4,5].map(i=>{const a=i*TAU/6+(n?.3:.5);return[Math.round(Math.cos(a)*6.4),Math.round(Math.sin(a)*6.4)]})){const i=(C+y)*N+C+x;g[i]=0;pil.push(i);obj.push({k:'prop',im:['menhir','bonep','colm'][n],x:C+x+.5,y:C+y+.5})}
 for(let i=0;i<8;i++){const a=i*TAU/8+.39;obj.push({k:'braz',x:C+.5+Math.cos(a)*8.9,y:C+.5+Math.sin(a)*8.9,c:n==1?1:0})}
 for(let y=C-24;y<C+25;y++)for(let x=C-24;x<C+25;x++){const i=y*N+x;vf[i]=r()*6|0;if(g[i]||pil.includes(i))continue;let any=0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)any|=g[i+a*N+b];if(!any){if(!n&&r()<.4)wl[i]=x+y<C*2+4?2:1;continue}const so=g[i+1]||g[i+N]||g[i+N+1];wl[i]=so?2:1;if(n&&so&&g[i+N]&&r()<.25){wl[i]=3;lights.push([x+.5,y+1.1])}}for(const i of pil)wl[i]=4;
 if(n==2){obj.push({k:'throne',x:C+.5,y:C-7.5},{k:'book',x:C+3.2,y:C-6.6})}obj.push({k:'portal',x:C+.5,y:C-(n==2?4:5.5)});
 for(let k=0;k<40;k++){const a=r()*TAU,d=2+r()*8,x=C+.5+Math.cos(a)*d,y=C+.5+Math.sin(a)*d;if(g[(y|0)*N+(x|0)])dec.push([x,y,n?(q=>q<.35?'rub':q<.7?'stain':q<.85?'skp':'bones')(r()):(q=>q<.4?'tuft':q<.6?'fern':q<.8?'rub':'bones')(r()),r()*3|0])}
 return{n,arena:1,ar,g,rooms:[],obj,mobs:S.a.bd?[]:[{id:'b'+n,pk:-1,k:AREA[n].mb,x:C+.5,y:C-3.5,lv:lvA(n)+5,el:0}],vf,wl,lights,dec,start:{x:C,y:C+7.6},ex:{x:C,y:C},car:n==2}}
/* мініамапа */
function mini(c,R){const m=c.getContext('2d'),w=c.width,h=c.height,z=R?w/(R*4):Math.min(w/(N*2),h/N);m.clearRect(0,0,w,h);const ox=R?w/2-(P.x-P.y)*z*1:w/2,oy=R?h/2-(P.x+P.y)*z*.5:0,at=(x,y)=>[ox+(x-y)*z,oy+(x+y)*z*.5];const f=(x,y)=>S.tw||S.a.fog[(y>>2)*FG+(x>>2)]=='1';
 const x0=R?Math.max(0,P.x-R*2.2|0):0,x1=R?Math.min(N,P.x+R*2.2|0):N,y0=R?Math.max(0,P.y-R*2.2|0):0,y1=R?Math.min(N,P.y+R*2.2|0):N;for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const i=y*N+x;if(!M.wl[i]&&!M.g[i]||M.wl[i]==4||M.town&&!M.g[i]||!f(x,y))continue;const[a,b]=at(x,y);m.fillStyle=M.g[i]?'rgba(233,217,184,.2)':'rgba(233,217,184,.75)';m.fillRect(a,b,Math.max(1.5,z*1.6),Math.max(1,z*.9))}
 const dot=(x,y,c,r)=>{let[a,b]=at(x,y);if(R){a=clamp(a,r,w-r);b=clamp(b,r,h-r)}m.fillStyle='#120a10';m.fillRect(a-r-1,b-r-1,r*2+2,r*2+2);m.fillStyle=c;m.fillRect(a-r,b-r,r*2,r*2)};const u=R?3:5;
 for(const o of M.obj){if(o.k=='shard'&&!S.a.sh[o.i])dot(o.x,o.y,'#ff5a78',u);else if(o.k=='cool'&&f(o.x|0,o.y|0)&&(!R||Math.hypot(o.x-P.x,o.y-P.y)<R*1.6))dot(o.x,o.y,'#ff9a3a',u-1);else if((o.k=='portal'||o.k=='throne')&&(f(o.x|0,o.y|0)||S.a.sh.every(Boolean)))dot(o.x,o.y,'#c65cff',u)}
 if(S.tw)for(const o of M.obj)if(['npc','merch','stash','gate'].includes(o.k))dot(o.x,o.y,o.k=='gate'?'#c65cff':'#ffd27a',u-1);dot(P.x,P.y,'#fff',u)}
