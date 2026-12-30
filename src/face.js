// Намальовані портрети у вікні розмови (просив Даня 30 грудня: не симетричні 3D-ляльки, а мальовані персонажі, усі однакового масштабу).
// Малює їх tools/art/faces: folk.py описує кожного, pack.py складає boss/faces.js. Поки файл не приїхав, видно старий портрет.
// Нова людина в грі: дописати її у folk.py з тим самим ключем, що й у tkOpen({sp:…}). Кому портрета немає, тому лишається старий.
const FCN={},FCA={pus:'god'},FCO={motr:'olen',tur:'olen',kvit:'olen',dan2:'frdan'};
const fcPut=o=>{for(const k in o)FCN[k]='data:image/webp;base64,'+o[k];if(FCN.dan2)FCE.dan2=FCN.dan2;if(TK&&mode=='talk'){const w=TK.l[TK.i][0],k=w=='b'?TK.sp:S.p.cls;if(k!='vsl')$('tkf').src=face(k)}};
{const f0=face;face=k=>FCN[FCA[k]||k]||f0(FCO[k]||k);
// Сєва після правди: той самий портрет, тільки без лиця
const v0=vEyF;vEyF=()=>FCN.frsev0||v0()}
(function fcGet(n){if(self.BOT)return;setTimeout(()=>{const s=document.createElement('script');s.src='boss/faces.js?r=2';s.onerror=()=>{s.remove();if(n<6)fcGet(n+1)};document.head.append(s)},n?2500:1200)})(0);
