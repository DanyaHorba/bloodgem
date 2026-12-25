const B={w:512,h:288,pad:200,cy:50,lv:34,nogear:1};
// mobs: оточити героя ворогами своєї локації, а потім бити вміннями
const ring=(R,N)=>`{const L=genArea(S.a.n,77).mobs.filter(m=>!m.b&&!(m.k in BS&&/king|god/.test(m.k)));const near=L.map(m=>[Math.hypot(m.x-P.x,m.y-P.y),m]).sort((a,b)=>a[0]-b[0]).slice(0,60).map(q=>q[1]);let c=0;for(let i=0;i<${N};i++){const t=near[i%near.length],a=i*TAU/${N}+.3,d=${R}+i%3*1.1,x=P.x+Math.cos(a)*d,y=P.y+Math.sin(a)*d;if(sol(x,y))continue;const m=mkMob({k:t.k,el:0,x,y,lv:30,pk:-9,id:null});m.hp=m.mx=1e7;m.st='chase';es.push(m);c++}self.C_=c}`;
const go=(ids,n=9)=>ids.map((k,i)=>[`P.cd=0;P.dcd=0;P.mp=999;P.de=100;{const e=es.slice().sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y))[${i}%3];if(e){if(SKL['${k}'])S.p.sk['${k}']=12;cast('${k}',e.x,e.y)}}`,n]);
module.exports=[
 {...B,f:'s1',n:0,x:40,y:90,c:'sor',pre:ring(3.5,8),act:[['',3],...go(['sor22','sor14','sor22'],6)]},
 {...B,f:'s2',n:2,x:100,y:7,c:'pal',pre:ring(3.1,8),act:[['',3],...go(['pal03','pal04','pal03'],6)]},
 {...B,f:'s3',n:4,x:83,y:111,c:'ama',pre:ring(3.9,8),act:[['',3],...go(['ama02','ama01','ama04'],6)]},
 {...B,f:'s4',n:7,x:61,y:36,c:'nec',pre:ring(3.6999999999999997,8),act:[['',3],...go(['nec04','nec02','nec03'],6)]},
 {...B,f:'s5',n:9,x:140,y:98,c:'dru',pre:ring(3.5,8),act:[['',3],...go(['dru12','dru11','dru22'],6)]},
 {...B,f:'s6',n:13,x:98,y:60,c:'asa',pre:ring(3.3,8),act:[['',3],...go(['asa11','asa01','asa04'],6)]}];
