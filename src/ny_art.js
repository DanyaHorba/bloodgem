// Новорічні малюнки табору друзів: велика ялинка, малі ялинки, сніговик, подарунки, шапки снігу. Логіка в ny.js.
// Осі ті самі, що в glade_art.js: перша ліворуч униз по екрану, друга праворуч униз, третя вгору.
const NYL={}; // де на ялинках горять вогники: зсув на екрані від підніжжя й номер кольору
{const{E,c_,fit}=GLK,G=['#1c3624','#264530','#31563a','#213e2a','#3d6440'],SN=['#dfe8f2','#f2f6fb','#c6d4e6'],BC=['#c22a2e','#d8a02c','#2f62b4','#c22a2e','#d9dde4'];
const pt=(a,q,z)=>[Math.cos(a)*q,Math.sin(a)*q,z];
const fir=(sd,H,n,R,k,o)=>{const r=rng(sd),P=[E([0,0,0],[0,0,H*.9],.11*R,.03,'#46321f')];
 for(let i=0;i<n;i++){const u=i/n,z=H*(.13+u*.80),l=R*Math.pow(1-u,.86)*(i&1?.93:1),m=Math.round(8+l*8);for(let q=0;q<m;q++){const a=q/m*TAU+i*.53+(r()-.5)*.22,w=l*(.9+r()*.18),y=z-H*.075-r()*.05,c=c_(G,i*3+q*2+(r()*2|0));
  P.push(E([0,0,z+H*.05],pt(a,w*.62,z-H*.015),.05,.085,c),E(pt(a,w*.55,z-H*.01),pt(a,w,y),.085,.045,c));for(const s of[-1,1])P.push(E(pt(a,w*.5,z-H*.012),pt(a+s*.24,w*.93,y-.03),.06,.03,c_(G,q+i+1)));
  if(r()<o.s)P.push(E(pt(a,w*.62,z+.055),pt(a,w*.92,y+.085),.055,.035,c_(SN,q+i),.05))}}
 // кулі лише там, де їх видно
 if(o.b)for(let i=0;i<o.b;i++){const u=(i+.4)/o.b,a=i*2.39996,q=R*Math.pow(1-u*.9,.86)*.98,z=H*(.09+u*.74);if(Math.cos(a)+Math.sin(a)<-.35)continue;P.push(E(pt(a,q,z),pt(a,q,z-.01),.085,.085,c_(BC,i),.5),E(pt(a,q,z+.09),pt(a,q,z+.12),.025,.025,'#c9a040',1))}
 for(let i=0;i<9;i++){const a=i*.7;P.push(E(pt(a,.2*R,.02),pt(a,.42*R+r()*.12,.0),.13,.09,c_(SN,i),.05))}
 if(o.st){const z=H*.93;P.push(E([0,0,H*.88],[0,0,z],.035,.03,'#c9a040',1));for(let i=0;i<5;i++){const a=i/5*TAU+PI/2,y=Math.cos(a)*.2,x=Math.sin(a)*.2;P.push(E([.02,0,z+.12],[-y*.7071+.02,y*.7071,z+.12+x],.07,.018,'#ffdf70',0,1))}}
 return fit(P,k)},
 lamps=(H,R,k,o)=>{const L=o.st?[[0,-(H*.93+.12)*.87*k,-1]]:[];for(let i=0;i<o.l;i++){const u=(i+.5)/o.l,a=u*TAU*o.t+.7,q=R*Math.pow(1-u*.92,.86)*1.02,z=H*(.10+u*.78);if(Math.cos(a)+Math.sin(a)<-.1)continue;const p=pt(a,q,z);L.push([(p[1]-p[0])*.7071*k,((p[0]+p[1])*.3536-p[2]*.87)*k,i])}return L};
const T=(n,sd,H,m,R,k,o)=>{OBJ[n]=()=>fir(sd,H,m,R,k,o);NYL[n]=lamps(H,R,k,o)};
T('ny_tree',11,4.3,13,1.32,38,{s:.30,b:46,l:64,t:7,st:1});T('ny_fir0',23,2.3,8,.78,34,{s:.42,b:13,l:16,t:4});T('ny_fir1',37,2.9,9,.86,34,{s:.5,b:0,l:20,t:4});
OBJ.ny_man=()=>{const P=[],B='#e9eff7',b=(z,r)=>P.push(E([0,0,z],[0,0,z+.01],r,r,B,.05)),e=(q,z,r)=>{const w=PI/4+q;return[Math.cos(w)*r,Math.sin(w)*r,z]};b(.34,.42);b(.86,.31);b(1.36,.25);for(let i=0;i<8;i++)P.push(E([Math.cos(i)*.3,Math.sin(i)*.3,.03],[Math.cos(i)*.5,Math.sin(i)*.5,0],.12,.08,c_(SN,i),.05));
 for(const s of[-.42,.42])P.push(E(e(s,1.46,.23),e(s,1.46,.24),.034,.034,'#17130f'));P.push(E(e(-.1,1.38,.24),e(-.62,1.36,.56),.05,.012,'#d8702a'));for(const z of[.74,.88,1.0])P.push(E(e(0,z,.31),e(0,z,.32),.034,.034,'#17130f'));for(let i=-2;i<3;i++)P.push(E(e(i*.22,1.265+i*i*.014,.235),e(i*.22,1.265+i*i*.014,.24),.018,.018,'#17130f'));
 for(let i=0;i<14;i++){const a=i/14*TAU;P.push(E([Math.cos(a)*.22,Math.sin(a)*.22,1.14],[Math.cos(a+.45)*.22,Math.sin(a+.45)*.22,1.14],.055,.055,i&1?'#9a2028':'#c8b48a'))}P.push(E(e(.5,1.12,.27),e(.62,.8,.36),.055,.05,'#9a2028'),E(e(.62,.78,.36),e(.62,.72,.37),.052,.05,'#c8b48a'));
 for(const s of[-1,1])P.push(E([-s*.2,s*.2,.95],[-s*.56,s*.5,1.22],.03,.02,'#4a3422'),E([-s*.5,s*.45,1.16],[-s*.56,s*.62,1.14],.018,.01,'#4a3422'));
 P.push(E([0,0,1.68],[-.05,.05,1.92],.19,.15,'#5a6068',.8),E([-.05,.05,1.94],[-.05,.05,1.95],.13,.13,'#7a828c',.8),E([0,0,1.64],[0,0,1.65],.2,.2,'#8a929c',.9));return fit(P,34)};
// коробка зі стрічкою: a, b, h половини сторін і висота
const box=(P,x,y,a,b,h,c,d,rb,z0=0)=>{const n=Math.ceil(b*2/.07),m=Math.ceil(h/.07),q=.05;for(let i=0;i<=n;i++){const v=y-b+i*2*b/n;P.push(E([x-a,v,z0+h],[x+a,v,z0+h],q,q,Math.abs(v-y)<.05?rb:c))}for(let j=0;j<m;j++){const z=z0+.05+j*(h-.07)/(m-1||1);P.push(E([x+a,y-b,z],[x+a,y+b,z],q,q,d),E([x-a,y+b,z],[x+a,y+b,z],q,q,c))}
 P.push(E([x,y-b,z0+h+.02],[x,y+b,z0+h+.02],.045,.045,rb),E([x-a,y,z0+h+.02],[x+a,y,z0+h+.02],.045,.045,rb),E([x+a+.02,y,z0+.05],[x+a+.02,y,z0+h],.045,.045,rb),E([x,y+b+.02,z0+.05],[x,y+b+.02,z0+h],.045,.045,rb));
 for(const s of[-1,1])P.push(E([x,y,z0+h+.07],[x-s*.13,y+s*.13,z0+h+.17],.035,.06,rb),E([x,y,z0+h+.06],[x+.12+s*.06,y+.12-s*.06,z0+h+.05],.03,.02,rb));P.push(E([x,y,z0+h+.1],[x,y,z0+h+.1],.05,.05,'#fff0c0',.5))};
OBJ.ny_gift=()=>{const P=[];box(P,0,0,.32,.32,.42,'#a8242c','#7c1820','#e0b040');return fit(P,38)};
OBJ.ny_gifts=()=>{const P=[];box(P,-.34,-.30,.24,.2,.32,'#2c5a9c','#1e4278','#d8dce4');box(P,.30,-.34,.18,.18,.24,'#3a7a3c','#28582c','#c22a2e');box(P,-.22,.34,.16,.2,.22,'#c8b48a','#a08c60','#a8242c');box(P,-.34,-.30,.15,.14,.2,'#7a3a8a','#582a66','#e0b040',.42);return fit(P,36)};
OBJ.ny_open=()=>{const P=[];for(let j=0;j<8;j++){const z=.05+j*.045;for(const s of[-1,1])P.push(E([s*.32,-.32,z],[s*.32,.32,z],.045,.045,s>0?'#7c1820':'#8e1e26'),E([-.32,s*.32,z],[.32,s*.32,z],.045,.045,s>0?'#a8242c':'#7c1820'))}P.push(E([-.16,-.16,.1],[.16,.16,.1],.12,.12,'#2a0a0c'),E([.16,-.16,.1],[-.16,.16,.1],.12,.12,'#2a0a0c'));for(let i=0;i<5;i++)P.push(E([.62,-.24+i*.12,.05],[1.05,-.2+i*.12,.09],.05,.05,'#a8242c'));P.push(E([.62,.0,.12],[1.05,.04,.16],.04,.04,'#e0b040'));return fit(P,38)}}
// шапка снігу: білі верхні краї готового малюнка. Кожен малюнок рахується раз
const rnNy=(x,y)=>{const X=x|0,Y=y|0,u=x-X,v=y-Y;return mix(mix(hash(X,Y),hash(X+1,Y),u),mix(hash(X,Y+1),hash(X+1,Y+1),u),v)},NYW=new WeakMap(),nyCap=(im,d=3,rf)=>{if(NYW.has(im))return NYW.get(im);const W=im.width,H=im.height;if(W<6||H<6)return im;const c=cnr(W,H),x=c.getContext('2d');x.drawImage(im,0,0);const I=x.getImageData(0,0,W,H),p=I.data,A=new Uint8Array(W*H);for(let i=0;i<W*H;i++)A[i]=p[i*4+3]>120?1:0;

 // дах: rf каже, які точки до нього належать; сніг лежить нерівно, місцями видно дошки
 if(rf)for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++){const j=(Y*W+X)*4;if(!p[j+3]||!rf(p[j],p[j+1],p[j+2],Y/H+(hash(X>>2,3)-.5)*.07,X/W))continue;const v=rnNy(X/9,Y/5)*.8+hash(X>>1,Y)*.22;if(v<.36)continue;const l=(p[j]+p[j+1]+p[j+2])/3,q=clamp(.62+l/190,.6,1.02),t=clamp((v-.36)*9,.45,.93);p[j]=mix(p[j],222*q,t);p[j+1]=mix(p[j+1],230*q,t);p[j+2]=mix(p[j+2],244*q,t)}
 for(let X=0;X<W;X++)for(let Y=1;Y<H;Y++){const i=Y*W+X;if(!A[i]||A[i-W])continue;/* вузькі стовпчики й нижня частина лишаються без снігу */let n=0;while(Y+n<H&&n<9&&A[i+n*W])n++;const up=1-Y/(im.oy||H),D=Math.min(n-2,Math.round(d*(.35+hash(X>>1,W)*.9)*clamp(up*2.2+.25,0,1)));for(let k=0;k<D;k++){const j=(i+k*W)*4,t=k<D-1||D<2?1:.55,l=.80+hash(X,Y+k)*.16-k*.05+(X&&A[i-1]&&!A[i-1-W]?0:.05);p[j]=mix(p[j],216*l+20,t);p[j+1]=mix(p[j+1],226*l+20,t);p[j+2]=mix(p[j+2],242*l+18,t)}}
 x.putImageData(I,0,0);c.oy=im.oy;c.top=im.top;NYW.set(im,c);NYW.set(c,c);return c};
// які точки малюнка належать дахові
const NYR={gl_hut:(r,g,b,y)=>y<.74&&r>g*1.42&&r>b*1.42&&r>36&&r-g>18,gl_ban:(r,g,b,y,x)=>y<.72&&!(x>.68&&y>.5&&x-y>.06)&&g>b*1.25&&g>=r*.98,gl_tav:(r,g,b,y)=>y<.5&&r>70&&(r>g*1.6||b>r*.6),gl_tow:(r,g,b,y)=>y<.31&&r<200&&r<g*1.5,tent0:(r,g,b,y)=>y<.6&&r+g+b>300,tent1:(r,g,b,y)=>y<.6&&r+g+b>300,tent2:(r,g,b,y)=>y<.6&&r+g+b>300},nyLf=(r,g,b,y)=>y<.8&&r+g+b>150;
