// load(src,{gfx:1,W,H,LS}) : справжня гра без браузера
const fs=require('fs'),vm=require('vm');const{Window}=require('happy-dom');
exports.load=function(src,o={}){o={LS:exports.LS,...o};const W=o.W||1280,H=o.H||720,NC=o.gfx?require('/opt/node-tools/node_modules/@napi-rs/canvas'):null;
 const html=fs.readFileSync(src+'/index.html','utf8'),scripts=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
 const w=new Window({url:'https://x.test/'+(o.gfx?'#cpu':''),width:W,height:H,settings:{enableJavaScriptEvaluation:false,disableCSSFileLoading:true,disableJavaScriptFileLoading:true}});
 if(!vm.isContext(w))vm.createContext(w);
 const errs=[];w.self=w;
 w.document.write(html.replace(/<script[^>]*><\/script>/g,'').replace(/<link[^>]*>/g,'').replace(/<style>[\s\S]*?<\/style>/g,''));
 const CP=w.HTMLCanvasElement.prototype;let back=e=>e;
 for(const[k,d]of[['width',300],['height',150]])Object.defineProperty(CP,k,{configurable:true,get(){return this['_'+k]??d},set(v){this['_'+k]=v|0;this.__reset=1}});
 if(NC){back=e=>{if(!e)return e;if(e.__im)return e.__im;if(e.tagName=='CANVAS'){const a=Math.max(1,e.width|0),b=Math.max(1,e.height|0);if(!e.__b)e.__b=NC.createCanvas(a,b);else if(e.__reset){e.__b.width=a;e.__b.height=b}e.__reset=0;return e.__b}return e};
  const wrap=e=>{const get=()=>{const b=back(e);return e.__rc||(e.__rc=b.getContext('2d'))};return new Proxy({},{get(t,k){const c=get();if(k=='canvas')return e;if(k=='drawImage')return(im,...a)=>{const q=back(im);if(!q||!q.width||!q.height)return;if(a.some(v=>!isFinite(v)))return;try{c.drawImage(q,...a)}catch(x){errs.push('di '+x.message)}};if(k=='createPattern')return(im,r)=>c.createPattern(back(im),r);if(k=='putImageData')return(d,...a)=>c.putImageData(d instanceof NC.ImageData?d:new NC.ImageData(new Uint8ClampedArray(d.data),d.width,d.height),...a);const v=c[k];return typeof v=='function'?v.bind(c):v},set(t,k,v){try{get()[k]=v}catch(x){}return true}})};
  CP.getContext=function(t){if(t!='2d')return null;return this.__c||(this.__c=wrap(this))};w.Path2D=NC.Path2D;w.ImageData=NC.ImageData}
 else{const mk=c=>{const G={addColorStop(){}},D=(W,H)=>({width:W,height:H,data:new Uint8ClampedArray(Math.max(1,W*H*4))});const base={canvas:c,measureText:s=>({width:String(s).length*6}),createLinearGradient:()=>G,createRadialGradient:()=>G,createPattern:()=>G,getImageData:(x,y,W,H)=>D(W,H),createImageData:D,getTransform:()=>({a:1,b:0,c:0,d:1,e:0,f:0})};return new Proxy(base,{get(t,k){return k in t?t[k]:()=>{}},set(t,k,v){t[k]=v;return true}})};
  CP.getContext=function(){return this.__c||(this.__c=mk(this))};w.Path2D=function(){return new Proxy({},{get:()=>()=>{}})};w.ImageData=function(W,H){return{width:W,height:H,data:new Uint8ClampedArray(W*H*4)}}}
 CP.toDataURL=()=>'data:,';const pend=[];
 w.Image=function(){const q={width:NC?0:1,height:NC?0:1,set src(v){if(!NC)return;const m=/^data:image\/[^;]+;base64,(.*)$/s.exec(v);if(!m){q.width=q.height=1;return}pend.push(NC.loadImage(Buffer.from(m[1],'base64')).then(i=>{q.__im=i;q.width=i.width;q.height=i.height;q.naturalWidth=i.width;q.onload&&q.onload()}))}};return q};
 w.matchMedia=q=>({matches:!!NC&&/fine/.test(q),addEventListener(){},addListener(){}});w.scrollTo=()=>{};w.fetch=()=>new Promise(()=>{});
 w.__sim=0;w.__to=[];w.__iv=[];w.setTimeout=(f,ms)=>{if(NC)w.__to.push([w.__sim+(ms||0)/1000,f]);return 0};w.clearTimeout=()=>{};w.setInterval=(f,ms)=>{w.__iv.push({f,ms,t:0});return w.__iv.length+1e6};w.clearInterval=i=>{if(i>1e6)w.__iv[i-1e6-1]={f(){},ms:1e9,t:0}};w.requestAnimationFrame=()=>0;
 Object.defineProperty(w,'performance',{value:{now:()=>w.__sim*1000},configurable:true,writable:true});Object.defineProperty(w.document,'fonts',{value:{load:()=>({then(){}}),ready:{then(){}}},configurable:true});
 for(const k in(o.LS||{}))w.localStorage.setItem(k,o.LS[k]);
 const run=(c,n)=>new vm.Script(c,{filename:n||'x'}).runInContext(w);
 for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))try{run(m[1],'index.html')}catch(e){errs.push('index.html: '+e.message)}  // оболонка телефону
 for(const s of scripts)if(fs.existsSync(src+'/'+s))try{run(fs.readFileSync(src+'/'+s,'utf8'),s)}catch(e){errs.push(s+': '+e.message+' '+(e.stack||'').split('\n').slice(0,3).join('|'))}
 const tick=()=>{const l=w.__to;w.__to=[];for(const q of l)if(q[0]<=w.__sim)try{q[1]()}catch(e){errs.push('to '+e.message)}else w.__to.push(q)};
 return{w,run,errs,tick,back,NC,async boss(only){for(const f of fs.readdirSync(src+'/boss'))if(!only||only.includes(f))try{run(fs.readFileSync(src+'/boss/'+f,'utf8'),f)}catch(e){errs.push(f+' '+e.message)}await Promise.all(pend);await Promise.all(pend)}}};
if(require.main===module){const g=exports.load(process.argv[2]||__dirname+'/../../../src',{gfx:process.argv[3]});console.log(g.errs);console.log(g.run('typeof step+" "+N+" "+AREA.length+" "+typeof goal_+" "+DSK.length+" "+$("fok")'));process.exit()}
