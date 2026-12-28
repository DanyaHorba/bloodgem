# Складає ice.js (напис на сторінці vesperith2.html) з src/after.js, щоб у грі й на сайті був той самий. Зміниться напис у грі: python3 tools/site/ice.py
import os,re
R=os.path.dirname(os.path.abspath(__file__))+'/../../';s=open(R+'src/after.js',encoding='utf-8').read()
def cut(a,b):
    i=s.index(a);return s[i:s.index(b,i)]
pic=cut('let TLI=null;function ttlPic','\nlet afAsk');c=cut('let ICE=null;const ICT','const iceOff=')
def rep(a,b):
    global c
    assert c.count(a)==1,(c.count(a),a);c=c.replace(a,b)
rep('innerWidth*.93*k/W,innerHeight*.86*k/H','innerWidth*(innerWidth<700?.98:.86)*k/W,Math.max(innerHeight,560)*.60*k/H') # на сайті під написом ще текст
rep('z=Math.max(1,z0<2.9?','z=(z0<1?z0:z0<2.9?');rep(':Math.floor(z0))/k',':Math.floor(z0))/k') # вузьке вікно: напис не вилазить за краї
rep("ICC.style.marginTop=ICP*z*.5+'px'","ICC.style.marginBottom=-ICP*z+'px'")
open(R+'ice.js','w',encoding='utf-8').write('''// Напис Vesperith II для сайту. Складено з src/after.js: python3 tools/site/ice.py, руками не правити. Літери в boss/ttl.js.
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,GF={l:0},clamp=(v,a,b)=>v<a?a:v>b?b:v,hash=(x,y)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296},ICC=document.getElementById('ice');
'''+pic+'\n'+c)
