// Великий табір друзів: сім галявин довкола вогню (DZA у friends.js) і те, що на них можна робити.
// Відступи скрізь від вогню DZC: перше число праворуч униз по екрану, друге ліворуч униз. Малюнки gl_… у glade_art.js, репліки в glade_lines.js.
// Прохід «праворуч від вогнища», рядки 1–6 правіше за 9, лишається вузьким і порожнім: там працює veil.js.
const GYK=Object.keys(OBJ).filter(k=>k.startsWith('gl_')),gyWarm=()=>{const k=GYK.find(k=>!OB[k]);if(!k)return;ob(k);idle(gyWarm)};
/* --- плоске: ставок, місток, стежки, грядки. Лягає в землю один раз --- */
const GYF={},gyFl=(k,f)=>GYF[k]||(GYF[k]=f()),gyPx=(W,H,f)=>{rnT();const c=cnv(W,H),x=c.getContext('2d'),I=x.createImageData(W,H),d=I.data;for(let y=0;y<H;y++)for(let X=0;X<W;X++){const a=(X-W/2+.5)/16,b=(y-H/2+.5)/8,q=f((a+b)/2,(b-a)/2,X,y);if(!q)continue;const i=(y*W+X)*4;for(let h=0;h<3;h++)d[i+h]=Q(q[h],X,y);d[i+3]=q[3]==null?255:q[3]*255}x.putImageData(I,0,0);c.oy=H>>1;return c};
const GYP=[-24.4,2.6,5.4,5],gyWv=(u,v)=>Math.hypot(u/GYP[2],v/GYP[3])+(rnB(u*7+40,v*7+90)-.5)*.34;
const gyPond=()=>gyFl('pond',()=>gyPx(300,152,(u,v,X,y)=>{const d=gyWv(u,v),n=rnB(X*.9,y*1.8),m=rnN(X*3,y*5);if(d>1.24)return;if(d>1){const t=(d-1)/.24,e=.7+n*.5;return[62*e,48*e,32*e,clamp((1.12-t+(m-.5)*.7)*1.3,0,1)]}
 const up=gyWv(u-.42,v-.42),t=clamp((1-d)*1.7,0,1);if(up>1&&d>.86)return[26+n*14,20+n*10,14+n*8];let c=[mix(46,12,t),mix(74,30,t),mix(66,40,t)];const w=rnB(X*.55+3,y*2.7),s=rnB(X*.22+60,y*1.1+20);if(w>.66)c=c.map((q,i)=>q+[16,26,28][i]*(w-.5)*2);if(s>.7&&m>.42)c=c.map((q,i)=>q+[46,58,60][i]*(s-.6));if(d>.93)c=c.map((q,i)=>q*.7+[34,40,30][i]*.6);return c}));
const gyPier=()=>gyFl('pier',()=>{const P=[];for(let i=0;i<17;i++){const u=-1.95+i*.235,w=hash(i,61)*.1;P.push([[-.8-w,u,.1],[.8+hash(i,62)*.1,u,.1],.125,.125,['#6b4828','#5a4028','#7a5834','#64452a'][i&3],0])}for(const u of[-1.9,-.7,.6,1.7])for(const s of[-.86,.86])P.push([[s,u,-.1],[s,u,.42],.085,.075,'#4a3422',0]);return pr(P,130,96,48,30)});
const gyDirt=i=>gyFl('dirt'+i,()=>gyPx(78,40,(u,v,X,y)=>{const d=Math.hypot(X-39,(y-20)*2)/39+(rnB(X*1.6+i*50,y*3)-.5)*.9,n=rnB(X*3+i*30,y*5),e=.55+n*.8;if(d>.92)return;return[74*e,54*e,36*e,clamp((.92-d)*1.5,0,.62)]}));
const gySlab=i=>gyFl('slab'+i,()=>{const r=rng(90+i),P=[];for(let k=0;k<3;k++){const a=r()*TAU,q=k?.34:.05,x=Math.cos(a)*q,y=Math.sin(a)*q,s=.13+r()*.09,c=['#6e6c62','#5c5a52','#7c796c'][k];P.push([[x-.07,y,.0],[x+.07,y+.05,.0],s,s,c,0])}return pr(P,42,26,13,32)});
const gySoil=()=>gyFl('soil',()=>gyPx(176,92,(u,v,X,y)=>{const a=Math.abs(u)/2.5,b=Math.abs(v)/2.8,d=Math.max(a,b)+(rnB(X*2,y*4)-.5)*.14;if(d>1)return;const w=Math.sin((u+.35)*PI*2/1.25),n=rnB(X*2.4,y*4.6),e=(.52+n*.55)*(1+w*.42);return[72*e,48*e,32*e,clamp((1-d)*7,0,1)]}));
// мотузка з прапорцями від (0,0) до зсуву в екранних точках
const gyGar=(dx,dy,sg,sd)=>gyFl('g'+dx+'_'+dy,()=>{const W=Math.abs(dx)+16,H=Math.abs(dy)+sg+26,c=cnv(W,H),x=c.getContext('2d'),X0=dx<0?W-8:8,Y0=dy<0?H-sg-20:4,n=Math.max(3,Math.abs(dx)/11|0),at=t=>[X0+dx*t,Y0+dy*t+Math.sin(t*PI)*sg],C=['#8a2430','#c8b48a','#2a5a6a','#b08a34','#4a6a34'];for(let i=0;i<=Math.abs(dx);i++){const[p,q]=at(i/Math.abs(dx));x.fillStyle='#1a120c';x.fillRect(p|0,q|0,1,2)}for(let i=0;i<n;i++){const[p,q]=at((i+.5)/n),k=C[(i+sd)%5],z=hx(k);for(let j=0;j<8;j++){const w=4-(j>>1);for(let e=-w;e<=w;e++){const l=(e<0?1.08:.74)*(j==0?.6:1)*(.86+hash(i*9+e,j)*.28);x.fillStyle=`rgb(${z.map(v=>clamp(v*l,0,255)|0)})`;x.fillRect((p|0)+e,(q|0)+1+j,1,1)}}}c.x0=X0;c.y0=Y0;return c});
/* --- місцевість --- */
function genFr(){const r=rng(4242),g=new Uint8Array(N*N),wl=new Uint8Array(N*N),vf=new Uint8Array(N*N),obj=[],dec=[],mobs=[],flt=[],[X0,Y0]=DZC,F=dzP();for(const k of GYK)ob(k);
 const dig=(X,Y,R)=>{for(let y=-R-1|0;y<=R+1;y++)for(let x=-R-1|0;x<=R+1;x++)if(Math.hypot(x,y)<=R+(r()-.5)*.7){const a=X+x|0,b=Y+y|0;if(a>3&&b>3&&a<N-4&&b<N-4)g[b*N+a]=1}},
 way=(P_,w)=>{for(let i=1;i<P_.length;i++){const[a,b]=P_[i-1],[c,d]=P_[i],n=Math.ceil(Math.hypot(c-a,d-b)/.6);for(let k=0;k<=n;k++)dig(mix(a,c,k/n)+Math.sin(k*.21+i)*1.2,mix(b,d,k/n)+Math.sin(k*.17+i*2)*.9,w+Math.sin(k*.3)*.5)}};
 // дорога з півдня, табір, лісова стежка на північний схід до галявини, два бічні закутки
 const TR=[[98,98],[108,86],[118,74],[134,68],[146,76],[160,64],[158,46]],BT=[[116,79],[141,72],[160,57]],GY=[158,41];
 way([[92,136],[95,126],[98,98]],3);dig(92,136,4.2);way(TR,2.7);dig(...GY,8.4);way([[118,74],[108,60],[110,50]],2.2);dig(110,48,5);way([[84,86],[74,84],[64,90],[56,90]],2.4);dig(55,90,5.6);for(const[x,y]of[[134,68],[146,76]])dig(x,y,5);
 for(const[u,v,R]of DZA)for(let y=-13;y<=13;y++)for(let x=-13;x<=13;x++)if(Math.hypot(x,y)<R+Math.sin(Math.atan2(y,x)*5+u)*(u||v?.45:.6)-(u||v?.3:0))g[(Y0+Math.round(v)+y)*N+X0+Math.round(u)+x]=1;
 way([[93,120],[84,112],[79,104]],1.7);way([[88,82],[95,80]],2);
 // протоптані стежки між галявинами: по них завжди можна пройти
 const GR_=[[[-2.7,30],[-2.4,14],[-.6,5]],[[-4,-2],[-9,-7],[-13,-11]],[[-5,1.6],[-12,2],[-18,2.6]],[[1,-4],[3.4,-11],[5,-17]],[[4,-3],[9.6,-7],[14,-6]],[[2,5],[6.4,11.4],[11,17.4]],[[9.6,-7],[11,-13],[19,-23]]];for(const L of GR_)way(L.map(([x,y])=>[X0+x,Y0+y]),1.8);
 const A=(k,x,y,o)=>obj.push({k,x:X0+x+.5,y:Y0+y+.5,...o}),cl=(x,y,v)=>{const i=(Y0+Math.round(y))*N+X0+Math.round(x);g[i]=v?1:0;wl[i]=v?0:4},
  // малюнок і клітинки, які він займає: від (a,b) до (c,d) включно, відступ від свого місця
  B=(im,x,y,a,b,c,d,o)=>{A('prop',x,y,{im,kp:1,...o});if(a!=null)for(let j=b;j<=d;j++)for(let i=a;i<=c;i++)cl(x+i,y+j)},B1=(im,x,y,o)=>B(im,x,y,0,0,0,0,o),fl=(im,x,y,o)=>flt.push({im,x:X0+x+.5,y:Y0+y+.5,o});
 // стежки: витоптана земля й камені вздовж ліній
 for(const L of GR_)for(let i=1;i<L.length;i++){const[a,b]=L[i-1],[c,d]=L[i],n=Math.hypot(c-a,d-b)/1.15|0;for(let k=0;k<=n;k++){const x=mix(a,c,k/n)+(r()-.5)*.9,y=mix(b,d,k/n)+(r()-.5)*.9;fl(gyDirt(r()*3|0),x,y);if(r()<.42)fl(gySlab(r()*4|0),x+(r()-.5)*1.6,y+(r()-.5)*1.6)}}
 /* вогонь */
 const post=(k,L)=>{const[x,y]=L[r2()*L.length|0];A('frn',x,y,{n:k,s:DZN[k]})},r2=Math.random,hm=F.q>3;
 A('cool',0,0,{i:0});A('stash',-2.6,3.4,{i:0});post('frdan',hm?[[-2.6,-2.8],[-2.6,-2.8],[-10.8,-12.6]]:[[-2.6,-2.8]]);post('frdim',[[3.8,-1.8],[16.4,-5.2]]);post('frvov',[[-5,1.2],[-15.2,-6]]);A('frk',.8,-4.8,{});A('frw',6.4,3.2,{});A('dog',2.4,2.6,{i:1});
 B('tent0',-4,-9,-1,-1,1,0);B('tent2',-9.6,-2.6,-1,-1,1,0);B('tent1',6.4,-8.2,-1,-1,1,0);B('tent2',-9,6.6,-1,-1,1,0);B1('crates',-1.2,-9.4);B1('hay',8.6,5.4);B1('gl_wood',1.4,10.2);B1('well',-6.6,-6.2);B1('gl_beu',.4,-2.9);B('gl_ben',-3.1,.2,0,0,0,0);
 /* ставок, місток, лазня */
 {const[a,b]=GYP;for(let y=-7;y<=7;y++)for(let x=-7;x<=7;x++)if(gyWv(x,y)<1.02)cl(a+x,b+y);fl(gyPond(),a,b,1);fl(gyPier(),-20.6,2.6,1);for(let x=-23;x<=-18;x++)for(const y of[2,3])cl(x,y,1);
  for(const[x,y,k]of[[-26.6,-1.4,1],[-28.6,.8,1],[-29,3.4,0],[-27.6,6,1],[-24.6,7.2,0],[-24.2,-2,0],[-21.4,6.8,1]])fl(ob('gl_lil'),x+(k?1.1:.4),y+(k?.8:-.6)),A('prop',x,y,{im:'gl_rd0',kp:1});A('prop',-22.6,5.4,{im:'gl_boat',kp:1})}
 B('gl_ban',-19,-5.4,-1,-1,1,1,{ht:1});B1('gl_wood',-22.6,-4.4);B1('gl_ben',-16.2,6.6);B1('gl_fsh',-18.6,9.4);B1('gl_lan',-16.6,-.4,{lt:1});B1('gl_ben',-14.6,4.6);
 /* майстерня й вежа */
 B('gl_hut',-15.4,-16.4,-1,-2,1,1,{ht:1});B('gl_dsk',-10.4,-14.8,0,-1,0,0);B1('anvil',-7.6,-13);B1('forge',-8.4,-15);B('gl_tow',-19.4,-9.4,-1,-1,1,1,{ht:1});B1('crates',-18.6,-14.2);B1('gl_flg',-12,-18.6);B1('gl_lan',-12.6,-8,{lt:1});B1('crates',-22,-11.4);
 /* майданчик */
 for(const[x,y]of[[1,-26],[4,-26.8],[7,-26.4]])B1('gl_tgt',x,y);B1('dummy',7.4,-19.4);B1('dummy',10.6,-18.6);B1('rack',-1.4,-23.4);B1('hay',-2.6,-20.6);B1('hay',9.8,-25);B1('rack',.4,-14.6);B1('gl_lan',5.6,-14.2,{lt:1});for(const[k,x,y]of[['gl_fv',-3.2,-18],['gl_fv',-3,-16.2],['gl_fu',-1.6,-15]])B1(k,x,y);
 /* кухня й город */
 B1('pot',14.4,-6.6);B('gl_oven',17.4,-12.6,0,0,1,0);B1('gl_fsh',20.4,-12);B('gl_tab',18.6,-8.4,0,-1,0,0);B1('gl_wood',14.4,-11.2);B1('gl_axe',13,-9.6);B1('gl_lan',11.4,-5,{lt:1});fl(gySoil(),21.6,-5.4,1);
 for(let j=0;j<4;j++)for(let i=0;i<3;i++){const x=20.2+i*1.25,y=-7.4+j*1.25;if(i==2&&j==1){B1('gl_scr',x,y);continue}A('prop',x,y,{im:i+j&1||j>2?'gl_cab':'gl_pum',kp:1});cl(x,y)}for(const[x,y]of[[23.4,-9.8],[22.4,-10.6],[24.2,-8.8]])A('prop',x,y,{im:'gl_sun',kp:1});for(const[x,y]of[[20.4,-1.6],[18.6,-1.2]])B1('gl_fu',x,y);
 /* шинок і сцена */
 B('gl_tav',5.8,18.4,-1,-2,1,3,{ht:1});B('gl_stg',11.8,11.6,-1,-2,1,2,{ht:1});for(const[x,y]of[[11.4,19.4],[15.4,17.4],[12.6,23.4]])B('gl_tab',x,y,0,-1,0,1);B1('gl_ben',17,12.6);B1('gl_lan',9.4,21.6,{lt:1});B1('gl_lan',17.6,20.4,{lt:1});B1('gl_lan',16.6,9.4,{lt:1});B1('hay',18.8,15.4);
 for(const[a,b,s]of[[[9.4,21.6],[17.6,20.4],0],[[17.6,20.4],[16.6,9.4],2]]){const dx=(b[0]-a[0]-b[1]+a[1])*16|0,dy=(b[0]-a[0]+b[1]-a[1])*8|0;obj.push({k:'svy',t:'gar',x:X0+.5+(a[0]+b[0])/2,y:Y0+.5+(a[1]+b[1])/2+1.4,a:[X0+a[0]+.5,Y0+a[1]+.5],im:gyGar(dx,dy,12,s)})}
 /* брама */
 B('gl_arc',-2.7,26.4);for(const x of[-5.3,-.1])cl(x,26.4);for(let x=-5;x<=0;x++)for(let y=24;y<=29;y++)if(x>-5&&x<0)cl(x,y,1);for(const x of[-7,-9.1,-11.2,1.7,3.8,5.9]){A('prop',x,26.9,{im:'gl_pu',kp:1,ht:1});cl(x-.5,26.9);cl(x+.5,26.9)}for(let x=-13;x<=8;x++)if(x<-5||x>-1)for(let y=28;y<=30;y++)cl(x,y);
 B1('gl_flg',-6.4,24.6);B1('gl_flg',1.2,24.6);B1('cart',-8.8,18.6);B1('hay',-9.4,21.4);B1('crates',-8.2,23.2);B1('gl_lan',1.6,20.4,{lt:1});
 for(const[x,y]of[[-7.6,-9.4],[-11.4,-6],[-12.2,-1],[-11.6,4.8],[-4.6,10.4],[.6,12.4],[5.4,9],[9.6,8.6],[8.4,-4.6],[8.8,-12.4],[1.4,-11.6]])A('torch',x,y);
 // штуки, з якими можна щось робити
 for(const[t,x,y,b]of[['fish',-23.6,2.6],['bel',9.8,-22.4,1],['ban',-19+1.9,-5.4+2.2],['brd',-.2,17,1],['dsk',-10.4,-14.8],['spy',-16.6,-10.4,1]]){A('svy',x,y,{t,s:GYL[t].n});if(b)cl(x,y)}
 for(let i=0;i<6;i++){const a=i*1.1;A('svy',16.8+Math.cos(a)*1.8,-4.6+Math.sin(a)*1.1,{t:'hen',v:i==5?2:i&1,d:i&3,m:0,w:rnd(0,3)})}
 const st=[92.5,137.5];obj.push({k:'tp',x:st[0]-1.8,y:st[1]+.6,s:'Стежка до табору вигнанців',fb:1});
 obj.push({k:'chest',x:110.5,y:46.5,i:0},{k:'chest',x:53.5,y:88.5,i:1},{k:'shrine',x:56.5,y:92.5,i:0});
 if(F.q<3)BT.forEach(([x,y],i)=>obj.push({k:'frb',x:x+.5,y:y+.5,i,s:'Порожня пляшка'}));
 if(F.q<3)obj.push({k:'frs',x:GY[0]+.5,y:GY[1]+.5,s:'Сєва',m:'lie',t:0,fr:0,dir:1});else obj.push({k:'frs',x:X0+2.5,y:Y0+4.5,s:'Сєва',m:'idle',t:1,fr:0,dir:1});
 // звірі сидять уздовж стежки, у самому таборі й на дорозі до нього тихо
 let id=0;const lv=clamp(S.p.lv-1,lvA(0)+1,lvA(2)+3),pk=(X,Y,n,el)=>{for(let k=0;k<n;k++)for(let q=0;q<9;q++){const x=X+(r()-.5)*5,y=Y+(r()-.5)*5;if(!g[(y|0)*N+(x|0)]||!g[(y+.4|0)*N+(x+.4|0)])continue;mobs.push({id:'fr'+id++,pk:700+(X|0),k:['wolf','spid','wolf'][(id+k)%3],x,y,hx:x,hy:y,lv,el:el&&!k?1+(r()*ELITE.length|0):0});break}};
 pk(119,67,4);pk(134,68,5,1);pk(152,72,4);pk(160,60,3);pk(109,52,4);pk(64,89,4);pk(56,93,4,1);if(F.q<3)pk(GY[0]-1,GY[1]+4,6,1);
 for(let i=0;i<9;i++){const a=r()*TAU,q=1.2+r()*3;dec.push([GY[0]+.5+Math.cos(a)*q,GY[1]+.5+Math.sin(a)*q,'frbt',0])}for(let i=0;i<4;i++)dec.push([X0+3+r()*3,Y0+4+r()*4,'frbt',0]);for(let i=0;i<9;i++)dec.push([X0+8+r()*9,Y0+15+r()*9,'frbt',0]);
 for(let y=22;y<=156;y++)for(let x=36;x<=180;x++){const i=y*N+x;vf[i]=r()*6|0;if(g[i]||wl[i])continue;let nr=0;for(let b=-14;b<=14&&!nr;b+=2)for(let a=-14;a<=14&&!nr;a+=2)if(g[(y+b)*N+x+a])nr=1;if(!nr)continue;wl[i]=4;if(r()<.42)wl[i]=g[i-1]||g[i-N]||g[i-N-1]?1:2}
 for(let k=0;k<1700;k++){const y=28+r()*122,x=40+r()*136;if(g[(y|0)*N+(x|0)]&&!(x<81&&x>73.5&&y>99.5&&y<102.5))dec.push([x,y,(q=>q<.5?'tuft':q<.72?'fern':q<.88?'flow':'rub')(r()),r()*3|0])}
 return{n:0,town:1,fld:1,fr:1,g,rooms:[],obj,mobs,vf,wl,flt,lights:[],dec,start:{x:st[0],y:st[1]-1.3},ex:{x:X0,y:Y0},cx:X0,cy:Y0,car:0}}
/* --- Сєва ходить від вогню до шинку й назад --- */
const GYH2=[[.5,.5,8],[11.6,15.6,5.4]],gyHome=o=>{const d=GYH2.map(h=>Math.hypot(o.x-DZC[0]-h[0],o.y-DZC[1]-h[1]));return GYH2[d[0]<=d[1]?0:1]},GYR=[[2.6,6.4],[5.4,10.8],[9,14.6]];
function gyRoam(o,set){if(dzQ()<4||Math.random()>.13)return 0;const h=gyHome(o)==GYH2[0],L=(h?GYR:[...GYR].reverse()).map(([x,y])=>[DZC[0]+x+.5,DZC[1]+y+.5]);if(!los(o.x,o.y,...L[0]))return 0;[o.gx,o.gy]=L[0];o.rt=L.slice(1);o.v=1.9;set('walk',12);return 1}
// Сєва далеко: він уже йшов сюди тією самою дорогою, тож з'являється за краєм екрана, а не біжить через весь табір
const gyCome=o=>{const R=9;if(Math.hypot(o.x-P.x,o.y-P.y)<R+1)return;const q={x:o.x,y:o.y};for(let i=0;i<400;i++){const d=Math.hypot(q.x-P.x,q.y-P.y);if(d<R)break;const s=flow&&down(flow,q);if(!s)break;const l=Math.hypot(...s)||1;q.x+=s[0]/l*.4;q.y+=s[1]/l*.4}if(Math.hypot(q.x-P.x,q.y-P.y)<R+1&&![-.3,.3].some(a=>[-.3,.3].some(b=>sol(q.x+a,q.y+b)))){o.x=q.x;o.y=q.y;return}
 let b=null,bd=1e9;for(let i=0;i<48;i++){const w=i/48*TAU,x=P.x+Math.cos(w)*R,y=P.y+Math.sin(w)*R;if([-.35,.35].some(a=>[-.35,.35].some(b=>sol(x+a,y+b)))||!los(x,y,P.x,P.y))continue;const d=Math.hypot(x-o.x,y-o.y);if(d<bd){bd=d;b=[x,y]}}if(b)[o.x,o.y]=b};
// друга не видно: його голос чути з того боку, де він стоїть
const GYV={},gyFar=o=>{if(!P||!o||!o.k||!/^fr[ns]$/.test(o.k))return null;const x=o.x-P.x,y=o.y-P.y,a=Math.abs(x-y)*16,b=Math.abs(x+y)*8;if(a<LW*.46&&b<LH*.42)return null;const k=Math.min(LW*.27/(a||1),LH*.26/(b||1)),v=GYV[o.n||'s']||(GYV[o.n||'s']={});v.x=P.x+x*k;v.y=P.y+y*k;return v};
/* --- що можна робити --- */
let gyG=null,gyB=0,gyS=0,gyHn=0,gyPos=null,gyCd=0;
const gyT=q=>dzT(...q),gyRe=(id,L)=>tyRe('gl'+id,L);
for(const k in GYL){const D=GYL[k];for(const n of['re','hi','mid','lo'])for(const q of D[n]||[])if(q[0]=='frsev')DZR.add(q[1])}
// силомір: позначка ходить між 0 і 1, під дзвоном затримується найменше
const gyLev=()=>{const t=(T-gyG.t0)*1.15%2;return Math.pow(t<1?t:2-t,.8)};
const GYA={
 fish(o){const D=GYL.fish;if(!gyG||gyG.k!='fish'){gyG={k:'fish',o,m:'wait',t:rnd(1.6,4.2),a:0};note(gyT(D.how),'#a8dcff');xAn('cast',.5);later(.35,()=>{kdSnd(900,240,.2,.12);ring(o.x,o.y,.7,'#a8dcff',.5)});return}
  const G=gyG;xAn('pick',.45);if(G.m=='wait'){gyG=null;note(gyT(D.soon),'#d8cfb4');kdSnd(700,300,.12,.08);return}gyG=null;kdSnd(500,1400,.3,.16);for(let i=0;i<(calm?4:16);i++)fx.push({k:'p',x:o.x+rnd(-.3,.3),y:o.y+rnd(-.3,.3),z:2,vx:rnd(-1.2,1.2),vy:rnd(-1.2,1.2),vz:rnd(60,130),c:pick(['#a8dcf0','#e8f8ff','#5a9ab0']),t:rnd(.4,.8),b:3});
  if(Math.random()<.42)note(gyT(dzBag('glj',D.junk)),'#ffd95e');else{const V=S.p.sv||(S.p.sv={}),k=Math.round((.3+Math.random()**2.2*8.4)*10)/10,b=V.fish||0,s=LANG=='en'?String(k):String(k).replace('.',',');if(k>b){V.fish=k;save();SN.lvl();ring(P.x,P.y,1.8,'#ffd860',.5)}else SN.drop();note(gyT(D.kg)+': '+s+'. '+gyT(D.rec)+': '+(LANG=='en'?String(Math.max(k,b)):String(Math.max(k,b)).replace('.',',')),k>b?'#ffd95e':'#a8dcff')}
  if(++gyS%2)later(1,()=>gyRe('fish',D.re))},
 bel(o){const D=GYL.bel;if(!gyG||gyG.k!='bel'){gyG={k:'bel',o,t0:T};note(gyT(D.how),'#a8dcff');SN.ui();return}if(gyG.h!=null)return;const v=gyLev();gyG.h=v;gyG.t1=T+.3;xAn('slam',.45);later(.3,()=>{SN.hit();SN.boom();puff(o.x+.9,o.y,'#8a7a60',calm?4:12,2.4,16)});const hi=v>.93;later(.3+.55*v,()=>{if(hi){for(const[f,d]of[[1320,1.4],[1980,1.1],[2640,.8]])kdSnd(f,f*.98,d,.07,'bandpass');SN.lvl();ring(o.x,o.y,3,'#ffd860',.7);tyTr(o.x,o.y,gyT(D.ding),'#ffe070')}});later(1.5,()=>{gyG=null;note(Math.round(v*100)+' / 100',hi?'#ffd95e':'#d8cfb4');gyRe('b'+(hi?'h':v>.6?'m':'l'),hi?D.hi:v>.6?D.mid:D.lo)})},
 ban(o){if(gyB>0)return;gyB=3;gyPos=[P.x,P.y];P.hid=1;P.goal=null;SN.drop();kdSnd(2600,900,2.4,.1);for(let i=0;i<5;i++)later(.3+i*.5,()=>{if(gyB>0)puff(o.x-.6,o.y-.6,'#d8e0dc',calm?3:9,1.2,46)})},
 brd(){const D=GYL.brd,go=()=>{const q=dzBag('glw',D.l);msg(gyT(D.t),gyT(q),[[gyT(D.nx),go],[gyT(D.by),()=>show('play')]])};P.goal=null;go()},
 dsk(o){const D=GYL.dsk;note(gyT(dzBag('gld',D.l)),'#e0d2a4');SN.tick();if(++gyS%2)later(1.4,()=>gyRe('dsk',D.re))},
 spy(o){if(gyG&&gyG.k=='spy'){gyG=null;return}SN.ui();gyG={k:'spy',o,t:0,i:-1,p:[P.x,P.y],L:[[12,17],[-23,3],[20,-7],[20,-28]].map(([x,y])=>[DZC[0]+x-P.x,DZC[1]+y-P.y])}}};
function gyTick(dt){if(gyB>0){gyB-=dt;P.goal=null;P.x=gyPos[0];P.y=gyPos[1];P.roll=0;if(gyB<=0){gyB=0;P.hid=0;P.hp=sf.life;P.mp=sf.mana;P.stm=T+14;xAn('shout',.6);SN.lvl();const D=GYL.ban,L=FEM.includes(S.p.cls)?[...D.outf,...D.out.slice(1)]:D.out;tyTr(P.x,P.y,gyT(dzBag('glo',L)),'#ffd8c0');later(1.8,()=>gyRe('ban',D.re))}}
 if(P.stm>T&&!calm&&Math.random()<dt*9)fx.push({k:'p',x:P.x+rnd(-.2,.2),y:P.y+rnd(-.2,.2),z:rnd(20,46),vx:0,vy:0,vz:26,c:pick(['#d8e0dc','#b8c4c0']),t:rnd(.5,1),b:2});
 const G=gyG;if(G){if(G.k!='spy'&&Math.hypot(P.x-G.o.x,P.y-G.o.y)>4){gyG=null}else if(G.k=='fish'){G.a+=dt;G.t-=dt;if(G.t<=0)if(G.m=='wait'){G.m='dip';G.t=1.15;kdSnd(420,160,.18,.16);ring(G.o.x,G.o.y,.9,'#d8f0ff',.5)}else{gyG=null;note(gyT(GYL.fish.late),'#d8cfb4')}}
  else if(G.k=='spy'){G.t+=dt;const s=3.1,i=G.t/s|0;if(P.mv||i>=G.L.length||Math.hypot(P.x-G.p[0],P.y-G.p[1])>.3){gyG=null;later(.6,()=>gyRe('spy',GYL.spy.re))}else if(i!=G.i){G.i=i;later(.9,()=>gyG==G&&G.i==i&&note(gyT(GYL.spy.st[i]),'#ffe9b0'))}}}
 // камера підзорної труби пливе, а не стрибає
 {const t=gyG&&gyG.k=='spy'?gyG.L[Math.max(0,gyG.i)]:[0,0];if(gyCam||gyG&&gyG.k=='spy'){const c=gyCam||[0,0],k=1-Math.exp(-dt*2.6);c[0]+=(t[0]-c[0])*k;c[1]+=(t[1]-c[1])*k;gyCam=!(gyG&&gyG.k=='spy')&&Math.hypot(...c)<.12?null:c}}
 gyHens(dt)}
/* кури: клюють, тиняються, тікають від героя */
function gyHens(dt){const[hX,hY]=M.hen||[DZC[0]+17.4,DZC[1]-4.4];if(Math.abs(P.x-hX)+Math.abs(P.y-hY)>42)return;gyCd-=dt;for(const o of M.obj){if(o.t!='hen'||o.k!='svy')continue;const x=o.x-P.x,y=o.y-P.y,d=Math.hypot(x,y);o.w-=dt;if(d<2.1&&!P.hid&&o.m<2){o.m=2;o.w=rnd(.7,1.3);const a=Math.atan2(y,x)+rnd(-.7,.7);o.vx=Math.cos(a)*5;o.vy=Math.sin(a)*5;if(gyCd<=0){gyCd=.5;const c=520+rnd(0,160);beep('hen',c,c*1.5,.11,'square',.025);say(o,LANG=='en'?pick(['Cluck!','Cluck-cluck!','Bawk!']):gyT([pick(GYL.hen.cry)]),'#ffe9b0',.8);if(++gyHn%7==0&&!M.hen)later(.9,()=>gyRe('hen',GYL.hen.re))}for(let i=0;i<(calm?1:4);i++)fx.push({k:'p',x:o.x,y:o.y,z:12,vx:rnd(-1,1),vy:rnd(-1,1),vz:rnd(20,50),c:['#e8e0cc','#b8703a','#7a2a1a'][o.v],t:rnd(.4,.8),b:2})}
  else if(o.w<=0){const h=Math.hypot(o.x-hX,o.y-hY),q=Math.random();if(q<.45&&h<3.6){o.m=0;o.pk=Math.random()<.7;o.w=rnd(1,2.6)}else{const a=h>2.6?Math.atan2(hY-o.y,hX-o.x)+rnd(-.5,.5):rnd(0,TAU);o.m=1;o.vx=Math.cos(a)*1.3;o.vy=Math.sin(a)*1.3;o.w=rnd(.5,1.4)}}
  if(o.m){const a=o.x,b=o.y;move(o,o.vx*dt,o.vy*dt,.2);if(o.m<2&&Math.hypot(o.x-a,o.y-b)<dt*.3)o.w=0;const s=o.vx-o.vy,z=o.vx+o.vy;o.d=z>0?s>0?0:1:s>0?3:2}}}
/* --- під'єднання --- */
QNR.svy=2;const nrGl=qNear;qNear=function(o){return o.k=='svy'?GYA[o.t]&&!gyB?1:0:nrGl(o)};
const acGl=act;act=function(){const o=near;if(gyB>0)return;if(!o||o.k!='svy')return acGl();P.goal=null;P.dir=dirOf(o.x-P.x,o.y-P.y);if(T<(GYA.lk||0))return;GYA.lk=T+.3;GYA[o.t](o)};
const ctGl=control;control=function(){if(gyB>0){In.f=false;P.mv=0;return null}return ctGl()};const dgGl=dodge;dodge=function(){if(gyB>0)return;return dgGl.apply(this,arguments)};
const stGl=step;step=function(dt){stGl(dt);if(!P||DEMO||mode!='play')return;if(dzOn()&&P.hp>0)gyTick(dt);else if(gyCam||gyG)gyCam=gyG=null};
const enGl=enter;enter=function(){if(P&&gyB>0)P.hid=0;gyG=null;gyB=0;gyCam=null;const x=enGl.apply(this,arguments);if(!self.BOT&&!DEMO&&S&&S.tw==1&&S.a&&S.a.n<3)idle(gyWarm);return x};
/* --- малюнок --- */
const gyStm=(a,b,n,c,h)=>{if(calm||GF.l>1)return;for(let i=0;i<n;i++){const p=(T*.32+i/n)%1,z=5+p*13;g.globalAlpha=.2*(1-p);g.fillStyle=c;g.beginPath();g.ellipse(a+Math.sin(T*.8+i*2)*5*p+p*7,b-p*h,z*.6,z*.45,0,0,TAU);g.fill()}g.globalAlpha=1};
const GYD={
 gar(e,a,b){const[p,q]=iso(...e.a);g.drawImage(e.im,p+8-e.im.x0|0,q-60-e.im.y0|0)},
 hen(e,a,b){const p=e.m?2+((T*(e.m>1?14:8)|0)&1):e.pk&&(T*3+e.w*2|0)%3?1:0,im=gyHen(e.v,p,e.d);shd(e.x,e.y,.16);g.drawImage(im,a-im.width/2|0,b-im.oy-(e.m>1?Math.abs(Math.sin(T*16))*3:0)|0)},
 fish(e,a,b,put,lit,lb){const G=gyG&&gyG.k=='fish'?gyG:null;if(GF.l<2&&!calm)for(let i=0;i<7;i++){const t=(T*.3+hash(i,7))%1,[u,v]=iso(DZC[0]+GYP[0]+.5+(hash(i,8+(T*.3+hash(i,7)|0))-.5)*7,DZC[1]+GYP[1]+.5+(hash(i,9+(T*.3+hash(i,7)|0))-.5)*6);g.globalAlpha=Math.sin(t*PI)*.5;g.fillStyle='#a8d0d8';g.fillRect(u-4|0,v|0,8,1);g.fillRect(u-1|0,v+2|0,5,1)}g.globalAlpha=1;
  if(!G){lb(26,e.s);return}const[c,d]=iso(P.x,P.y),dip=G.m=='dip',y=b-3+(dip?4:Math.sin(T*3)*1.2),hx=mix(c,a,.62)|0,hy=d-50;g.strokeStyle='#1a100a';g.lineWidth=3;g.beginPath();g.moveTo(c,d-24);g.lineTo(hx,hy);g.stroke();g.strokeStyle='#8a6236';g.lineWidth=1.4;g.stroke();g.strokeStyle='#d8e8f0';g.lineWidth=.8;g.beginPath();g.moveTo(hx,hy);g.lineTo(a,y-4);g.stroke();ell(e.x,e.y,.24+(G.a*.7%1)*.4,'rgba(200,230,240,.4)',1);g.fillStyle='#fff';g.fillRect(a-2|0,y-5|0,4,3);g.fillStyle='#e82a28';g.fillRect(a-2|0,y-2|0,4,dip?1:3);if(dip){ell(e.x,e.y,.3+(1.15-G.t)*.5,'#d8f0ff',1.2);lit(a,b,90,'#ffe070')}lb(dip?34:26,dip?'Тягни!':'Поплавець',dip?'#ffe070':'#a8dcff')},
 bel(e,a,b,put,lit,lb){put(ob('gl_bel'));const G=gyG&&gyG.k=='bel'?gyG:null,H=78;if(G){let v;if(G.h==null){v=gyLev();g.fillStyle='#120c08';g.fillRect(a+11|0,b-16-H*v-3|0,9,7);g.fillStyle=v>.93?'#ffe070':'#e8dcc0';g.fillRect(a+12|0,b-16-H*v-2|0,7,5)}else{const t=T-G.t1;v=t<0?0:t<.55*G.h?G.h*Math.sin(t/(.55*G.h)*PI/2):G.h*Math.max(0,1-((t-.55*G.h)/.5)**2)}if(G.h!=null){g.fillStyle='#120c08';g.fillRect(a-3|0,b-16-H*v-3|0,9,8);g.fillStyle='#ffb040';g.fillRect(a-2|0,b-16-H*v-2|0,7,6);g.fillStyle='#fff0b0';g.fillRect(a-1|0,b-16-H*v-1|0,3,2)}}lit(a,b-60,70,'#ffd890');lb(128,e.s)},
 ban(e,a,b,put,lit,lb){const[p,q]=iso(DZC[0]-18.5,DZC[1]-4.9);gyStm(p-18,q-72,5,'#c8d0cc',44);lit(a-8,b-26,100,'#ff8a3a');lb(30,e.s)},
 brd(e,a,b,put,lit,lb){put(ob('gl_brd'));lit(a+6,b-40,86,'#ffc070');lb(76,e.s)},
 dsk(e,a,b,put,lit,lb){lit(a-14,b-40,70,'#ffd070');lb(56,e.s)},
 spy(e,a,b,put,lit,lb){put(ob('gl_spy'));lb(56,e.s)}};
svD.svy=(e,a,b,put,lit)=>GYD[e.t](e,a,b,put,lit,(y,s,c)=>{if(Math.hypot(e.x-P.x,e.y-P.y)<(near==e?9:5.4))labels.push({x:a,y:b-y,s,c:c||'#e8d8a8',o:e})});
// ліхтарі, вікна, піч і дим із коминів
Object.assign(PRL,{gl_lan(a,b,lit){lit(a,b-26,104,'#ffb050')},gl_tab(a,b,lit){lit(a,b-32,52,'#ffc060')},gl_arc(a,b,lit){lit(a-24,b-48,84,'#ffb050');lit(a+34,b-26,84,'#ffb050')},gl_tav(a,b,lit){lit(a+22,b-52,96,'#ffb050');lit(a-22,b-32,96,'#ffb050')},gl_stg(a,b,lit){lit(a+22,b-66,84,'#ffb050');lit(a-50,b-30,84,'#ffb050')},
 gl_hut(a,b,lit){lit(a+22,b-26,92,'#ffb040');lit(a-16,b-34,70,'#ffb050');gyStm(a+4,b-92,4,'#8a8c94',52)},gl_oven(a,b,lit){lit(a,b-10,98,'#ff8a3a');gyStm(a,b-46,4,'#9a9488',40)},gl_tow(a,b,lit){lit(a,b-126,90,'#ffb050')}});
