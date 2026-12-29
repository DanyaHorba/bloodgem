// Великий табір вигнанців (перший акт): стара площа з вогнем угорі, а нижче ринок, плац, суха річка з мостами, хати, млин із житом і каплиця.
// Відступи скрізь від вогню (56,56): x праворуч униз по екрану, y ліворуч униз. Стара площа, ворота й західний край стоять точно там, де були:
// на них тримаються збереження, фінал і veil.js. Малюнки tw_… у camp_art.js, слова в camp_lines.js.
const TWC=56,twOn=(x,y)=>x>=-16&&y>=-16&&x<=50&&y<=50&&x+y>=-26&&x-y<=48&&y-x<=48&&x+y<=82,
 // сухе річище: від східної огорожі до південної
 TWR=[[53,9.4],[44,11.2],[36,12.4],[29,14],[23.4,16.6],[19,21],[16.6,27],[15.6,33],[14.4,39],[12.6,45],[11,53]],
 TWP=[[[2.4,0],[9,-1.4],[16,-3.2],[24,-3.6],[33,-3.2],[42,-1.4]],[[.4,3],[.6,10],[-.6,17],[1,26],[2.6,34],[2,43]],[[3.4,3.6],[9,9],[14.4,13.4],[20,19],[26,25],[31,31.4],[33,39]],[[33,-3.2],[34.4,5],[34,12.4],[33.4,20],[31,31.4]],[[1,26],[8,28.4],[16.4,28.2],[24,27.6],[31,31.4]],[[-.6,17],[-6,20.4]],[[2.6,34],[9,38.4],[14.6,38.6],[21,39],[25.4,40.6]]],
 TWH=[8.6,33.4];// кури
const twDry=(x,y)=>{let d=99;for(let i=1;i<TWR.length;i++){const[a,b]=TWR[i-1],[c,e]=TWR[i],u=c-a,v=e-b,t=clamp(((x-a)*u+(y-b)*v)/(u*u+v*v),0,1);d=Math.min(d,Math.hypot(x-a-u*t,y-b-v*t))}return d};
// земля: потрісканий мул, піщаний берег, містки
const twMud=i=>gyFl('tmud'+i,()=>gyPx(132,68,(u,v,X,y)=>{const d=Math.hypot(X-66,(y-34)*2)/66+(rnB(X*1.3+i*70,y*2.6)-.5)*.6;if(d>.96)return;const n=rnB(X*2+i*40,y*4),e=.6+n*.5;let c=[50*e,40*e,33*e],m=9,q=9;const U=u*2.1+(rnB(X+i*9,y*2)-.5)*.8,V=v*2.1+(rnB(X*1.1+90,y*2+i*9)-.5)*.8,A=Math.floor(U),B=Math.floor(V);for(let b=-1;b<2;b++)for(let a=-1;a<2;a++){const h=hash(A+a+i*17,B+b),w=hash(B+b+31,A+a+i*13),z=Math.hypot(A+a+h-U,B+b+w-V);if(z<m){q=m;m=z}else if(z<q)q=z}if(q-m<.13)c=[17,13,12];else if(q-m<.24)c=c.map(z=>z*1.28);return[...c,clamp((.96-d)*3.2,0,1)]}));
const twBnk=i=>gyFl('tbnk'+i,()=>gyPx(170,88,(u,v,X,y)=>{const d=Math.hypot(X-85,(y-44)*2)/85+(rnB(X*1.2+i*60,y*2.4)-.5)*.62,n=rnB(X*3+i*30,y*5),e=.6+n*.62;if(d>.94)return;return[74*e,60*e,42*e,clamp((.94-d)*1.9,0,.72)]}));
// місток уздовж x (k 0) або навскіс, уздовж y (k 1): дошки, поруччя окремо, щоб герой міг бути між ними
const twBrg=k=>gyFl('tbrg'+k,()=>{const P=[];for(let i=0;i<19;i++){const u=-2+i*.222,w=hash(i,61+k)*.1,c=['#6b4828','#5a4028','#7a5834','#64452a','#50381f'][i*7%5];P.push(k?[[u,-.86-w,.12],[u,.86+hash(i,63)*.1,.12],.12,.12,c,0]:[[-.86-w,u,.12],[.86+hash(i,63)*.1,u,.12],.12,.12,c,0])}return pr(P,150,104,52,30)});
function genTownB(){const r=rng(77),g=new Uint8Array(N*N),wl=new Uint8Array(N*N),vf=new Uint8Array(N*N),obj=[],dec=[],flt=[],C=TWC,K=1.62,R=(im,x,y,o)=>flt.push({im,x:C+x+.5,y:C+y+.5,o});
 for(let y=-16;y<=50;y++)for(let x=-16;x<=50;x++)if(twOn(x,y))g[(C+y)*N+C+x]=1;
 const at=(k,x,y,o)=>obj.push({k,x:C+x+.5,y:C+y+.5,...o}),A=(k,x,y,o)=>at(k,x*K,y*K,o),cl=(x,y)=>{const i=(C+Math.round(y))*N+C+Math.round(x);g[i]=0;wl[i]=4},block=(x,y,w,h)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)cl(x+i,y+j)},pr1=(im,x,y,w,h)=>{A('prop',x,y,{im});if(w)block(Math.round(x*K)-(w>1?1:0),Math.round(y*K)-(h>1?1:0),w,h)},
  // нове: малюнок і клітинки від (a,b) до (c,d) відносно його місця
  B=(im,x,y,a=0,b=0,c=0,d=0,o)=>{at('prop',x,y,{im,kp:1,...o});for(let j=b;j<=d;j++)for(let i=a;i<=c;i++)cl(x+i,y+j)};
 /* стара площа, без змін */
 A('cool',0,0,{i:0});A('stash',-2,.6,{i:0});A('merch',5,-3,{i:0});for(const[n,x,y]of[['smith',5.4,3],['heal',-4,4.4],['capt',-5.4,-2.4],['eld',-.8,-4.4]])A('npc',x,y,{n});A('gate',2.2,-10.1);
 for(const[im,x,y]of[['tent0',7.8,-5],['tent1',-7.6,-5],['tent2',-6.6,6.8],['tent0',.6,8.6],['tent1',7,7],['tent2',9,-1.4],['tent1',-9,3.4],['tent0',-3.4,8.4],['tent2',3.6,-7.2],['tent0',-5.8,-7.6]])if(im!='tent0'||x!=.6)if(!(im=='tent2'&&x==9)&&!(im=='tent1'&&x==7))pr1(im,x,y,3,2);
 for(const[im,x,y]of[['cart',7.6,-1.8],['forge',7.8,4],['anvil',6.8,1.6],['well',-3,-7],['crates',8.6,-3],['crates',-9.2,-1],['hay',-8.4,1.6],['pot',-5.6,3],['dummy',-8,-2.8],['dummy',-6.8,-.4],['rack',-3.2,-3.6],['crates',3.6,7.8],['hay',4.6,8.6],['cart',-8.6,6],['dummy',-9.2,-4.4],['rack',-7.4,-6.2],['well',6.2,-6.2],['pot',3.4,5.6],['anvil',8.8,5.4],['crates',-1.6,6.4],['hay',-4.4,9],['cart',1.8,-6.4],['crates',5.2,-8]])pr1(im,x,y,1,1);
 for(const[x,y]of[[.4,-9.4],[4,-9.4]])A('prop',x,y,{im:'flag'});A('guard',.6,-8.6);A('guard',3.8,-8.6);for(const[x,y]of[[-9,-1.2],[-6.6,-5]])A('guard',x,y);A('dog',4.2,6.4,{i:0});A('dog',1.8,1.4,{i:0});A('dog',-7.4,.9,{i:1});
 for(const[x,y]of[[1,-7.4],[3.6,-7.4],[-9.4,.4],[9.4,1.4],[-2.4,9.4],[5.4,5.6],[-2.6,-5.2],[3,3.4],[-8.8,4.4],[6.6,-6.8],[-9.4,-3],[9.4,-3.6],[-1.4,6],[-6,-8.6],[2.4,9.6],[-6.4,8]])A('torch',x,y);
 /* стежки */
 for(const L of TWP)for(let i=1;i<L.length;i++){const[a,b]=L[i-1],[c,d]=L[i],n=Math.hypot(c-a,d-b)/1.05|0;for(let k=0;k<=n;k++){const x=mix(a,c,k/n)+(r()-.5)*1.3,y=mix(b,d,k/n)+(r()-.5)*1.3;R(gyDirt(r()*3|0),x,y);if(r()<.34)R(gySlab(r()*4|0),x+(r()-.5)*1.8,y+(r()-.5)*1.8)}}
 for(let i=0;i<46;i++){const x=17+r()*24,y=-6+r()*5;R(r()<.45?gyDirt(i%3):gySlab(i%4),x,y)}
 /* суха річка */
 for(const p of[0,1])for(let i=1;i<TWR.length;i++){const[a,b]=TWR[i-1],[c,d]=TWR[i],n=Math.ceil(Math.hypot(c-a,d-b)/(p?1.5:2));for(let k=0;k<n;k++){const x=mix(a,c,k/n),y=mix(b,d,k/n);p?R(twMud(r()*3|0),x+(r()-.5)*.9,y+(r()-.5)*.9):R(twBnk(r()*2|0),x+(r()-.5),y+(r()-.5))}}
 R(twBrg(0),17.4,16.4);R(twBrg(0),16,28.2);R(twBrg(1),34.2,12.6);R(twBrg(0),14.5,38.7);
 for(let i=0;i<26;i++){const t=r()*(TWR.length-1),k=t|0,[a,b]=TWR[k],[c,d]=TWR[k+1],l=Math.hypot(c-a,d-b),s=r()<.5?-1:1,q=s*(2.1+r()*.9),x=mix(a,c,t-k)-(d-b)/l*q,y=mix(b,d,t-k)+(c-a)/l*q;if(!twOn(Math.round(x),Math.round(y))||[[17.4,16.4],[16,28.2],[34.2,12.6],[14.5,38.7]].some(p=>Math.hypot(p[0]-x,p[1]-y)<3.4))continue;if(r()<.5)at('prop',x,y,{im:'gl_rd0',kp:1});else dec.push([C+x,C+y,'rub',r()*3|0])}
 B('gl_boat',26.2,15);B('gl_boat',15.8,33.6,0,0,1,0);at('npc',19.4,15,{n:'nb0'});B('gl_fsh',21.6,13.2);B('gl_ben',17.4,13.4);
 /* ринок */
 [[17.6,-7.4,0],[23.4,-8.2,2],[29.4,-8.2,1],[35.4,-7.8,3]].forEach(([x,y,k])=>B('tw_st'+k,x,y,-2,-1,2,1,{ht:1}));B('tw_well',28.6,2.2,-1,-1,1,1);at('svy',28.8,3.6,{t:'twel',s:TWL.well.n});B('cart',40.4,-8);B('cart',22,3.2);B('crates',41.6,-5.6);B('crates',14.4,-9.2);B('hay',38.4,2.4);B('crates',24.4,4.4);B('gl_tab',34.8,1.8-1.4,0,-1,0,0);B('gl_tab',37.2,-.6-10.4,0,-1,0,0);B('tw_saw',44.6,2.8,0,-1,0,1);B('gl_wood',46.2,.2);
 for(const[im,x,y]of[['tent1',20.4,-13],['tent0',27,-13.4],['tent2',33.6,-13.2]])B(im,x,y,-1,-1,1,0);for(const[x,y]of[[14.8,-1],[20.6,-5.8],[26.4,-6.4],[32.4,-6],[38.4,-5],[24.6,1],[32.2,2],[41,1.2]])B('gl_lan',x,y,0,0,0,0,{lt:1});
 at('svy',12.8,3,{t:'tbrd',s:TWL.brd.n});cl(12.8,3);
 /* плац */
 for(const[k,x,y]of[['gl_fv',-12,20],['gl_fv',-10,20],['gl_fv',-8,20],['gl_fu',-13.4,21.6],['gl_fu',-13.4,23.6],['gl_fu',-13.4,25.6],['gl_fv',-12,27.4],['gl_fv',-10,27.4],['gl_fv',-8,27.4]])B(k,x,y,0,0,1,0);
 at('guard',-10.6,23.4,{spr:1,dir:1});at('guard',-8.7,23.4,{spr:2,dir:3});B('dummy',-4,30.4);B('dummy',-6.4,31);B('dummy',-8.8,31.6);B('rack',-5.4,18.6);B('rack',-14.4,29);B('gl_tgt',-14.6,33);B('gl_tgt',-14.2,36);at('guard',-6.8,33.6,{spr:3,dir:3,sk:'mea'});B('hay',-4.6,27.6);B('flag',-14,18.4);B('flag',-6.2,17.4);B('gl_tow',-9.4,39.4,-1,-1,1,1,{ht:1});for(const[im,x,y]of[['tent0',-14,14.4],['tent2',-4.8,37.8]])B(im,x,y,-1,-1,1,0);for(const[x,y]of[[-5.8,24.6],[-11.4,30],[-1.8,30]])at('torch',x,y);
 /* хати */
 for(const[x,y]of[[7.6,20.6],[-2.6,43],[7.4,43.6]])B('tw_cot',x,y,-2,-2,1,2,{ht:1});B('gl_hut',9.6,14.4+.2,-1,-2,1,1,{ht:1});B('tw_lnd',5.4,31.4,0,-2,0,2);B('tw_lnd',2.4,47.6,0,-1,0,1);B('gl_wood',11.6,21.4);B('gl_axe',10.6,24);B('gl_oven',-1.4,38.4,0,0,1,0);B('tw_well',5.6,37.8,-1,-1,0,0);for(const[x,y]of[[4.2,24.4],[-1,34.4],[4.6,40],[10.4,30.4]])B('gl_lan',x,y,0,0,0,0,{lt:1});
 R(gySoil(),10.6,34.4,1);for(let j=0;j<4;j++)for(let i=0;i<2;i++)B(j&1?'gl_cab':'gl_pum',9.8+i*1.4,32.6+j*1.25);B('gl_ben',4.8,17.4);B('gl_beu',4.6,45.6);B('hay',11,41);
 for(let i=0;i<6;i++){const a=i*1.1;at('svy',TWH[0]-1+Math.cos(a)*1.8,TWH[1]-.5+Math.sin(a)*1.4,{t:'hen',v:i==5?2:i&1,d:i&3,m:0,w:rnd(0,3)})}
 /* млин і жито */
 B('tw_mill',41.6,21.6,-2,-2,2,2,{ht:1});at('svy',44.2,21.6,{t:'tmil',s:TWL.mill.n,mx:C+42.1,my:C+22.1});B('tw_hay',37,17.6,-1,-1,1,1);B('tw_hay',47.2,17,-1,-1,1,1);B('cart',38,25.6);B('tw_hay',24.6,20.4,-1,-1,1,1);
 for(const[x0,y0,x1,y1]of[[37,28,46,32],[37.4,34.4,43,38]]){for(let y=y0+1.6;y<=y1;y+=2.7)for(let x=x0+1.6;x<=x1;x+=2.5)R(gySoil(),x,y,1);for(let y=y0;y<=y1;y+=1)for(let x=x0;x<=x1;x+=1){if(x==41&&y0<30||r()<.05)continue;at('prop',x+(r()-.5)*.3,y+(r()-.5)*.3,{im:'tw_wh'+(r()*3|0),kp:1,ht:1});cl(x,y)}}B('gl_scr',41,30);for(const[x,y]of[[36,24.2],[46.4,25.4],[35,33],[44.6,36.4]])B('gl_lan',x,y,0,0,0,0,{lt:1});for(const[x,y]of[[36,27],[38,27],[44,27],[46,27]])B('gl_fv',x,y,0,0,1,0);
 /* каплиця й цвинтар */
 B('tw_chap',26.4,36.6,-2,-2,2,2,{ht:1});at('svy',24,40.2,{t:'tbel',s:TWL.bell.n});at('svy',29.6,40.6,{t:'tcnd',s:TWL.cnd.n});cl(29.6,40.6);
 let q=0;for(const[x,y]of[[20.2,42.6],[23,43.8],[26,44.6],[29,44.4],[32,43.4],[21.4,46.6],[24.6,47.8],[28,48],[31.4,46.8]]){B(q%3==1?'tw_gr1':'tw_gr0',x,y);if(q%2==0)at('svy',x+.8,y+.4,{t:'tgra',s:TWL.gra.n,i:q/2});q++}for(const[x,y]of[[22,40.6],[30.6,38.4],[34.6,44]])B('gl_lan',x,y,0,0,0,0,{lt:1});for(const[x,y]of[[18.6,44.6],[18.8,48],[34.6,46]])B('gl_fu',x,y,0,0,0,1);
 /* кут біженців на сході й вежі */
 for(const[im,x,y]of[['tent2',46.4,6.4],['tent0',47,-5.4],['tent1',44.4,-11.6+1],['tent0',22,24.6],['tent1',28,18.6],['tent2',22.4,31.4]])B(im,x,y,-1,-1,1,0);B('gl_tow',47.6,-1.6-9.6+1.6,-1,-1,1,1,{ht:1});B('gl_tow',36.4,43.4-2,-1,-1,1,1,{ht:1});B('pot',25,23.2);B('crates',30.6,21.4);B('hay',19.8,33);B('crates',28.4,29.4);for(const[x,y]of[[44,5.2],[24.4,29.8],[29.6,24],[27,21.2],[21.6,34.8]])at('torch',x,y);
 // гаї: дерева всередині огорожі, щоб табір не був голим полем
 for(const[x,y,R_]of[[43.4,43.6-4.4,2.2],[12.4,48.4,1.8],[40.6,6.8,1.9],[-13.6,43,2],[13.4,24.2,1.3],[36,-13.6,1.4],[19.4,9,1.8],[49,12.4+1.4,1.6],[33.8,26,1.2],[-10.6,46.6,1.6]])for(let b=-3;b<=3;b++)for(let a=-3;a<=3;a++){const X=Math.round(x)+a,Y=Math.round(y)+b,i=(C+Y)*N+C+X;if(Math.hypot(a,b)>R_+(r()-.5)||!g[i]||obj.some(o=>Math.hypot(o.x-C-X-.5,o.y-C-Y-.5)<1.7))continue;g[i]=0;wl[i]=r()<.6?r()<.55?2:1:4}
 /* мешканці: ходять своїми стежками */
 for(const[lk,L]of[['tv1',[[15,-1.8],[31.6,-4.6],[36,-3]]],['tv0',[[39.4,-2.6],[33.6,4.4],[33.6,18]]],['tv2',[[2,14],[.6,24],[1.8,32.6]]],['tv3',[[7.6,39.4],[12,38.7],[19.4,39.6]]],['tv0',[[22,21.4],[28,27.4],[32.6,33.6]]],['tv2',[[26,-4.6],[26,-1.4],[22.6,-1]]]])at('svy',L[0][0],L[0][1],{t:'tvil',lk,L:L.map(([x,y])=>[C+x+.5,C+y+.5]),i:0,s:1,w:rnd(0,4),d:0,m:0});
 for(const[lk,x,y,d]of[['tv3',29.6,-6.2+.4,0],['tv1',17.4,-5.6+.4,0],['tv1',24,-2.4,5],['tv0',36,-5.6+.4,0]])at('svy',x,y,{t:'tvil',lk,d,m:0,w:9});
 // частокіл по межі, далі темний ліс
 const G=(x,y)=>g[(C+y)*N+C+x],BL=(x,y)=>wl[(C+y)*N+C+x]==4&&twOn(x,y)||wl[(C+y)*N+C+x]>0&&twOn(x,y);
 for(let y=-18;y<=52;y++)for(let x=-18;x<=52;x++){const i=(C+y)*N+C+x;vf[i]=r()*6|0;if(twOn(x,y))continue;const n=[[1,0],[-1,0],[0,1],[0,-1]].filter(([a,b])=>twOn(x+a,y+b));if(n.length){wl[i]=5;if(!(y<=-17&&x>=2&&x<=5))A(n.some(d=>d[0])&&!n.some(d=>d[1])?'pal2_':'pal_',x/K,y/K,{})}}
 for(const o of obj)if(o.k=='pal_'||o.k=='pal2_'){o.im=o.k=='pal_'?'pal':'pal2';o.k='prop'}
 for(let y=-34;y<=66;y++)for(let x=-34;x<=66;x++){const i=(C+y)*N+C+x;if(g[i]||wl[i])continue;vf[i]=r()*6|0;wl[i]=4;if(x>=2&&x<=5&&y<-16)continue;if(r()<.3){let f=0;for(let k=1;k<9&&!f;k++)if(twOn(x-k,y-k)||twOn(x-k,y)||twOn(x,y-k))f=1;wl[i]=f?1:2}}for(let i=0;i<N*N;i++)if(wl[i]==5)wl[i]=4;
 for(let k=0;k<820;k++){const x=C-16+r()*67,y=C-16+r()*67;if(g[(y|0)*N+(x|0)]&&Math.hypot(x-C-.5,y-C-.5)>1.6&&twDry(x-C-.5,y-C-.5)>2.3)dec.push([x,y,(q=>q<.45?'tuft':q<.62?'fern':q<.76?'flow':'rub')(r()),r()*3|0])}
 if(S.a.ret)obj.push({k:'tp',x:C+2.6,y:C+3.2,back:1});return{n:0,town:1,twb:1,hen:[C+TWH[0]-.5,C+TWH[1]],g,rooms:[],obj,mobs:[],vf,wl,flt,lights:[],dec,start:{x:C,y:C},ex:{x:C+3,y:C-16},car:0}}
/* --- що тут можна робити --- */
let twB=0,twC=0,twS=0;const twT=q=>LANG=='en'?q[1]:q[0],twSay=(o,q)=>say(o,twT(q),'#e8d8b0',2.6),twNr=()=>{let b=null,d=14;for(const o of M.obj)if(o.t=='tvil'){const l=Math.hypot(o.x-P.x,o.y-P.y);if(l<d){d=l;b=o}}return b};
for(const k of['bell','cnd','well','mill','gra'])TWL[k].k=k;
Object.assign(GYA,{
 tbrd(){const D=TWL.brd,go=()=>{const q=dzBag('twb',D.l);msg(twT(D.t),twT(q),[[twT(D.nx),go],[twT(D.by),()=>show('play')]])};P.goal=null;go()},
 tbel(o){if(T<twB)return;twB=T+2.4;o.sw=T;bellSnd(0);ring(P.x,P.y,5,'#d8a83a',.9);note(twT(dzBag('twe',TWL.bell.l)),'#ffe0a0');later(1.6,()=>{const v=twNr();if(v&&M&&M.twb)twSay(v,dzBag('twr',TWL.bell.re))})},
 tcnd(o){o.n=o.n||0;if(o.n>=9){note(twT(TWL.cnd.all),'#ffd890');return}o.n++;kdSnd(900,1500,.25,.05);note(twT(dzBag('twc',TWL.cnd.l)),'#ffd890')},
 twel(o){kdSnd(300,90,.5,.12);later(.45,()=>{kdSnd(700,300,.25,.1);note(twT(dzBag('tww',TWL.well.l)),'#a8d8ff')})},
 tmil(o){SN.ui();note(twT(dzBag('twm',TWL.mill.l)),'#e8d0a0')},
 tgra(o){SN.ui();note(twT(TWL.gra.l[o.i%TWL.gra.l.length]),'#c8c8d8')}});
// перехожі, що ходять між місцями й зрідка озиваються
function twTick(dt){twS-=dt;for(const o of M.obj){if(o.k!='svy'||o.t!='tvil')continue;const X=o.x-P.x,Y=o.y-P.y,d=Math.hypot(X,Y);if(twS<=0&&d<3.4){twS=14+rnd(0,8);twSay(o,dzBag('tws',TWL.say))}if(!o.L)continue;o.w-=dt;if(o.w>0){o.m=0;continue}if(d<1.1){o.m=0;o.w=.6;o.d=dirOf(-X,-Y);continue}
  const q=o.L[o.i],u=q[0]-o.x,v=q[1]-o.y,l=Math.hypot(u,v);if(l<.12){if(o.i==0&&o.s<0||o.i==o.L.length-1&&o.s>0){o.s=-o.s;o.w=rnd(3,8)}o.i+=o.s;o.m=0;continue}const k=Math.min(l,1.5*dt);o.x+=u/l*k;o.y+=v/l*k;o.d=dirOf(u,v);o.m=1}
 if((twC-=dt)<=0){twC=.9;const e=M.obj.find(o=>o.k=='guard'&&o.spr==1);if(e&&Math.hypot(e.x-P.x,e.y-P.y)<8){kdSnd(1900+rnd(0,900),1200,.09,.035);if(Math.random()<.12)twSay(M.obj.find(o=>o.k=='guard'&&o.spr==2)||e,dzBag('twp',TWL.spar))}}}
const stTw=step;step=function(dt){stTw(dt);if(P&&M&&M.twb&&!DEMO&&mode=='play'&&S.tw==1){twTick(dt);gyHens(dt)}};
Object.assign(GYD,{
 tvil(e,a,b){shd(e.x,e.y,.36);sprite(e.lk,e.m?'walk':'idle',e.m?(T*8|0)%8:(T*2.2+e.x|0)%4,e.d,e.x,e.y)},
 tbrd(e,a,b,put,lit,lb){put(ob('gl_brd'));lit(a+6,b-40,86,'#ffc070');lb(76,e.s)},
 tbel(e,a,b,put,lit,lb){lb(34,e.s)},tgra(e,a,b,put,lit,lb){lb(34,e.s)},
 twel(e,a,b,put,lit,lb){lb(52,e.s)},
 tcnd(e,a,b,put,lit,lb){const n=e.n||0;for(let i=0;i<9;i++){const x=a-16+(i%5)*8+(i>4?4:0),y=b-6+(i>4?6:0),h=5+hash(i,17)*6|0;g.fillStyle='#1a120c';g.fillRect(x-1|0,y-h-1|0,5,h+2);g.fillStyle=i<n+3?'#d8c89c':'#6e6650';g.fillRect(x|0,y-h|0,3,h);if(i<n+3)flame(x+1,y-h,3.4,T+i*1.7,i)}if(n+3>0)lit(a,b-10,60+n*7,'#ffb050');lb(34,e.s)},
 tmil(e,a,b,put,lit,lb){const[p,q]=iso(e.mx,e.my),k=ob('tw_mill');const i=calm?0:(T*3.2|0)%8,s=gyFl('tsail'+i,()=>OBJ.tw_sail(i));g.drawImage(s,p+36-92|0,q-90-92|0);lit(a-6,b-26,80,'#ffb050');lb(30,e.s)}});
Object.assign(PRL,{tw_cot(a,b,lit){lit(a+16,b-20,84,'#ffb040');gyStm(a+2,b-92,4,'#8a8c94',50)},tw_chap(a,b,lit){lit(a+34,b-36,96,'#ff9a50');lit(a-40,b-24,70,'#ffb050')},tw_mill(a,b,lit){lit(a-34,b-60,60,'#ffb050')}});for(let k=0;k<4;k++)PRL['tw_st'+k]=(a,b,lit)=>lit(a-10,b-34,92,'#ffb858');
// вартові на плацу б'ються, лучник стріляє
const twGd=e=>{const c=.9+(e.spr==3?1.3:0),t=(T+(e.spr==2?.45:0))%(c*2);return t<.62?['atk',Math.min(7,t/.62*8|0)]:['idle',(T*2.4+e.x|0)%4]};
const TWK=()=>Object.keys(OBJ).filter(k=>k.startsWith('tw_')&&k!='tw_sail');
const enTw=enter;enter=function(){const x=enTw.apply(this,arguments);if(M&&M.twb&&!self.BOT){const L=TWK().filter(k=>!OB[k]),go=()=>{const k=L.pop();if(k){ob(k);idle(go)}};idle(go)}return x};
