// Краєвиди меню -> boss/mn.js. Запуск із теки, де є node_modules (npm i @sparticuz/chromium puppeteer-core):
//   node <репозиторій>/tools/art/menu/bake.mjs /тека/для/png   далі   python3 tools/art/menu/pack.py /тека/для/png
import fs from'fs';import path from'path';import{createRequire}from'module';import{pathToFileURL}from'url';
const rq=createRequire(process.cwd()+'/'),im=n=>import(pathToFileURL(rq.resolve(n)));const c=(await im('@sparticuz/chromium')).default,pp=(await im('puppeteer-core')).default,out=process.argv[2];fs.mkdirSync(out,{recursive:true});
const b=await pp.launch({args:['--no-sandbox'],executablePath:await c.executablePath(),headless:'shell'}),p=await b.newPage();p.on('pageerror',e=>console.log(e.message));
await p.evaluate(fs.readFileSync(path.join(import.meta.dirname,'scene.js'),'utf8'));
const r=await p.evaluate(()=>{const F=SCN.field(),A=SCN.after(),u=c=>c.toDataURL('image/png').split(',')[1],o={f:u(F.c),l:u(F.l),v:u(A.c),s:u(A.f)};A.r.forEach((c,i)=>o['r'+i]=u(c));return{o,m:{fire:SCN.fires(),CH:SCN.CH}}});
for(const k in r.o)fs.writeFileSync(path.join(out,k+'.png'),Buffer.from(r.o[k],'base64'));fs.writeFileSync(path.join(out,'m.json'),JSON.stringify(r.m));await b.close();
