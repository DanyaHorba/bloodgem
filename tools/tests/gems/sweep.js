// node sweep.js cls : кожен самоцвіт у кожному гнізді, гра йде й малюється, помилок бути не повинно
const{load}=require('./h.js');const C=process.argv[2],g=load(__dirname+'/../../../src');const r=c=>g.run(c);const E=new Set(g.errs);
r(`AK.cur='Т';save=()=>{}`);const K=r('DSK.join()').split(',');let n=0;
for(const k of K)for(const s of['ds','d2','d3']){n++;try{r(`S={v:2,p:newHero('${C}'),a:{n:0,seed:77,sh:[1,1,1],dead:[],ch:[],sr:[],br:[],wp:[],cp:0,fog:'0'.repeat(FG*FG),bd:1},tw:2};{const p=S.p;p.lv=14;p.kills=900;p.pr=p.kd=p.rg=1;p.inf=1;p.eq.ds=p.eq.d2=p.eq.d3=null;p.eq['${s}']=mkDs('${k}',2)}enter();show('play');banner=null;KQ=[];es=[];P.de=100;
for(let i=0;i<8;i++){const a=i*TAU/8,m=mkMob({k:['wolf','skel','zomb'][i%3],el:0,x:P.x+Math.cos(a)*2,y:P.y+Math.sin(a)*2,lv:12,pk:-9,id:null});if(i<5)m.hp=m.mx=300;m.st='chase';es.push(m)}corp.push({k:'zomb',x:P.x+1,y:P.y+1,dir:1,age:9});
for(let i=0;i<100;i++){__sim+=.033;P.hp=Math.max(P.hp,sf.life*.3);const e=near_(P.x,P.y,12)||{x:P.x+2,y:P.y};if(P.cd<=0)cast('atk',e.x,e.y);if(i==5&&'${s}'=='ds')castDs(e.x,e.y);if(i==5&&'${s}'=='d3')dsTrg('',e.x,e.y,1);if(i==40)dodge();if(i==60)hurt(5,e);step(.033);if(i%6==0)draw()}
if(!isFinite(P.x+P.hp+sf.life+sf.dmg||0))throw Error('NaN '+P.x+' '+P.hp+' '+sf.life)`)}catch(e){E.add(k+' '+s+' '+e.stack.slice(0,250))}}
console.log(C,n,'помилок',E.size,[...E].slice(0,5).join('\n'));process.exit()
