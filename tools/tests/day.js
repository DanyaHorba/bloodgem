// Сцени для branch.html?b=dayN&s=назва. Виконуються всередині гри, збереження не чіпають.
const DAY={
 // порожня галявина з ворогами довкола: s=fall&k=cult,xbow,knig&n=0 (n локація), кожні 4 с падають і стають нові; &g=0..2 графіка
 fall(q){save=()=>{};AK.cur='Т';const n=+(q.get('n')||0);S={v:2,p:newHero('pal'),a:null};Object.assign(S.p,{pr:1,kd:1,rg:1,wk:1,chr:1,lv:60});(n>5?a3New:newArea)(n);S.tw=0;enter();show('play');xp=()=>0;loot=()=>0;M.obj=M.obj.filter(o=>!o.n&&o.k!='stash');if(q.get('g'))gfSet(+q.get('g'));
  const K=q.get('k').split(',');P.inv=1e9;let on=0;const go=()=>{banner=null;if(on){for(const e of es){e.hp=0;die(e)}es=[];on=0;setTimeout(go,+(q.get('w2')||2600));return}on=1;corp=[];es=[];M.mobs=[];K.forEach((k,i)=>{for(let j=0;j<3;j++){const a=(i*3+j)/(K.length*3)*TAU,r=3.2+j%2*1.6,e=mkMob({id:null,pk:90+i,k,x:P.x+Math.cos(a)*r,y:P.y+Math.sin(a)*r,lv:5});e.dir=dirOf(P.x-e.x,P.y-e.y);if(j==2)e.dir=(e.dir+4)%8;e.sleep=0;e.sn=99;e.sum=1;es.push(e)}});setTimeout(go,1200)};setTimeout(go,2500)},
 // арена боса: s=boss&n=0 (локація), &ph=1 одразу ця фаза, &mv=hunt,roots лише ці ходи по колу, &intro=1 з появою й розмовою, &god=0 герой смертний, &c=клас, &g=0..2
 boss(q){save=()=>{};AK.cur='Т';const n=+(q.get('n')||0);S={v:2,p:newHero(q.get('c')||'pal'),a:null};Object.assign(S.p,{pr:1,kd:1,rg:1,wk:1,chr:1,lv:60,god:q.get('god')=='0'?0:1});(n>5?a3New:newArea)(n);S.a.sh=[1,1,1];if(!q.get('intro'))S.a.tk=S.a.be=1;S.tw=2;if(q.get('g'))gfSet(+q.get('g'));enter();show('play');
  const e=es.find(e=>e.d.boss),ph=+(q.get('ph')||0);self.BO=e;if(q.get('intro'))return;P.x=M.ar.x+2;P.y=M.ar.y+6;wake(e);e.cd=1;if(ph){e.ph=ph-1;e.hp=e.mx*DU[e.k].ph[ph-1]*.99}if(q.get('mv'))DU[e.k].q=[q.get('mv').split(',')]},
 // герой посеред бою: «Що нового» не має вискочити, поки ворог поруч; вороги зникають через 8 с
 busy(q){save=()=>{};AK.cur='Т';S={v:2,p:newHero('bar'),a:null};Object.assign(S.p,{pr:1,kd:1,rg:1,wk:1,chr:1,lv:20});newArea(0);S.tw=0;enter();show('play');banner=null;P.inv=1e9;const e=mkMob({id:null,pk:9,k:'knig',x:P.x+3,y:P.y,lv:5});e.hp=e.mx=1e9;e.st='chase';es=[e];setTimeout(()=>{es=[]},8000)}
};
