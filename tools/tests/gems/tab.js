const fs=require('fs');const p=process.argv[2],srt=process.argv[3]||'n';const C=(process.argv[4]||'bar,ama,sor,nec,pal,dru,asa,spe').split(','),R=C.map(c=>JSON.parse(fs.readFileSync(`/tmp/${p}.${c}.json`)));
const m=a=>a.reduce((x,y)=>x+y,0)/a.length;console.log('base зграя,бос,рана',C.map((c,i)=>c+' '+R[i].base.ds.map(q=>q[0])+' r'+R[i].base.ds[0][1]).join(' | '));
const ks=Object.keys(R[0]).filter(k=>k!='base'&&k!='err');
const val={};const rows=ks.map(k=>{const o=[k.padEnd(7)];for(const s of['ds','d2','d3']){const a=m(R.map(r=>r[k][s][0][0]-r.base[s][0][0])),b=m(R.map(r=>r[k][s][1][0]-r.base[s][1][0])),h=m(R.map(r=>(r.base[s][0][1]-r[k][s][0][1])/r.base.ds[0][1]));(val[k]=val[k]||{})[s]=[a,b,h];o.push(a.toFixed(1).padStart(6),b.toFixed(1).padStart(5),h.toFixed(2).padStart(6),'|')}return o});
if(process.argv[5]){fs.writeFileSync(process.argv[5],JSON.stringify(val))}
if(srt=='v')rows.sort((a,b)=>b[1]-a[1]);console.log('самоцвіт | F зграя бос захист | постійне | сам');for(const o of rows)console.log(o.join(' '));
