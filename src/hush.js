// Здібність на F беззвучна: Даня просив прибрати ці звуки. fHs (despair.js) стоїть, поки працює сила самоцвіту:
// сам удар, відкладені частини (later), дії, що тривають (dqAdd), її снаряди (b.hs) і помічники (a.hs). Смерть ворога звучить як завжди.
for(const k of Object.keys(SN))if(k!='die'){const g=SN[k];SN[k]=(...a)=>{if(!fHs)return g(...a)}}
const kdH=kdSnd;kdSnd=function(...a){if(!fHs)return kdH(...a)};
const dieH=die;die=function(e){const q=fHs;fHs=0;try{return dieH(e)}finally{fHs=q}};
