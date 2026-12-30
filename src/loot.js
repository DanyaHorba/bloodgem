// Руни, рунні слова, набори, талісмани, куб. Руни живуть у таблиці GEM поруч із самоцвітами.
const GK=Object.keys(GEM);
const RUN=[['Az','A',{crit:3}],['Buk','B',{arm:8}],['Ved','V',{mana:10,mreg:.6}],['Gla','G',{as:6}],['Dob','D',{life:14}],['Jiv','J',{ls:.8}],['Zem','Z',{arm:10,thorn:30}],['Kah','K',{dod:3,spd:3}],['Lud','L',{dmg:12}],['Mys','M',{burn:14}],['Rek','R',{chain:12}],['Tor','T',{sk:1}]];
RUN.forEach((r,i)=>GEM['r'+i]={n:'Руна '+r[0],c:'#d8955a',t:'вставляється в гніздо зброї чи обладунку',s:()=>r[2],ru:i,ch:r[1]});
const isR=i=>i&&i.gem&&GEM[i.k].ru!=null;
const RWS=[['wp',[0,4],'Світанок',{dmg:25,life:20,crit:5}],['wp',[3,8],'Вовчий крик',{as:20,dmg:20,spd:6}],['wp',[5,8,5],'Жага',{ls:3,dmg:40,rage:40}],['wp',[2,9,11],'Відьмин суд',{sk:2,burn:40,mana:30,cdr:20}],['wp',[10,3,10],'Гнів грому',{chain:40,as:20,dmg:25}],
 ['ar',[1,6],'Кам’яна воля',{arm:35,life:25,thorn:80}],['ar',[4,5],'Весна',{life:35,reg:4}],['ar',[7,0,8],'Тінь короля',{dod:10,spd:10,dmg:20,crit:6}],['ar',[2,11,4],'Мантія зір',{sk:1,mana:40,mreg:3,aoe:20}],
 ['of',[6,1],'Останній рубіж',{arm:40,life:20,reg:2}],['of',[2,9],'Прадавня мова',{sk:1,min:30,cdr:15}],['of',[0,3],'Спритна рука',{as:12,crit:8,cm:30}]];
const SETS_=[{n:'Остання варта',p:{ar:['Нагрудник варти',{arm:18,life:22}],of:['Заслін варти',{arm:10,life:12,dmg:6}],be:['Пояс варти',{life:20,reg:1}]},b:[{life:30,arm:20},{dmg:25,reg:3,last:1}]},
 {n:'Нічний ліс',p:{bo:['Кроки ночі',{spd:9,dod:3}],gl:['Пальці ночі',{as:9,crit:3}],am:['Око сови',{crit:4,cm:20}]},b:[{spd:8,as:10},{crit:10,proj:1,ls:1.5}]},
 {n:'Спадок Ратмора',p:{wp:['Воля Ратмора',{dmg:18,crit:3}],ri:['Обручка Ратмора',{mana:16,dmg:8}],am:['Клятва Ратмора',{life:16,sk:1}]},b:[{dmg:20,mana:25},{sk:2,aoe:20,cdr:15}]}];
const ist=i=>{if(!i.so&&i.rw==null)return i.s;const o={...i.s},add=s=>{for(const k in s)o[k]=+((o[k]||0)+s[k]).toFixed(1)};for(const g of i.so||[])if(g)add(GEM[g.k].s(g.t));if(i.rw!=null)add(RWS[i.rw][3]);return o};
const nm=i=>i.un?'Невпізнане: '+(i.sl=='ch'?'талісман':SLOT[i.sl].toLowerCase()):i.n,rcl=i=>i.set>2?'#62d06c':i.rw!=null?'#d8b45a':RAR[i.r][1];
// річ зі здобичі: гнізда, набори, «невпізнане»
function mk2(il,r,cls,shop){const i=mkItem(il,r,null,cls),R=Math.random;if(r==3&&R()<.42){const c=[];SETS_.forEach((s,n)=>{for(const k in s.p)c.push([n,k])});const[n,k]=pick(c),b=mkItem(il,0,k,cls),d=SETS_[n].p[k];b.r=4;b.set=n;b.n=d[0];for(const z in d[1])b.s[z]=+((b.s[z]||0)+(z=='sk'?1:d[1][z]*(.7+il*.05))).toFixed(1);b.un=shop?0:1;return b}
 if(!shop&&r>1)i.un=1;return i}
function mkCharm(il,z){const h=z||pick([1,1,1,2,2,3]),i={sl:'ch',r:1,il,w:1,h,b:h-1,c:'x',s:{},id:Math.random().toString(36).slice(2,9),n:['Малий талісман','Довгий талісман','Великий талісман'][h-1]},pool=AFF.filter(a=>a[0]!='sk');for(let n=0;n<(h>1?2:1);n++){const a=pick(pool),v=a[1]*(1+il*.07)*[.5,.6,.9][h-1]*(.8+Math.random()*.4);i.s[a[0]]=+((i.s[a[0]]||0)+(a[1]<2?Math.max(.1,v):Math.max(1,Math.round(v)))).toFixed(1);if(!n)i.n+=' '+a[2]}if(h==3&&Math.random()<.18){i.s={sk:1};i.n='Великий талісман наставника'}return i}
const mkRune=lv=>({k:'r'+Math.min(11,Math.floor(Math.pow(Math.random(),1.7)*Math.min(12,3+lv*.42))),t:1});
function setSock(it,g){const n=it.so.indexOf(null);if(n<0)return false;it.so[n]={k:g.k,t:g.t};if(it.r==0&&it.so.every(Boolean)){const k=it.so.map(x=>GEM[x.k].ru),w=RWS.findIndex(w=>w[0]==it.sl&&w[1].length==k.length&&w[1].every((v,z)=>v===k[z]));if(w>=0){it.rw=w;it.n=RWS[w][2];return 2}}return 1}
// рецепти куба: [опис, перевірка, результат]
const all=(l,f)=>l.every(f),gm=i=>i.gem&&!isR(i),CUBE=[['Два однакові самоцвіти Відчаю: один вищого ступеня',l=>l.length==2&&l.every(i=>i.sl=='ds')&&l[0].ds==l[1].ds&&l[0].t==l[1].t&&l[0].t<5,l=>mkDs(l[0].ds,l[0].t+1)],
 ['2 однакові руни = наступна руна',l=>l.length==2&&all(l,isR)&&l[0].k==l[1].k&&GEM[l[0].k].ru<11,l=>gemItem({k:'r'+(GEM[l[0].k].ru+1),t:1})],
 ['3 самоцвіти = випадковий, на ступінь вищий',l=>l.length==3&&all(l,gm),l=>gemItem({k:pick(GK),t:Math.min(5,Math.min(...l.map(i=>i.t))+1)})],
 ['3 персні = амулет найнижчого з їхніх рівнів',l=>l.length==3&&all(l,i=>i.sl=='ri'),l=>mkItem(top_(l),low_(l),'am',S.p.cls)],
 ['3 амулети = перстень найнижчого з їхніх рівнів',l=>l.length==3&&all(l,i=>i.sl=='am'),l=>mkItem(top_(l),low_(l),'ri',S.p.cls)],
 ['3 талісмани = новий, більший',l=>l.length==3&&all(l,i=>i.sl=='ch'&&!i.st),l=>mkCharm(top_(l),Math.min(3,Math.max(...l.map(i=>i.h))+1))],
 ['3 незвичайні речі = нова незвичайна, зрідка рідкісна',l=>l.length==3&&all(l,i=>i.r==1&&i.sl!='ch'),l=>mkItem(top_(l),rqR('cube'),null,S.p.cls)],
 ['звичайна зброя чи обладунок + самоцвіт = гнізда',l=>l.length==2&&l.some(gm)&&l.some(i=>i.r==0&&!i.so&&['wp','of','ar'].includes(i.sl)),l=>{const i=l.find(x=>!x.gem);i.so=Array(i.sl=='of'?2:2+(Math.random()<.5)).fill(null);return i}],
 ['рідкісна річ + 2 руни = та сама річ з іншими чарами',l=>l.length==3&&l.filter(isR).length==2&&l.some(i=>i.r==2&&i.sl!='ch'),l=>{const i=l.find(x=>x.r==2);return mkItem(Math.max(i.il,Math.round(elv())-1),2,i.sl,S.p.cls)}],
 ['річ із камінням + руна Аз = порожні гнізда',l=>l.length==2&&l.some(i=>i.k=='r0')&&l.some(i=>i.so&&i.so.some(Boolean)),l=>{const i=l.find(x=>x.so);i.so=i.so.map(()=>null);if(i.rw!=null){i.rw=null;i.n=(i.sl=='ar'?BASE.ar:BASE[i.sl][i.c])[i.b]}return i}]];
const low_=l=>Math.min(3,...l.map(i=>i.r)),top_=l=>Math.max(...l.map(i=>i.il||1));
// руна: камінь з вирізаною літерою
const runeArt=ch=>{const w=22,c=cnv(w,w),x=c.getContext('2d'),im=new ImageData(w,w);for(let y=0;y<w;y++)for(let X=0;X<w;X++){const a=(X-10.5)/10,b=(y-10.5)/9.6,r=Math.pow(Math.abs(a),3)+Math.pow(Math.abs(b),3)+(hash(X>>2,y>>2)-.5)*.16;if(r>1)continue;const e=r>.72?(a+b>0?.5:1.25):1,n=(.72+hash(X,y)*.2+vn(X*.3,y*.3,40,8)*.35-(a+b)*.12)*e;im.data.set([150,128,98].map(v=>Q(v*n,X,y)).concat(255),(y*w+X)*4)}x.putImageData(im,0,0);const t=cnv(w,w),z=t.getContext('2d');z.font='bold 15px Georgia,serif';z.textAlign='center';z.textBaseline='middle';z.fillStyle='#fff';z.fillText(ch,11,12);const d=z.getImageData(0,0,w,w).data;for(let y=0;y<w;y++)for(let X=0;X<w;X++)if(d[(y*w+X)*4+3]>110){x.fillStyle='#e8c890';x.fillRect(X+1,y+1,1,1)}for(let y=0;y<w;y++)for(let X=0;X<w;X++)if(d[(y*w+X)*4+3]>110){x.fillStyle='#7a1a10';x.fillRect(X,y,1,1)}return c};
const gCan=k=>IC['cv'+k]||(IC['cv'+k]=GEM[k].ru!=null?runeArt(GEM[k].ch):gemArt(GEM[k].c));
IT_.ch=(b,t)=>paint(1,b+1,(S,L,R,J,x)=>{const H=(b+1)*28,k=['#d8d0b8','#8a5a30','#6a7480'][b];L('M14 1Q8 4 14 8','#c9a060',1.6);if(b==0){S('M14 7Q23 9 22 17 20 26 14 27 8 26 6 17 5 9 14 7z',k,{t:TX.etch});J(14,17,4,'#3a6ad8')}else if(b==1){S('M10 8L18 8 20 40 14 53 8 40z',k,{t:TX.wood,b:[7,8,21,53]});for(const y of[15,24,33])L(`M10 ${y}L18 ${y}M14 ${y-3}V${y+4}`,'#e0a030',1.3)}else{S('M14 7Q24 12 21 26L23 60 14 80 5 60 7 26Q4 12 14 7z',k,{m:1,t:TX.etch,b:[4,7,24,80]});S('M10 26h8l1 30-5 10-5-10z','#2a3f7a',{b:[9,26,19,66]});J(14,17,4,'#b03adf');J(14,46,3,'#3a6ad8')}R(14,8,1.6,GOLD)});
const icKey=i=>i.gem?'g'+i.k:(i.sl=='wp'||i.sl=='of'?KIT[i.c][i.sl]:i.sl)+i.b+i.r;
function icon(i){if(i.sl=='ds')return dsIcon(i.ds);const id=icKey(i);if(IC[id])return IC[id];if(i.gem)return IC[id]=gCan(i.k).toDataURL();return IC[id]=IT_[i.sl=='wp'||i.sl=='of'?KIT[i.c][i.sl]:i.sl](i.b,i.r).toDataURL()}
// велика картинка для підказки: той самий малюнок із подвоєною деталізацією
function bigIc(i){if(i.sl=='ds')return dsIcon(i.ds,1);const id='B'+icKey(i);if(IC[id])return IC[id];if(i.gem)return icon(i);IK=1.35;const c=IT_[i.sl=='wp'||i.sl=='of'?KIT[i.c][i.sl]:i.sl](i.b,i.r);IK=1;return IC[id]=c.toDataURL()}
const MERC={arc:{n:'Слідопитка',k:'mea',rg:1,m:1,h:1.3},war:{n:'Щитоносець',k:'mek',m:1.1,h:2.6}},DFN=['Звичайна складність','Кошмар','Пекло'],lvA=n=>AREA[n].lv+(S&&S.df||0)*14;
