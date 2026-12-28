// harness: node h.js <srcdir> <mode> <min> act:class[:n] ...
const fs=require('fs'),vm=require('vm'),path=require('path');const {JSDOM}=require('./dom.js');
const REPO=__dirname+'/../../..';
exports.load=function(src){
 const html=fs.readFileSync(src+'/index.html','utf8');const scripts=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
 const dom=new JSDOM(html.replace(/<script[^>]*><\/script>/g,'').replace(/<link[^>]*>/g,''),{url:'https://x.test/',pretendToBeVisual:false,runScripts:'outside-only'});
 const w=dom.window,ctx=dom.getInternalVMContext();
 const errs=[];
 const mkCtx=c=>{const grad={addColorStop(){}};const base={canvas:c,measureText:s=>({width:String(s).length*6}),createLinearGradient:()=>grad,createRadialGradient:()=>grad,createPattern:()=>grad,getImageData:(x,y,W,H)=>({width:W,height:H,data:new Uint8ClampedArray(Math.max(1,W*H*4))}),createImageData:(W,H)=>({width:W,height:H,data:new Uint8ClampedArray(Math.max(1,W*H*4))}),getTransform:()=>({a:1,b:0,c:0,d:1,e:0,f:0})};return new Proxy(base,{get(t,k){if(k in t)return t[k];return ()=>{}},set(t,k,v){t[k]=v;return true}})};
 w.HTMLCanvasElement.prototype.getContext=function(){return this.__c||(this.__c=mkCtx(this))};w.HTMLCanvasElement.prototype.toDataURL=()=>'data:,';
 w.matchMedia=()=>({matches:false,addEventListener(){},addListener(){}});w.scrollTo=()=>{};
 let tid=1e6;const tdel=i=>{const k=w.__iv.findIndex(o=>o.id===i);if(k>=0)w.__iv.splice(k,1)},tadd=(f,ms,once)=>{if(typeof f!='function')return 0;const o={id:++tid,ms:Math.max(1,ms||0),t:0};o.f=once?()=>{tdel(o.id);f()}:f;w.__iv.push(o);return o.id};
 w.__iv=[];w.setInterval=(f,ms)=>tadd(f,ms);w.setTimeout=(f,ms)=>tadd(f,ms,1);w.clearInterval=w.clearTimeout=tdel;
 w.requestAnimationFrame=()=>0;w.CSS={supports:()=>false};w.__sim=0;Object.defineProperty(w,'performance',{value:{now:()=>w.__sim*1000},configurable:true});
 w.Path2D=function(){return new Proxy({},{get:()=>()=>{}})};w.ImageData=function(W,H){return{width:W,height:H,data:new Uint8ClampedArray(W*H*4)}};Object.defineProperty(w.document,'fonts',{value:{load:()=>({then(){}}),ready:{then(){}}}});
 w.Image=function(){return{set src(v){},width:1,height:1}};
 for(const k in (exports.LS||{}))w.localStorage.setItem(k,exports.LS[k]);
 const run=(code,name)=>new vm.Script(code,{filename:name}).runInContext(ctx);
 run("var TCH=false,TVH=540,TCP=null;function tcDp(){return window.devicePixelRatio||1}",'tch');
 for(const s of scripts){if(!fs.existsSync(src+'/'+s))continue;try{run(fs.readFileSync(src+'/'+s,'utf8'),s)}catch(e){errs.push(s+': '+e.message+' '+(e.stack||'').split('\n')[1])}}
 return{w,run,errs};
};
if(require.main===module){const g=exports.load(process.argv[2]||REPO+'/src');console.log(g.errs);console.log(g.run('typeof step+" "+N+" "+AREA.length+" "+typeof goal_'))}
