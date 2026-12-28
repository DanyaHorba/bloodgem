// Окрема сторінка плейтесту: усі збереження під власним ім'ям, справжніх героїв і хмари вона не бачить і не чіпає.
(()=>{const X='vtest_';for(const n of['localStorage','sessionStorage']){let R=null;try{R=self[n];R.length}catch(e){}const M=new Map,ks=()=>R?Array.from({length:R.length},(_,i)=>R.key(i)).filter(k=>k&&k.startsWith(X)).map(k=>k.slice(X.length)):[...M.keys()];
 const A={getItem:k=>R?R.getItem(X+k):M.has(''+k)?M.get(''+k):null,setItem:(k,v)=>{R?R.setItem(X+k,v):M.set(''+k,''+v)},removeItem:k=>{R?R.removeItem(X+k):M.delete(''+k)},clear:()=>ks().forEach(k=>A.removeItem(k)),key:i=>ks()[i]??null};
 const P=new Proxy({},{get:(_,k)=>k in A?A[k]:k=='length'?ks().length:typeof k=='string'?A.getItem(k)??undefined:undefined,set:(_,k,v)=>(A.setItem(k,v),true),deleteProperty:(_,k)=>(A.removeItem(k),true),has:(_,k)=>k in A||A.getItem(k)!=null,ownKeys:ks,getOwnPropertyDescriptor:(_,k)=>{const v=A.getItem(k);return v==null?undefined:{value:v,writable:true,enumerable:true,configurable:true}}});
 Object.defineProperty(self,n,{value:P,configurable:false})}
 if(self.indexedDB){const o=IDBFactory.prototype.open,d=IDBFactory.prototype.deleteDatabase;IDBFactory.prototype.open=function(n,...a){return o.call(this,X+n,...a)};IDBFactory.prototype.deleteDatabase=function(n){return d.call(this,X+n)}}
 const f=self.fetch;self.fetch=function(u,...a){const s=String(u&&u.url||u);if(/supabase|version\.json/.test(s))return Promise.reject(new TypeError('playtest'));return f.call(this,u,...a)};
 if(navigator.sendBeacon)navigator.sendBeacon=()=>false})();
