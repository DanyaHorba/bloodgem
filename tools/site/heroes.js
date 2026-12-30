const G=require('./gx.js'),NC=require('@napi-rs/canvas'),fs=require('fs');(async()=>{const g=G.load(1920,1080);await g.boss();const r=c=>g.run(c);
r("AK.cur='Т';S={v:2,p:newHero('bar'),a:null};newArea(0);stats();enter();show('play')");console.log(r("JSON.stringify(FR)"));
const D=+process.argv[2]||2,K=['bar','pal','ama','sor','nec','dru','asa','spe','alc','mnk'],o=NC.createCanvas(110*12,110*K.length),x=o.getContext('2d');K.forEach((k,j)=>{for(let i=0;i<12;i++){const f=r(`frame('${k}','${i<4?'idle':'atk'}',${i<4?i:i-4},${D})`);const b=G.back(f);x.drawImage(b,i*110+55-(b.width/2|0),j*110+92-f.oy)}});
fs.writeFileSync('/tmp/s/heroes'+D+'.png',o.toBuffer('image/png'));process.exit()})();
