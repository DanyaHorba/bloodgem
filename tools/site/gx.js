// малює справжню гру без браузера: jsdom + Skia
const fs=require('fs'),vm=require('vm');const {JSDOM}=require('jsdom');const NC=require('@napi-rs/canvas');
const SRC=require('path').resolve(__dirname,'../../src');
exports.FL=[];exports.load=function(W=1920,H=1080){
 const html=fs.readFileSync(SRC+'/index.html','utf8');const scripts=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
 const dom=new JSDOM(html.replace(/<script[^>]*><\/script>/g,'').replace(/<link[^>]*>/g,''),{url:'https://x.test/#cpu',pretendToBeVisual:false,runScripts:'outside-only'});
 const w=dom.window,ctx=dom.getInternalVMContext(),errs=[];w.innerWidth=W;w.innerHeight=H;
 const back=e=>{if(!e)return e;if(e.__im)return e.__im;if(e.tagName=='CANVAS'){const a=Math.max(1,e.width|0),b=Math.max(1,e.height|0);if(!e.__b){e.__b=NC.createCanvas(a,b);e.__w=a;e.__h=b}else if(e.__w!=a||e.__h!=b||e.__reset){e.__b.width=a;e.__b.height=b;e.__w=a;e.__h=b}e.__reset=0;return e.__b}return e};
 const wrap=e=>{const get=()=>{const b=back(e);return e.__rc||(e.__rc=b.getContext('2d'))};return new Proxy({},{get(t,k){const c=get();if(k=='canvas')return e;if(k=='drawImage')return(im,...a)=>{if(im&&im.__fs){exports.FL.push([a[0],a[1],...im.__fs]);return}const q=back(im);if(!q||!q.width||!q.height)return;if(a.some(v=>!isFinite(v)))return;try{c.drawImage(q,...a)}catch(x){errs.push('di '+x.message)}};if(k=='createPattern')return(im,r)=>c.createPattern(back(im),r);if(k=='putImageData')return(d,...a)=>{if(!(d instanceof NC.ImageData)){d=new NC.ImageData(new Uint8ClampedArray(d.data),d.width,d.height)}return c.putImageData(d,...a)};const v=c[k];return typeof v=='function'?v.bind(c):v},set(t,k,v){try{get()[k]=v}catch(x){}return true}})};
 w.HTMLCanvasElement.prototype.getContext=function(t){if(t!='2d')return null;return this.__c||(this.__c=wrap(this))};
 w.HTMLCanvasElement.prototype.toDataURL=()=>'data:,';exports.back=back;
 w.matchMedia=q=>({matches:/fine/.test(q),addEventListener(){},addListener(){}});w.scrollTo=()=>{};
 w.__sim=0;w.__to=[];w.setTimeout=(f,ms)=>{w.__to.push([w.__sim+(ms||0)/1000,f]);return w.__to.length};w.clearTimeout=()=>{};w.setInterval=()=>0;w.clearInterval=()=>{};w.requestAnimationFrame=()=>0;
 Object.defineProperty(w,'performance',{value:{now:()=>w.__sim*1000},configurable:true});w.Path2D=NC.Path2D;w.ImageData=NC.ImageData;
 Object.defineProperty(w.document,'fonts',{value:{load:()=>({then(){}}),ready:{then(){}}}});
 const pend=[],blobs=[];w.Blob=function(p){this.a=p[0]};w.URL.createObjectURL=b=>{blobs.push(Buffer.from(b.a));return'blob:'+(blobs.length-1)};w.URL.revokeObjectURL=()=>{};w.__pend=pend;w.Image=function(){const o={width:0,height:0,set src(v){if(/^blob:/.test(v)){pend.push(NC.loadImage(blobs[+v.slice(5)]).then(i=>{o.__im=i;o.width=i.width;o.height=i.height;o.naturalWidth=i.width;o.complete=true;o.onload&&o.onload()}));return}const m=/^data:image\/[^;]+;base64,(.*)$/s.exec(v);if(!m){o.width=o.height=1;return}pend.push(NC.loadImage(Buffer.from(m[1],'base64')).then(i=>{o.__im=i;o.width=i.width;o.height=i.height;o.naturalWidth=i.width;o.onload&&o.onload()}))}};return o};
 const run=(code,name)=>new vm.Script(code,{filename:name||'x'}).runInContext(ctx); try{const T=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);for(const t of T)try{run(t,'inline')}catch(e){errs.push('inl '+e.message)}}catch(e){}
 for(const s of scripts){try{run(fs.readFileSync(SRC+'/'+s,'utf8'),s)}catch(e){errs.push(s+': '+e.message+' '+(e.stack||'').split('\n')[1])}}
 const tick=()=>{const l=w.__to;w.__to=[];for(const q of l)if(q[0]<=w.__sim)try{q[1]()}catch(e){errs.push('to '+e.message)}else w.__to.push(q)};
 return{w,run,errs,tick,async boss(){for(const f of fs.readdirSync(SRC+'/../boss'))try{run(fs.readFileSync(SRC+'/../boss/'+f,'utf8'),f)}catch(e){errs.push(f+' '+e.message)}await Promise.all(pend);await Promise.all(pend)},
 shot(file,k){const b=back(w.document.getElementById('c'));const o=NC.createCanvas(b.width*k,b.height*k),g=o.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(b,0,0,o.width,o.height);fs.writeFileSync(file,file.endsWith('jpg')?o.toBuffer('image/jpeg',88):o.toBuffer('image/png'))}}};
