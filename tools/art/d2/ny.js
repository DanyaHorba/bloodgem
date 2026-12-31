// Знімає з src/ny_art.js описи новорічних декорацій для caps.c: node ny.js -> /tmp/ny.json. Полотно тут порожнє, потрібні лише капсули.
const fs=require('fs'),vm=require('vm'),S=__dirname+'/../../../src/',X=new Proxy({},{get:(_,k)=>k=='getImageData'?(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}):()=>({data:[]}),set:()=>true});
const W={console,performance,ImageData:function(w,h){this.data=new Uint8ClampedArray(w*h*4)},document:{createElement:()=>({getContext:()=>X})},setTimeout,OUT:{}};W.window=W.self=W;const c=vm.createContext(W),run=f=>vm.runInContext(fs.readFileSync(S+f,'utf8'),c,{filename:f});
run('art.js');run('glade_art.js');run('ny_art.js');
vm.runInContext(`{const r0=render;render=function(P,yaw,W,H,ox,oy,k,o){if(!self.K_)return r0.apply(this,arguments);OUT[K_]={pr:P.map(([a,b,r,R,c,m,e])=>[...a,...b,r,R,c,m||0,e?1:0]),yaw,W:Math.ceil(W),H:Math.ceil(H),ox,oy,oy0:oy,k,fl:0};return document.createElement('canvas')};for(self.K_ of Object.keys(OBJ).filter(k=>k.startsWith('ny_')))OBJ[K_]();self.K_=0}`,c);
fs.writeFileSync('/tmp/ny.json',JSON.stringify(W.OUT));
