const hide="{const fr=frame,cl=S.p.cls,nul=document.createElement('canvas');nul.width=nul.height=2;nul.oy=1;nul.top=1;frame=function(k,...a){return k==cl?nul:fr(k,...a)}}";
const A=(x,y)=>`P.x=${x};P.y=${y};for(let i=0;i<14;i++){T+=.033;try{step(.033)}catch(e){}}es=[];fx=[];P.x=${x};P.y=${y};`;
const P_={w:440,h:560,pad:120,cy:0,nogear:1};
module.exports=[
 {fl:1,f:'fire',w:1080,h:620,pad:300,cy:0,n:0,x:88.6,y:15.8,c:'pal',dir:3,nogear:1,post:'TH[0].amb=TH[0].amb.map(v=>v*1.7);amV=null;draw();draw()'},
 {fl:1,f:'camp',w:760,h:380,pad:200,cy:40,n:0,x:86.5,y:18.6,c:'pal',nogear:1,post:hide+';TH[0].amb=TH[0].amb.map(v=>v*1.8);amV=null;draw()'},
 {...P_,fl:1,f:'p1',n:2,x:138,y:115,post:'TH[2].amb=TH[2].amb.map(v=>v*1.7);amV=null;'+hide+A(138,115)},{...P_,fl:1,f:'p2',n:3,x:140,y:125,post:hide+A(156,119)},{...P_,fl:1,f:'p3',n:7,x:61,y:36,post:hide+A(63,32)},{...P_,fl:1,f:'p4',n:9,x:173,y:22,post:hide+A(171,20)},{...P_,fl:1,f:'p5',n:13,x:168,y:57,post:hide+A(167,54)},
 {fl:1,f:'gate',w:1000,h:420,pad:240,cy:80,n:13,x:98,y:60,c:'spe',nogear:1}];
