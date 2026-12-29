addEventListener('error',e=>{if(!e.message)return;const x=document.getElementById('status');x.hidden=false;x.textContent='Etwas ist schiefgelaufen. Bitte lade die App neu. Deine gespeicherten Daten sind noch da.'});
// Schutz vor Clickjacking: nicht in fremden Seiten eingebettet laufen
if(self!==top){document.body.textContent='Bitte öffne die App direkt im Browser.';throw new Error('eingebettet')}
{
// ---------- Daten ----------
// id|Name|kcal|Protein|KH|Fett je 100 g|Regal|Merkmale|Portion g|Portionsname|u = nur ganze Stücke
// Merkmale: m Milch, g Gluten, n Nüsse, e Ei, f Fisch, x Fleisch, o Soja
const F={};`hafer|Haferflocken|370|13|59|7|Vorrat|g|50|Portion
muesli|Müsli, ungesüßt|365|11|59|8|Vorrat|gn|60|Portion
reisfl|Reisflocken|355|7|79|1|Vorrat||60|Portion
milch|Milch 3,5 %|64|3.4|4.8|3.5|Kühlregal|m|250|Glas
haferd|Haferdrink|46|1|7|1.4|Vorrat|g|250|Glas
sojad|Sojadrink, ungesüßt|38|3.6|1.5|2|Vorrat|o|250|Glas
joghurt|Joghurt 3,5 %|66|3.8|5|3.5|Kühlregal|m|150|Becher
skyr|Skyr natur|63|11|4|0.2|Kühlregal|m|150|Portion
quark|Speisequark 20 %|103|11|3.5|4.8|Kühlregal|m|250|Packung
gouda|Gouda|356|25|0|28.5|Kühlregal|m|30|Scheibe
feta|Feta|265|16|1|22|Kühlregal|m|50|Portion
parm|Parmesan|395|33|0|29|Kühlregal|m|15|Portion
sahne|Kochsahne 15 %|163|3|4|15|Kühlregal|m|50|Schuss
butter|Butter|741|0.7|0.6|82|Kühlregal|m|10|Portion
ei|Ei|137|12.5|0.7|9.5|Kühlregal|e|60|Stück|u
pute|Putenbrust-Aufschnitt|107|21|1.5|1.8|Kühlregal|x|20|Scheibe
hummus|Hummus|265|7.5|12|20|Kühlregal||50|Portion
tofu|Tofu natur|135|15|1.5|8|Kühlregal|o|125|Portion
haehn|Hähnchenbrust, roh|107|23.5|0|1.5|Fleisch und Fisch|x|150|Portion
putef|Putenbrust, roh|107|24|0|1|Fleisch und Fisch|x|150|Portion
hack|Rinderhack, roh|215|19.5|0|15|Fleisch und Fisch|x|125|Portion
rind|Rinderhüfte, roh|125|22|0|4|Fleisch und Fisch|x|150|Portion
lachs|Lachs, roh|202|20|0|13.5|Fleisch und Fisch|f|125|Filet
thun|Thunfisch im eigenen Saft|108|25|0|0.8|Vorrat|f|110|Dose
reis|Reis, roh|350|7.5|77|0.8|Vorrat||80|Portion
reisg|Reis, gekocht|128|2.7|28|0.3|Vorrat||180|Portion
pasta|Nudeln, roh|357|12.5|71|1.6|Vorrat|g|100|Portion
pastag|Nudeln, gekocht|155|5.5|31|0.8|Vorrat|g|220|Portion
cous|Couscous, roh|355|12|71|1.5|Vorrat|g|80|Portion
gnoc|Gnocchi|165|4|35|0.6|Kühlregal|ge|250|Portion
kart|Kartoffeln|76|2|16|0.1|Obst und Gemüse||200|Portion
suess|Süßkartoffeln|90|1.6|20|0.1|Obst und Gemüse||200|Portion
brot|Vollkornbrot|215|7.5|39|1.8|Brot|g|50|Scheibe|u
broet|Brötchen|270|9|54|1.5|Brot|g|60|Stück|u
toast|Toastbrot|265|8|48|4|Brot|g|25|Scheibe|u
tort|Weizen-Tortilla|305|8|50|7.5|Brot|g|62|Stück|u
waff|Reiswaffeln|385|8|81|3|Vorrat||8|Stück|u
linsen|Rote Linsen, roh|345|25|54|1.5|Vorrat||70|Portion
kidney|Kidneybohnen, Dose|100|7.5|14|0.6|Vorrat||125|Portion
kicher|Kichererbsen, Dose|125|7|17|2.3|Vorrat||125|Portion
mais|Mais, Dose|85|2.8|15.5|1.3|Vorrat||70|Portion
passata|Passierte Tomaten|32|1.5|5.5|0.2|Vorrat||200|Portion
kokos|Kokosmilch|185|1.8|3|18|Vorrat||80|Portion
oel|Rapsöl|900|0|0|100|Vorrat||10|Esslöffel
olive|Olivenöl|900|0|0|100|Vorrat||10|Esslöffel
lein|Leinöl|900|0|0|100|Vorrat||10|Esslöffel
erdmus|Erdnussmus|620|27|12|50|Vorrat|n|20|Esslöffel
walnuss|Walnüsse|690|15|11|65|Vorrat|n|25|Handvoll
studi|Studentenfutter|485|13|37|30|Vorrat|n|40|Handvoll
mandel|Mandeln|600|21|6|52|Vorrat|n|25|Handvoll
kuerb|Kürbiskerne|580|30|11|47|Vorrat||20|Esslöffel
sonne|Sonnenblumenkerne|595|22|12|49|Vorrat||20|Esslöffel
dattel|Datteln, getrocknet|285|2|66|0.5|Vorrat||30|Portion
honig|Honig|325|0.4|81|0|Vorrat||15|Esslöffel
kakao|Backkakao|355|20|11|21|Vorrat||10|Esslöffel
banane|Banane|93|1.1|20|0.2|Obst und Gemüse||120|Stück|u
apfel|Apfel|54|0.3|12|0.2|Obst und Gemüse||150|Stück|u
beeren|Beeren, TK|48|1|8.5|0.4|Tiefkühl||125|Portion
avocado|Avocado|160|2|2|15|Obst und Gemüse||80|Halbe
paprika|Paprika|33|1.1|6|0.4|Obst und Gemüse||150|Stück
tomate|Tomaten|19|0.9|3|0.2|Obst und Gemüse||100|Portion
gurke|Gurke|13|0.6|2|0.1|Obst und Gemüse||100|Portion
karotte|Karotten|36|0.9|7|0.2|Obst und Gemüse||100|Portion
zwiebel|Zwiebeln|34|1.2|6|0.2|Obst und Gemüse||60|Stück
champ|Champignons|22|3|1|0.3|Obst und Gemüse||150|Portion
brokk|Brokkoli|33|3.5|3|0.3|Obst und Gemüse||200|Portion
spinat|Blattspinat, TK|23|2.8|1|0.4|Tiefkühl||100|Portion
erbsen|Erbsen, TK|80|5.8|11|0.5|Tiefkühl||100|Portion
salat|Blattsalat|14|1.3|1.5|0.2|Obst und Gemüse||50|Portion
osaft|Orangensaft|44|0.7|9.5|0.1|Vorrat||200|Glas
apfels|Apfelschorle|26|0|6.3|0|Vorrat||300|Glas
cola|Cola|42|0|10.6|0|Vorrat||330|Dose
whey|Whey-Pulver|390|78|7|6|Vorrat|m|30|Portion
schoko|Vollmilchschokolade|540|7.5|57|31|Vorrat|m|20|Reihe
marm|Konfitüre|250|0.4|60|0.1|Vorrat||20|Esslöffel
doener|Döner im Brot|215|12|20|9.5|Unterwegs|gmx|350|Stück
pizza|Pizza Margherita|240|10|30|8.5|Unterwegs|gm|350|Stück
burger|Cheeseburger|255|13|26|11|Unterwegs|gmx|120|Stück
pommes|Pommes|290|3.5|36|14|Unterwegs||150|Portion`.split('\n').forEach(l=>{const a=l.split('|');F[a[0]]={id:a[0],n:a[1],k:+a[2],p:+a[3],c:+a[4],f:+a[5],reg:a[6],t:a[7],por:+a[8],pn:a[9],u:a[10]==='u'}});
const SL=[['b','Frühstück',.24],['s','Snack',.12],['m','Mittagessen',.28],['k','Shake',.12],['a','Abendessen',.24]];
// id|Name|Minuten|Zutaten in g|Zubereitung (erster Buchstabe = Mahlzeit)
const R={};`b1|Overnight Oats mit Banane|5|hafer80 milch250 joghurt100 banane120 erdmus15|Alles außer der Banane verrühren und über Nacht kalt stellen. Morgens die Banane darauf schneiden.
b2|Rührei mit Vollkornbrot|10|ei120 brot150 butter10 tomate100 osaft250|Eier verquirlen und in wenig Butter stocken lassen. Mit gebuttertem Brot, Tomaten und Saft servieren.
b3|Skyr-Bowl mit Müsli und Beeren|5|skyr150 muesli100 beeren125 honig15 banane120|Beeren auftauen. Skyr mit Honig verrühren, Müsli, Banane und Beeren darauf geben.
b4|Brötchen mit Pute und Käse|5|broet120 pute40 gouda30 butter15 banane120|Brötchen belegen, Banane dazu.
b5|Apfel-Walnuss-Porridge|10|hafer90 haferd350 apfel150 walnuss20 honig15|Haferflocken im Drink 5 Minuten köcheln. Apfel würfeln und mit Nüssen und Honig unterheben.
b6|Reisbrei mit Beeren|10|reisfl85 sojad400 beeren125 sonne25 honig15|Reisflocken in den warmen Drink rühren und kurz quellen lassen. Beeren, Kerne und Honig darauf.
b7|Kartoffelpfanne mit Ei|25|kart450 ei120 paprika100 oel15|Gekochte Kartoffeln in Öl knusprig braten, Paprika dazu, Eier darüber stocken lassen.
s1|Quark mit Beeren und Honig|3|quark150 beeren125 honig20 hafer30|Alles verrühren.
s2|Studentenfutter und Apfel|1|studi50 apfel150|Gut für unterwegs.
s3|Bananenbrot mit Erdnussmus|3|brot50 banane120 erdmus15|Brot mit Mus bestreichen, Bananenscheiben darauf.
s4|Käsebrot mit Gurke|5|brot100 gouda30 gurke100|Brot belegen, Gurke dazu.
s5|Reiswaffeln mit Hummus|3|waff40 hummus60 karotte100|Waffeln bestreichen, Karotte als Sticks dazu.
s6|Brötchen mit Ei|10|broet60 ei60 butter8 tomate100|Ei hart kochen, in Scheiben auf das Brötchen legen.
s7|Joghurt mit Müsli|2|joghurt200 muesli50 honig10|Verrühren und direkt essen.
s8|Banane, Datteln und Kürbiskerne|1|banane120 dattel30 kuerb20|Passt in jede Tasche.
m1|Hähnchen-Reis-Pfanne|25|reis120 haehn120 paprika150 brokk150 oel15|Reis kochen. Hähnchen durchbraten, Gemüse mitbraten, würzen und mit dem Reis mischen.
m2|Spaghetti Bolognese|30|pasta125 hack90 passata200 zwiebel60 oel8 parm10|Zwiebel und Hack anbraten, Tomaten 15 Minuten mitköcheln, über die Nudeln geben.
m3|Linsen-Dal mit Reis|25|linsen70 reis85 kokos80 passata150 spinat100|Linsen mit Tomaten und Kokosmilch 15 Minuten köcheln, Spinat und Curry einrühren, mit Reis servieren.
m4|Kartoffeln mit Kräuterquark|30|kart650 quark200 lein17|Kartoffeln kochen. Quark mit Kräutern und Salz verrühren, Leinöl erst am Tisch darüber.
m5|Chili con Carne|35|hack90 kidney120 mais80 passata200 reis85 oel5|Hack anbraten, Bohnen, Mais und Tomaten 20 Minuten köcheln, mit Reis servieren.
m6|Bohnen-Burritos|15|tort186 kidney120 gouda30 mais60 avocado80|Bohnen und Mais erwärmen, mit Käse und Avocado einrollen, kurz in der Pfanne rösten.
m7|Putengeschnetzeltes mit Nudeln|25|pasta130 putef100 champ150 sahne60 oel8|Pute durchbraten, Pilze dazu, mit Sahne ablöschen und über die Nudeln geben.
m8|Gnocchi-Pfanne mit Feta|15|gnoc350 feta60 spinat100 tomate200 olive10|Gnocchi in Öl goldbraun braten, Tomaten und Spinat mitgaren, Feta darüber.
a1|Lachs mit Kartoffeln und Brokkoli|30|lachs115 kart500 brokk200 oel10|Kartoffeln und Lachs bei 200 °C im Ofen garen (Kartoffeln 30, Lachs 15 Minuten), Brokkoli dämpfen.
a2|Hähnchen-Wraps|20|tort186 haehn80 joghurt50 salat50 avocado70|Hähnchen in Streifen durchbraten, mit Joghurt, Salat und Avocado einrollen.
a3|Thunfisch-Nudeln|15|pasta130 thun75 passata200 mais60 olive12|Sauce mit Thunfisch und Mais erwärmen, unter die Nudeln heben.
a4|Gebratener Reis mit Ei|20|reis105 ei120 erbsen100 karotte100 oel12|Gekochten Reis kräftig anbraten, Gemüse dazu, Eier unterrühren und stocken lassen.
a5|Kichererbsen-Curry|20|kicher200 reis85 kokos70 passata150 spinat100|Kichererbsen mit Tomaten, Kokosmilch und Curry köcheln, Spinat dazu, mit Reis servieren.
a6|Brotzeit mit Käse und Hummus|10|brot200 gouda45 hummus50 gurke150 apfel150|Brot belegen, Gurke und Apfel dazu.
a7|Rinderstreifen mit Süßkartoffeln|30|rind120 suess500 brokk150 oel15|Süßkartoffeln würfeln und 25 Minuten bei 200 °C backen. Rind scharf anbraten, Brokkoli dämpfen.
a8|Couscous mit Feta|15|cous105 feta50 kicher80 paprika150 olive8|Couscous mit heißem Wasser quellen lassen, mit Kichererbsen, Paprika, Feta und Öl mischen.
a9|Erdnuss-Nudeln mit Tofu|20|pasta120 tofu90 erdmus20 paprika150 oel5|Tofu knusprig braten, Paprika dazu. Erdnussmus mit Nudelwasser glatt rühren und alles mischen.
k1|Bananen-Hafer-Shake|3|milch300 hafer40 banane120|Alles fein mixen.
k2|Kakao-Shake|3|milch350 banane120 kakao10 honig10|Alles fein mixen.
k3|Beeren-Skyr-Shake|3|skyr100 beeren125 osaft200 hafer40|Alles fein mixen.
k4|Soja-Bananen-Shake|3|sojad350 hafer45 banane120|Alles fein mixen.
k5|Dattel-Shake|3|sojad350 dattel45 banane120|Datteln kurz einweichen, dann alles fein mixen.`.split('\n').forEach(l=>{const a=l.split('|');R[a[0]]={id:a[0],s:a[0][0],n:a[1],min:a[2],z:a[3].split(' ').map(x=>{const m=x.match(/([a-z]+)(\d+)/);return[m[1],+m[2]]}),t:a[4]}});
const EX=[['x','Fleisch'],['f','Fisch'],['m','Milch'],['g','Gluten'],['n','Nüsse'],['e','Ei'],['o','Soja']];
const DEF={start:70,ziel:70,cm:175,alter:30,sex:'m',pal:1.6,plus:400,meals:5,name:'',farbe:'gelb',korr:0,ex:'',ok:false},FARB=[['gelb','Gelb'],['minze','Minze'],['himmel','Himmel'],['koralle','Koralle'],['flieder','Flieder']],TEIL={3:[.3,0,.38,0,.32],4:[.27,.14,.32,0,.27],5:SL.map(x=>x[2])},teil=i=>(TEIL[prof().meals]||TEIL[5])[i];
const TAG=['Mo','Di','Mi','Do','Fr','Sa','So'];
// ---------- Helfer ----------
let LOC='de-DE';
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),clone=o=>JSON.parse(JSON.stringify(o));
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),dt=s=>{const[a,b,c]=s.split('-');return new Date(a,b-1,c,12)},add=(s,n)=>{const d=dt(s);d.setDate(d.getDate()+n);return iso(d)},today=()=>iso(new Date());
const nf=(x,d=0)=>Number(x).toLocaleString(LOC,{maximumFractionDigits:d}),num=s=>parseFloat(String(s).replace(',','.')),uid=()=>[...crypto.getRandomValues(new Uint8Array(10))].map(x=>(x%36).toString(36)).join('');
const mac=(f,g)=>({k:f.k*g/100,p:f.p*g/100,c:f.c*g/100,f:f.f*g/100}),sum=a=>a.reduce((s,e)=>({k:s.k+e.k,p:s.p+e.p,c:s.c+e.c,f:s.f+e.f}),{k:0,p:0,c:0,f:0});
// ---------- Speicher: nur auf diesem Gerät, verschlüsselt ----------
// Profile: jedes hat einen eigenen Speicherplatz. Das erste behält den alten Schlüssel 'aufbau'.
let P={akt:'p1',l:['p1']};
try{const x=JSON.parse(localStorage.getItem('aufbau-profile'));if(x&&Array.isArray(x.l)&&x.l.length&&x.l.every(i=>typeof i==='string'&&/^p[a-z0-9]+$/.test(i)))P={l:x.l,akt:x.l.includes(x.akt)?x.akt:x.l[0],m:x.m&&typeof x.m==='object'?x.m:{}}}catch{}P.m=P.m||{};
const pkey=i=>i==='p1'?'aufbau':'aufbau:'+i,pload=i=>{try{const o=JSON.parse(localStorage.getItem(pkey(i))||'{}');return o&&typeof o==='object'&&!Array.isArray(o)?o:{}}catch{return{}}};
function psave(){try{localStorage.setItem('aufbau-profile',JSON.stringify(P));return true}catch{say('Speichern klappt auf diesem Gerät gerade nicht.');return false}}
// Geschützte Profile: AES-GCM, Schlüssel per PBKDF2 aus dem Passwort. Das Passwort selbst wird nie gespeichert.
let key=null,salt=null,zu=true,chain=Promise.resolve(),hid=0;
const zkey=i=>'aufbau-z:'+i,pz=i=>{try{return localStorage.getItem(zkey(i))}catch{return null}},ITER=600000;
const b64=u=>{let t='';for(const x of new Uint8Array(u))t+=String.fromCharCode(x);return btoa(t)},unb=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));
async function derive(pw,s,it=ITER){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw.normalize('NFC')),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:s,iterations:it},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function enc(k,s,t){const iv=crypto.getRandomValues(new Uint8Array(12));return JSON.stringify({v:1,it:ITER,s:b64(s),iv:b64(iv),c:b64(await crypto.subtle.encrypt({name:'AES-GCM',iv},k,new TextEncoder().encode(t)))})}
async function dec(k,z){return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:unb(z.iv)},k,unb(z.c))))}
// Name und Farbe stehen für die Auswahl unverschlüsselt in der Profilliste
function meta(){const q=docs.profil||{},m={n:q.name||'',f:q.farbe||'gelb',...(q.mh?{e:q.mh}:{})};if(JSON.stringify(P.m[P.akt])!==JSON.stringify(m)){P.m[P.akt]=m;psave()}}
const plist=()=>P.l.map((i,n)=>{const q=i===P.akt&&!zu?docs.profil||{}:pz(i)?{name:(P.m[i]||{}).n,farbe:(P.m[i]||{}).f}:pload(i).profil||{};return{i,z:!!pz(i),n:String(q.name||'Profil '+(n+1)),f:FARB.some(f=>f[0]===q.farbe)?q.farbe:'gelb'}});
let docs={};
const get=n=>docs[n]||{};
function change(n,fn){const d=clone(get(n));fn(d);docs[n]=d;keep();render()}
function keep(){if(zu)return;const i=P.akt,k=key,s=salt,t=JSON.stringify(docs),no=()=>say('Speichern klappt auf diesem Gerät gerade nicht.');meta();if(!k){try{localStorage.setItem(pkey(i),t)}catch{no()}return}
 chain=chain.then(async()=>localStorage.setItem(zkey(i),await enc(k,s,t))).catch(no)}
function say(t){$('status').textContent=t;$('status').hidden=!t}
function connect(){zu=true;docs={};say('');render();profDlg()}
// ---------- Rechnen ----------
const prof=()=>({...DEF,...get('profil')}),weights=()=>Object.entries(get('gewicht')).sort((a,b)=>a[0]<b[0]?-1:1);
const kg=()=>{const w=weights();return w.length?w[w.length-1][1]:prof().start};
function calc(){const p=prof(),w=kg(),bmr=10*w+6.25*p.cm-5*p.alter+(p.sex==='m'?5:-161),need=bmr*p.pal,plus=w>=p.ziel?0:p.plus,k=Math.round((need+plus+p.korr)/10)*10,pr=Math.round(w*1.8),f=Math.round(k*.3/9);return{w,bmr,need,plus,k,p:pr,f,c:Math.round((k-pr*4-f*9)/4)}}
const free=r=>{const ex=prof().ex;return!r.z.some(([i])=>[...F[i].t].some(t=>ex.includes(t)))},frei=s=>Object.values(R).filter(r=>r.s===s&&free(r)),weg=id=>(prof().no||{})[id],fav=id=>(prof().fav||{})[id],pool=s=>{const a=frei(s),b=a.filter(r=>!weg(r.id));return b.length?b:a};
function planId(d,s){if(!teil(s))return null;const pl=pool(SL[s][0]);if(!pl.length)return null;const ok=x=>pl.some(r=>r.id===x),id=(get('plan')['t'+d]||{})['s'+s];if(ok(id))return id;const a=frei(SL[s][0]);let i=(d+s*2)%a.length;while(!ok(a[i].id))i=(i+1)%a.length;return a[i].id}
function scale(id,s){const r=R[id],k=calc().k*teil(s),base=sum(r.z.map(([i,g])=>mac(F[i],g))).k,q=k/base;
 const z=r.z.map(([i,g])=>{const f=F[i],x=g*q;return[i,f.u?Math.max(1,Math.round(x/f.por))*f.por:x<40?Math.max(3,Math.round(x)):Math.round(x/10)*10]});return{r,z,...sum(z.map(([i,g])=>mac(F[i],g)))}}
const amt=(f,g)=>f.u?`${nf(g/f.por,1)} ${f.pn} (${nf(g)} g)`:`${nf(g)} g`;
function trend(){const w=weights().filter(x=>x[0]>=add(today(),-28)&&x[0]<=today());if(w.length<4)return null;const x=w.map(e=>dt(e[0])/864e5),y=w.map(e=>e[1]);if(x[x.length-1]-x[0]<12)return null;const mx=x.reduce((a,b)=>a+b)/x.length,my=y.reduce((a,b)=>a+b)/y.length;let a=0,b=0;x.forEach((v,i)=>{a+=(v-mx)*(y[i]-my);b+=(v-mx)**2});return a/b*7}
// ---------- Ansichten ----------
const IC={heute:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/>',plan:'<rect x="4" y="5" width="16" height="16" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>',einkauf:'<path d="M4 9h16l-2 11H6zM8 9l3-6M16 9l-3-6"/>',gewicht:'<path d="M3 17l6-6 4 4 8-9M15 6h6v6"/>',profil:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>',training:'<path d="M8 12h8M6 7v10M3 9v6M18 7v10M21 9v6"/>'},TN={heute:'Heute',plan:'Plan',einkauf:'Einkauf',gewicht:'Gewicht',profil:'Ziel',einstellungen:'Einstellungen',training:'Training'};
// Vier Reiter, zwei davon mit Unterseiten. Der Reiter merkt sich die zuletzt offene Unterseite.
const GR=[['heute','Heute',[['heute','']]],['einkauf','Einkaufen',[['einkauf','Einkaufsliste'],['plan','Essensplan']]],['training','Training',[['training','']]],['profil','Profil',[['profil','Ziel'],['gewicht','Gewicht'],['einstellungen','Einstellungen']]]],zul={};
$('tabs').innerHTML=GR.map(([k,n])=>`<button data-gr="${k}"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>${n}</button>`).join('');
const nurl=(b,on)=>on?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current');
function rNav(t){const g=GR.find(g=>g[2].some(x=>x[0]===t));zul[g[0]]=t;document.querySelectorAll('#tabs button').forEach(b=>nurl(b,b.dataset.gr===g[0]));const q=$('sub');q.hidden=g[2].length<2||!prof().ok;if(q.dataset.g!==g[0]){q.dataset.g=g[0];q.innerHTML=g[2].map(([k,n])=>`<button data-go="${k}">${n}</button>`).join('')}q.querySelectorAll('button').forEach(b=>nurl(b,b.dataset.go===t))}
let tab='heute',date=today(),autoDay=true,pday=(new Date().getDay()+6)%7,formDirty=false,open={};
const dayDoc=()=>'tag-'+date,items=()=>get(dayDoc()).e||[];
const view=()=>prof().ok?tab:'profil'; // ohne eigene Werte zuerst das Formular
function go(t){if(!prof().ok&&t!=='profil')toast('Trag zuerst deine Werte ein und speichere sie.');tab=TN[t]?t:'heute';render();scrollTo(0,0)}
function render(){
 document.querySelector('main').hidden=document.querySelector('nav').hidden=zu;if(zu){document.documentElement.dataset.farbe='gelb';ui();return}
 ui();
 const tab=view(),me=prof();document.documentElement.dataset.farbe=FARB.some(f=>f[0]===me.farbe)?me.farbe:'gelb';$('hi').textContent='Hallo '+(me.name||'du')+' ▾';$('profs').innerHTML=me.ok?'':'<div class="row"><p class="grow">Falsches Konto?</p><button data-sperren="1">Abmelden</button></div>';
 for(const t in TN)$('v-'+t).hidden=t!==tab;rNav(tab);
 ({heute:rHeute,plan:rPlan,einkauf:rShop,gewicht:rW,profil:rP,training:rT,einstellungen:rE})[tab]();
}
function rHeute(){
 if(autoDay)date=today();const c=calc(),it=items(),s=sum(it),df=Math.round((dt(date)-dt(today()))/864e5);
 $('dayname').textContent=df===0?'Heute':df===-1?'Gestern':df===1?'Morgen':dt(date).toLocaleDateString(LOC,{weekday:'short',day:'numeric',month:'long'});
 const cx=215,cy=145,r=112,U=2*Math.PI*r,rest=c.k-Math.round(s.k),cols=['#cf2a20','#e8863a','#7b2d8b','#5a9a3c','#3f6fb5'];let off=0;
 const arcs=SL.map(([id],i)=>{const v=sum(it.filter(e=>e.s===id)).k/Math.max(c.k,s.k)*U,h=v?`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${cols[i]}" stroke-width="18" stroke-dasharray="${Math.max(v-2,1)} ${U}" stroke-dashoffset="${-off}" transform="rotate(-90 ${cx} ${cy})"/>`:'';off+=v;return h}).join('');
 $('plate').innerHTML=`<ellipse cx="221" cy="155" rx="134" ry="132" fill="#2b1233" opacity=".16"/><g fill="var(--btn)"><path d="M36 40v44c0 10 6 15 11 17v142a6 6 0 0 0 12 0V101c5-2 11-7 11-17V40h-6v38h-5V40h-6v38h-5V40z"/><path d="M380 40c-15 14-20 48-17 98h9v105a6 6 0 0 0 12 0V40z"/></g><circle cx="${cx}" cy="${cy}" r="134" fill="#fff"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#efe6f1" stroke-width="18"/>${arcs}<circle cx="${cx}" cy="${cy}" r="94" fill="#fbf8fc" stroke="#e6dce9"/><g text-anchor="middle" fill="#2b1233"><text x="${cx}" y="${cy+8}" font-family="Gabarito,sans-serif" font-weight="700" font-size="50">${nf(Math.abs(rest))}</text><text x="${cx}" y="${cy+34}" font-size="17">kcal ${rest>=0?'übrig':'über Ziel'}</text><text x="${cx}" y="${cy-42}" font-size="15">${nf(s.k)} von ${nf(c.k)}</text></g>`;
 $('mac').innerHTML=[['Protein','p'],['Kohlenhydrate','c'],['Fett','f']].map(([n,k])=>`<div><span>${n}</span><b>${nf(s[k])} / ${c[k]} g</b><div class="bar"><i style="width:${Math.min(100,s[k]/c[k]*100)}%"></i></div></div>`).join('');
 const wd=(dt(date).getDay()+6)%7;
 $('slots').innerHTML=SL.map(([id,n],i)=>{const e=it.filter(x=>x.s===id),pid=planId(wd,i),m=pid&&scale(pid,i),eaten=e.some(x=>x.r);
  return`<div class="slot"><div class="row"><h3 class="grow">${n}</h3>${e.length?`<b>${nf(sum(e).k)} kcal</b>`:''}<button class="ico" data-scan="${id}" aria-label="${n}: Code scannen"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" style="vertical-align:middle"><path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3M8 8v8M12 8v8M16 8v8"/></svg></button><button class="ico" data-add="${id}" aria-label="${n}: Essen hinzufügen">+</button></div>${e.map(x=>`<button class="item" data-edit="${esc(x.id)}"><span>${esc(x.n)}${x.g?` <span class="soft">${nf(x.g)} g</span>`:''}</span><b>${nf(x.k)} kcal</b></button>`).join('')}${m&&!eaten?`<div class="sug row"><div class="grow"><span class="soft">Laut Plan</span><br><b>${m.r.n}</b><br><span class="soft">${nf(m.k)} kcal, ${nf(m.p)} g Protein</span></div><button class="main" data-eat="${i}">Gegessen</button></div>`:''}</div>`}).join('')+(!it.length&&(get('tag-'+add(date,-1)).e||[]).length?'<button id="copyday" style="margin-top:14px">Alles vom Vortag übernehmen</button>':'');
}
function rPlan(){
 const c=calc(),ms=SL.map((x,i)=>{const id=planId(pday,i);return id&&scale(id,i)}),t=sum(ms.filter(Boolean));
 $('planinfo').textContent=`${nf(t.k)} kcal und ${nf(t.p)} g Protein an diesem Tag. Portionen passen sich deinem Ziel von ${nf(c.k)} kcal an.`;
 $('days').innerHTML=TAG.map((d,i)=>`<button data-day="${i}" aria-pressed="${i===pday}">${d}</button>`).join('');
 $('meals').innerHTML=SL.map(([id,n],i)=>{const m=ms[i];if(!teil(i))return'';if(!m)return`<div class="slot"><h3>${n}</h3><p style="margin-top:6px">Mit deinen Ausschlüssen passt hier keins der Rezepte. Lass ein Merkmal weg oder trage etwas Eigenes ein.</p></div>`;
  const key=m.r.id+pday;return`<div class="slot"><p class="soft">${n}, ${m.r.min} Min.</p><h3>${m.r.n}</h3><p>${nf(m.k)} kcal, ${nf(m.p)} g Protein, ${nf(m.c)} g KH, ${nf(m.f)} g Fett</p><details data-k="${key}" ${open[key]?'open':''}><summary>Zutaten und Zubereitung</summary><ul>${m.z.map(([f,g])=>`<li>${amt(F[f],g)} ${F[f].n}</li>`).join('')}</ul><p>${m.r.t}</p></details><div class="row wrapit"><button data-swap="${i}">Tauschen</button><button data-fav="${m.r.id}" aria-pressed="${!!fav(m.r.id)}">${fav(m.r.id)?'★ Favorit':'☆ Favorit'}</button><button class="link" data-weg="${m.r.id}">Nicht mehr vorschlagen</button></div></div>`}).join('');
}
const REG=['Obst & Gemüse','Milch & Eier','Käse & Wurst','Fleisch & Fisch','Tiefkühl','Backwaren','Getränke','Vorrat & Sonstiges'],KM={'Obst und Gemüse':0,Brot:5,'Fleisch und Fisch':3,'Tiefkühl':4},KF={milch:1,joghurt:1,skyr:1,quark:1,sahne:1,butter:1,ei:1,gouda:2,feta:2,parm:2,pute:2,haferd:6,sojad:6,osaft:6,apfels:6,cola:6};
const kat=f=>REG[KF[f]??KM[F[f].reg]??7];
function shopList(){const a={};for(let d=0;d<7;d++)for(let s=0;s<5;s++){const id=planId(d,s);if(id)scale(id,s).z.forEach(([f,g])=>a[f]=(a[f]||0)+g)}const o={};for(const f in a)(o[kat(f)]=o[kat(f)]||[]).push([f,a[f]]);return o}
const FL=['milch','sahne','haferd','sojad','osaft','apfels','cola','kokos'];
// Übliche Stück- und Dosengrößen in g, damit im Laden eine Anzahl dasteht (gerundet nach oben)
const STK={avocado:[160],paprika:[160],karotte:[80],zwiebel:[90],gurke:[400],tomate:[100],brokk:[500],kart:[120],suess:[300],salat:[300,'Kopf','Köpfe'],kidney:[250,'Dose','Dosen'],kicher:[250,'Dose','Dosen'],mais:[280,'Dose','Dosen'],thun:[110,'Dose','Dosen'],kokos:[400,'Dose','Dosen'],passata:[500,'Packung','Packungen'],lachs:[125,'Filet','Filets']};
const shopAmt=(f,g)=>{const s=STK[f.id],t=menge(f,g);if(!s)return t;const n=Math.ceil(g/s[0]-.05)||1;return`ca. ${nf(n)} ${n>1?s[2]||'Stück':s[1]||'Stück'} (${t})`};
const menge=(f,g)=>FL.includes(f.id)?g>=1000?`${nf(Math.ceil(g/50)*.05,2)} l`:`${nf(Math.ceil(g/10)*10)} ml`:f.u?`${nf(Math.ceil(g/f.por))} ${f.pn}${f.pn==='Scheibe'?'n':''}`:g>=1000?`${nf(Math.ceil(g/50)*.05,2)} kg`:`${nf(Math.ceil(g/10)*10)} g`;
// Zeilen: Plan-Zutaten (Haken in 'einkauf') und eigene Artikel (Doc 'liste': {id:{n,ok,ean,r}})
let ekAus=false;
function ekRows(){const o=shopList(),h=get('einkauf'),L=get('liste');return REG.flatMap(g=>[...(o[g]||[]).map(([f,x])=>({f,n:F[f].n,a:shopAmt(F[f],x),ok:!!h[f],r:g})).sort((a,b)=>a.n.localeCompare(b.n,'de')),...Object.keys(L).filter(i=>(REG.includes(L[i].r)?L[i].r:REG[7])===g).map(i=>({own:i,n:L[i].n,a:L[i].a,ean:L[i].ean,ok:!!L[i].ok,r:g}))])}
function rShop(){const l=ekRows(),d=l.filter(x=>x.ok).length,c=calc();
 $('ekinfo').textContent=!l.length?'Deine Liste ist leer.':d<l.length?`${d} von ${l.length} im Wagen`:'Alles im Wagen. Fertig!';$('ekbar').style.width=(l.length?d/l.length*100:0)+'%';$('ekaus').textContent=ekAus?'Erledigte anzeigen':'Erledigte ausblenden';$('ekaus').setAttribute('aria-pressed',ekAus);
 // Diagramm: Durchschnitt pro Tag aus allen Plan-Zutaten der Woche, Anteile nach Energie
 const w=[];for(let i=0;i<7;i++)for(let j=0;j<5;j++){const id=planId(i,j);if(id)w.push(scale(id,j))}const t=sum(w),M=[['Kohlenhydrate','c',4,'#dd9a17'],['Fett','f',9,'#4a86d8'],['Protein','p',4,'#d9483b']],E=M.reduce((a,m)=>a+t[m[1]]*m[2],0),U=2*Math.PI*46;let off=0;
 $('ekdia').innerHTML=!E?'<p>Sobald dein Essensplan Gerichte enthält, siehst du hier die Nährwerte.</p>':`<svg viewBox="0 0 124 124" role="img" aria-label="Im Schnitt ${nf(t.k/7)} Kilokalorien pro Tag"><circle cx="62" cy="62" r="46" fill="none" stroke="var(--field)" stroke-width="15"/>${M.map(m=>{const v=t[m[1]]*m[2]/E*U,h=`<circle cx="62" cy="62" r="46" fill="none" stroke="${m[3]}" stroke-width="15" stroke-dasharray="${Math.max(v-2,1)} ${U}" stroke-dashoffset="${-off}" transform="rotate(-90 62 62)"/>`;off+=v;return h}).join('')}<text x="62" y="64" text-anchor="middle" font-family="Gabarito,sans-serif" font-weight="700" font-size="23" fill="var(--ink)">${nf(t.k/7)}</text><text x="62" y="79" text-anchor="middle" font-size="12" fill="var(--ink)">kcal / Tag</text></svg><div>${M.map(m=>`<div class="z"><u style="background:${m[3]}"></u><span>${m[0]}</span><b>${nf(t[m[1]]/7)} g</b><div class="bar"><i style="width:${Math.min(100,t[m[1]]/7/c[m[1]]*100)}%;background:${m[3]}"></i></div></div>`).join('')}</div><p class="soft">Schnitt pro Tag aus deinem Essensplan. Volle Balken heißen: Tagesziel erreicht (${nf(c.k)} kcal). Ganze Woche: ${nf(t.k)} kcal. Eigene Artikel zählen nicht mit.</p>`;
 $('shop').innerHTML=REG.map((g,i)=>`<section aria-label="${esc(g)}"><h3>${esc(g)}</h3>${l.filter(x=>x.r===g&&!(ekAus&&x.ok)).map(x=>`<div class="zl"><label class="chk"><input type="checkbox" ${x.own?`data-own="${x.own}"`:`data-chk="${x.f}"`} ${x.ok?'checked':''}><span>${esc(x.n.replace(' %','\u00a0%'))}${x.a?`<small>${esc(x.a).replace(/ \((.*)\)$/,' <em>$1</em>')}</small>`:''}</span></label>${x.ean?`<button data-info="${esc(x.ean)}" aria-label="Zutaten von ${esc(x.n)}" style="font-size:13px;text-decoration:underline">Info</button>`:''}${x.own?`<button class="weg" data-ownweg="${x.own}" aria-label="${esc(x.n)} löschen">×</button>`:''}</div>`).join('')||'<p class="soft" style="padding:8px 0;text-align:center">Nichts offen</p>'}</section>`).join('')}
function rW(){
 const p=prof(),c=calc(),w=weights(),left=Math.max(0,p.ziel-c.w),t=trend();
 $('wtitle').textContent=left?`Noch ${nf(left,1)} kg bis ${nf(p.ziel,1)} kg`:'Ziel erreicht';
 const wk=c.plus?left*7700/(c.plus*7):0;$('wsub').textContent=left?`Rechnerisch etwa ${Math.round(wk/4.35)} Monate bei +${c.plus} kcal am Tag. In der Praxis dauert es oft länger.`:'Dein Plan steht jetzt auf Gewicht halten.';
 if(!$('wdate').value)$('wdate').value=today();
 $('trend').innerHTML=t===null?'<p>Sobald du vier Werte über mindestens zwölf Tage hast, siehst du hier deinen Wochentrend und ob du mehr oder weniger essen solltest.</p>':(()=>{let m,v=0;if(!left)m='Du bist am Ziel. Halte dein Gewicht.';else if(t<.2){m='Das ist wenig. 150 kcal mehr am Tag würden helfen.';v=150}else if(t>.5){m='Das ist schnell, dabei wächst meist mehr Fett mit. 150 kcal weniger am Tag wären sinnvoll.';v=-150}else m='Das liegt im sinnvollen Bereich. Weiter so.';if(Math.abs(p.korr+v)>450)v=0;return`<h2>${t>=0?'+':''}${nf(t,2)} kg pro Woche</h2><p style="margin:4px 0 10px">${m}</p>${v&&!(p.kd>add(today(),-14))?`<button class="main" data-korr="${v}">Ziel um ${v>0?'+':'−'}150 kcal anpassen</button>`:v?'<p class="soft">Dein Ziel wurde vor Kurzem angepasst. Warte zwei Wochen ab, bevor du wieder änderst.</p>':''}`})();
 $('steps').innerHTML=[1,2,3,4].map(i=>{const a=p.start+(p.ziel-p.start)*(i-1)/4,b=p.start+(p.ziel-p.start)*i/4,q=Math.max(0,Math.min(1,(c.w-a)/(b-a||1)));return`<div class="step"><b>${nf(b,1)} kg</b><div class="bar"><i style="width:${q*100}%"></i></div><span class="soft">${q>=1?'geschafft':q>0?nf(b-c.w,1)+' kg fehlen':'offen'}</span></div>`}).join('');
 $('wlist').innerHTML=w.length?w.slice().reverse().slice(0,30).map(([d,v])=>`<div class="row"><span class="grow">${dt(d).toLocaleDateString(LOC,{day:'numeric',month:'long',year:'numeric'})}</span><b>${nf(v,1)} kg</b><button class="ico" data-wdel="${esc(d)}" aria-label="Eintrag löschen">×</button></div>`).join(''):'<p class="soft">Noch keine Einträge. Trag oben dein heutiges Gewicht ein.</p>';
 draw();
}
function draw(){const sv=$('chart'),W=sv.clientWidth;if(!W)return;const p=prof(),w=weights(),H=230,l=38,b=26,pts=w.length?w:[[today(),p.start]],x0=dt(pts[0][0])/864e5,x1=Math.max(x0+28,dt(pts[pts.length-1][0])/864e5),lo=Math.floor(Math.min(p.start,...pts.map(e=>e[1]))-1),hi=Math.ceil(Math.max(p.ziel,...pts.map(e=>e[1]))+1),X=d=>l+8+(d-x0)/(x1-x0)*(W-l-24),Y=v=>12+(hi-v)/(hi-lo)*(H-b-20),P=pts.map(e=>[X(dt(e[0])/864e5),Y(e[1])]),day=d=>new Date(d*864e5).toLocaleDateString(LOC,{day:'numeric',month:'short'});
 sv.innerHTML=[p.start,(p.start+p.ziel)/2].map(v=>`<path d="M${l} ${Y(v)}H${W}" stroke="var(--ink)" opacity=".2"/><text x="0" y="${Y(v)+5}" font-size="14" fill="var(--ink)">${nf(v,1)}</text>`).join('')+`<path d="M${l} ${Y(p.ziel)}H${W}" stroke="var(--red)" stroke-width="2.5" stroke-dasharray="7 6"/><text x="0" y="${Y(p.ziel)+5}" font-size="14" font-weight="700" fill="var(--ink)">${nf(p.ziel,1)}</text><text x="${W-4}" y="${Y(p.ziel)+20}" text-anchor="end" font-size="14" fill="var(--ink)">Ziel</text><polyline points="${P.map(q=>q.join()).join(' ')}" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/>${P.map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="5" fill="var(--ink)"/>`).join('')}<text x="${l+4}" y="${H-4}" font-size="14" fill="var(--ink)">${day(x0)}</text><text x="${W-4}" y="${H-4}" text-anchor="end" font-size="14" fill="var(--ink)">${day(x1)}</text>`}
const ro=new ResizeObserver(()=>view()==='gewicht'&&draw());ro.observe($('chart'));
const FCOLS={gelb:'#ffc933',minze:'#8fe0b8',himmel:'#8fd0ff',koralle:'#ffa48f',flieder:'#d3b5ff'};
$('farben').innerHTML=FARB.map(([k,n])=>`<label><input type="radio" name="farbe" id="f-${k}" value="${k}"><span><i class="farbp" style="background:${FCOLS[k]}"></i>${n}</span></label>`).join('');
$('excl').innerHTML=EX.map(([k,n])=>`<label><input type="checkbox" id="x-${k}"><span>${n}</span></label>`).join('');
const PF=['start','ziel','cm','alter','sex','pal','plus','meals'];
function rP(){const p=prof(),c=calc();$('ptitle').textContent=p.ok?(p.name?p.name+', dein Kalorienziel':'Dein Kalorienziel'):'Willkommen';const nw=Object.keys(p.no||{}).filter(k=>R[k]);$('hidden').innerHTML=nw.length?`<h2>Ausgeblendete Rezepte</h2><p style="margin:4px 0 10px">${nw.map(k=>R[k].n).join(', ')}</p><button id="unhide">Alle wieder einblenden</button>`:'';
 $('calc').innerHTML=!p.ok?'<p>Trag unten deine Werte ein. Daraus entstehen dein Kalorienziel und dein Essensplan zum Zunehmen. Deine Einträge bleiben auf diesem Gerät.</p>':`<div class="big" style="font-size:50px;font-weight:700">${nf(c.k)} kcal</div><p>Bedarf ${nf(c.need)} kcal${c.plus?` + ${c.plus} Überschuss`:', Gewicht halten'}${p.korr?` ${p.korr>0?'+':'−'} ${Math.abs(p.korr)} Anpassung`:''}, bei ${nf(c.w,1)} kg</p><div class="mac" style="margin-top:12px"><div><span>Protein</span><b>${c.p} g</b></div><div><span>Kohlenhydrate</span><b>${c.c} g</b></div><div><span>Fett</span><b>${c.f} g</b></div></div>${p.korr?'<button id="korr0" style="margin-top:12px">Anpassung zurücksetzen</button>':''}`;
 if(!formDirty){PF.forEach(k=>$('p-'+k).value=!p.ok&&k!=='plus'&&k!=='meals'?'':typeof p[k]==='number'&&!['pal','plus','meals'].includes(k)?kgs(p[k]):p[k]);EX.forEach(([k])=>$('x-'+k).checked=p.ex.includes(k));}
}
// ---------- Dialoge ----------
const dlg=$('dlg');let toastT;
// ---------- Scanner ----------
let stream=null,scanNo=0,zx=null;
function stopScan(){scanNo++;if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}}
function loadZx(){return zx||(zx=new Promise((ok,no)=>{const e=document.createElement('script');e.src='scanner/zxing.js';e.onload=()=>{ZXingWASM.prepareZXingModule({overrides:{locateFile:(p,x)=>p.endsWith('.wasm')?new URL('scanner/zxing_reader.wasm',document.baseURI).href:x+p}});ok()};e.onerror=no;document.head.append(e)}).catch(e=>{zx=null;throw e}))}
const ROPT={formats:['EAN13','EAN8','UPCA','QRCode','DataMatrix'],tryHarder:true,maxNumberOfSymbols:3};
// Artikelnummer aus Strichcode oder GS1-QR-Code, mit Prüfziffer. Adressen in QR-Codes werden nie geöffnet.
function gtin(t){t=String(t).replace(/[\s\u001d()]/g,'');const m=t.match(/\/01\/(\d{8,14})(?:[/?#]|$)/)||t.match(/^01(\d{14})/)||t.match(/^(\d{8}|\d{12,14})$/);if(!m)return null;const d=m[1],z=[...d].reverse().map(Number);if(z.slice(1).reduce((a,x,i)=>a+x*(i%2?1:3),z[0])%10||!+d)return null;const n=d.replace(/^0+/,'');return n.length<=8?n.padStart(8,'0'):n.padStart(13,'0')}
const spur=f=>EX.filter(([k])=>(f.spk||'').includes(k)&&!(f.al||'').includes(k)&&prof().ex.includes(k)).map(x=>x[1]);
const warn=f=>{const a=EX.filter(([k])=>(f.al||'').includes(k)&&prof().ex.includes(k)).map(x=>x[1]);return(a.length?`<p role="alert" style="color:var(--red);font-weight:700;margin-top:10px">Achtung, enthält laut Datenbank: ${a.join(', ')}</p>`:'')+(spur(f).length?`<p role="alert" style="color:var(--red);font-weight:700;margin-top:10px">Achtung, kann Spuren enthalten: ${spur(f).join(', ')}</p>`:'')+(f.off?'<p class="soft" style="margin-top:8px">Daten von Open Food Facts, von Nutzern gepflegt. Vergleiche sie mit der Packung, vor allem bei Allergien.</p>':'')};
async function scanDlg(s){
 show(s==='x'?'Produkt scannen':SL.find(x=>x[0]===s)[1]+': Code scannen',`<video id="cam" playsinline muted autoplay style="width:100%;height:230px;object-fit:cover;border-radius:14px;background:#1d0d23"></video><p id="sst" role="status" style="margin:10px 0">Kamera startet. Erlaube bitte den Zugriff.</p><input type="file" id="spic" accept="image/*" hidden><button id="spb">Foto vom Code nehmen</button><form id="sman" style="margin-top:14px"><label>Oder Nummer unter dem Code eintippen<input id="snum" inputmode="numeric" autocomplete="off"></label><button class="main" style="margin-top:10px">Suchen</button></form>`);
 const no=scanNo,on=()=>no===scanNo&&dlg.open,say2=t=>{if(on())$('sst').textContent=t};let last='';
 const found=(l,sure)=>{for(const x of l){const g=gtin(x.text);if(g){if(sure||g===last){lookup(s,g);return true}last=g;return false}}if(l.length)say2('Dieser Code enthält keine Produktnummer. Nimm den Strichcode auf der Packung.');return false};
 $('spb').onclick=()=>$('spic').click();
 $('spic').onchange=async e=>{const f=e.target.files[0];if(!f)return;if(!/^image\/(jpeg|png|webp|heic|heif|gif)$/i.test(f.type)||f.size>15e6)return say2('Bitte nimm ein normales Foto mit höchstens 15 MB.');say2('Foto wird gelesen.');try{await loadZx();const l=await ZXingWASM.readBarcodes(f,ROPT);if(on()&&!found(l,true)&&!l.length)say2('Auf dem Foto war kein Code zu erkennen. Geh näher heran und achte auf gutes Licht.')}catch{say2('Das Foto konnte nicht gelesen werden. Tippe die Nummer ein.')}if($('spic'))$('spic').value=''};
 $('sman').onsubmit=e=>{e.preventDefault();const g=gtin($('snum').value);if(!g)return say2('Diese Nummer stimmt nicht. Prüfe bitte alle Ziffern.');lookup(s,g)};
 if(!navigator.mediaDevices?.getUserMedia)return say2('Die Kamera ist hier nicht verfügbar. Nimm ein Foto oder tippe die Nummer ein.');
 let st;try{st=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:720}}})}catch(e){return say2(e&&e.name==='NotAllowedError'?'Kein Kamerazugriff. Erlaube ihn in den Einstellungen, nimm ein Foto oder tippe die Nummer ein.':'Die Kamera lässt sich nicht starten. Nimm ein Foto oder tippe die Nummer ein.')}
 if(!on())return st.getTracks().forEach(t=>t.stop());
 stream=st;const v=$('cam');v.srcObject=st;try{await v.play()}catch{}
 try{await loadZx()}catch{return say2('Der Scanner konnte nicht geladen werden. Prüfe deine Verbindung oder tippe die Nummer ein.')}
 say2('Halte den Strichcode oder QR-Code ruhig ins Bild.');
 const c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true});let bad=0;
 while(on()){if(v.videoWidth&&v.readyState>1){const q=Math.min(1,1280/v.videoWidth);c.width=v.videoWidth*q;c.height=v.videoHeight*q;x.drawImage(v,0,0,c.width,c.height);
   try{const l=await ZXingWASM.readBarcodes(x.getImageData(0,0,c.width,c.height),ROPT);if(!on())return;if(found(l))return;bad=0}catch{if(++bad>5)return say2('Der Scanner läuft hier nicht. Tippe die Nummer ein.')}}
  await new Promise(r=>setTimeout(r,120))}
}
const AL={milk:'m',gluten:'g',nuts:'n',peanuts:'n',eggs:'e',fish:'f',soybeans:'o'};
const ALN={milk:'Milch',gluten:'Gluten',nuts:'Schalenfrüchte (Nüsse)',peanuts:'Erdnüsse',eggs:'Ei',fish:'Fisch',soybeans:'Soja',celery:'Sellerie',mustard:'Senf','sesame-seeds':'Sesam',crustaceans:'Krebstiere',molluscs:'Weichtiere',lupin:'Lupinen','sulphur-dioxide-and-sulphites':'Schwefeldioxid und Sulfite'},PROD={};
// Lädt ein Produkt. Ergebnis: Objekt, null (nicht gefunden) oder 'err'
async function prodGet(g){if(PROD[g])return PROD[g];const ac=new AbortController(),t=setTimeout(()=>ac.abort(),12000);let p=null;
 try{const r=await fetch('https://world.openfoodfacts.org/api/v2/product/'+g+'.json?fields=product_name,product_name_de,brands,quantity,serving_quantity,nutriments,allergens_tags,traces_tags,ingredients_text,ingredients_text_de,additives_tags,nutriscore_grade',{signal:ac.signal,credentials:'omit',referrerPolicy:'no-referrer'});if(r.ok){const j=await r.json();p=j.status===1&&j.product||null}else if(r.status!==404)return'err'}catch{return'err'}finally{clearTimeout(t)}
 if(!p)return null;
 const N=p.nutriments||{},n=(k,m)=>{const v=N[k]==null||N[k]===''?NaN:Number(N[k]);return v>=0&&v<=m?Math.round(v*100)/100:undefined},r1=v=>v===undefined?v:Math.round(v*10)/10,kj=n('energy_100g',3800),str=v=>typeof v==='string'?v.trim():'',arr=v=>Array.isArray(v)?v.map(String):[],nm=str(p.product_name_de)||str(p.product_name),br=str(p.brands).split(',')[0].trim(),sv=Number(p.serving_quantity);
 // Kennungen wie en:milk, auch aus fehlerhaft zusammengeklebten Einträgen
 const tags=v=>[...new Set(arr(v).flatMap(x=>/^[a-z]{2}:[^\u0000-\u001f]+$/.test(x)?[x.slice(3)]:(x.match(/[a-z][a-z-]{2,}/g)||[])))].filter(x=>x!=='none'),A=tags(p.allergens_tags),S=tags(p.traces_tags).filter(x=>!A.includes(x)),cod=l=>[...new Set(l.map(x=>AL[x]).filter(Boolean))].join(''),lab=l=>l.map(x=>(ALN[x]||x.replace(/-/g,' ')).slice(0,40));
 const de=str(p.ingredients_text_de),zu=(de||str(p.ingredients_text)).replace(/<[^>]*>|_/g,'').replace(/\s+/g,' ');
 return PROD[g]={f:{ean:g,off:1,n:(nm&&br&&!nm.toLowerCase().includes(br.toLowerCase())?nm+' ('+br+')':nm||br).slice(0,60),k:r1(n('energy-kcal_100g',900))??(kj==null?undefined:Math.round(kj/4.184)),p:r1(n('proteins_100g',100)),c:r1(n('carbohydrates_100g',100)),f:r1(n('fat_100g',100)),por:sv>0&&sv<=1000?Math.round(sv*10)/10:100,pn:sv>0&&sv<=1000?'Portion':'100 g',t:'',al:cod(A),spk:cod(S)},zu,fremd:!de&&!!zu,als:lab(A),sp:lab(S),zs:arr(p.additives_tags).map(x=>x.split(':').pop()).filter(x=>/^e\d{3,4}[a-z]*$/.test(x)).map(x=>'E'+x.slice(1)),men:str(p.quantity).slice(0,30),ns:/^[a-e]$/.test(p.nutriscore_grade)?p.nutriscore_grade.toUpperCase():'',zucker:n('sugars_100g',100),ges:n('saturated-fat_100g',100),salz:n('salt_100g',100)}}
const zutHtml=x=>`<h3 style="margin-top:16px">Zutaten</h3><p style="margin-top:4px;overflow-wrap:anywhere">${x.zu?esc(x.zu):'In der Datenbank stehen keine Zutaten. Schau bitte auf die Packung.'}</p>${x.zu?`<p class="soft" style="margin-top:4px">${x.fremd?'Die Zutaten gibt es dort nur in einer anderen Sprache. ':''}Die Zutat mit dem größten Anteil steht zuerst.</p>`:''}<h3 style="margin-top:16px">Allergene</h3><p style="margin-top:4px">${x.als.length?'<b>'+esc(x.als.join(', '))+'</b>':'Keine Angabe. Das heißt nicht, dass keine enthalten sind.'}</p>${x.sp.length?`<p style="margin-top:4px">Kann Spuren enthalten: ${esc(x.sp.join(', '))}</p>`:''}${x.zs.length?`<h3 style="margin-top:16px">Zusatzstoffe</h3><p style="margin-top:4px">${x.zs.join(', ')}</p>`:''}`;
async function infoDlg(g){show('Produkt suchen','<p role="status">Einen Moment, ich schaue nach.</p>');const no=scanNo,x=await prodGet(g);if(no!==scanNo||!dlg.open)return;
 const B='<button data-scan="x" style="width:100%;margin-top:10px">Nächstes Produkt scannen</button>';
 if(!x||x==='err')return show(x?'Keine Verbindung':'Nicht gefunden',`<p>${x?'Die Produktdatenbank ist gerade nicht erreichbar. Versuch es gleich noch einmal.':'Dieses Produkt steht nicht in der Datenbank. Die Zutaten findest du auf der Packung.'}</p><p class="soft">Nummer: ${g}</p>`+B);
 const f=x.f,w=(l,v,e,c)=>v===undefined?'':`<span class="${c||''}">${l}</span><b>${nf(v,e==='g'?2:0)} ${e}</b>`,W=w('Kalorien',f.k,'kcal')+w('Protein',f.p,'g')+w('Kohlenhydrate',f.c,'g')+w('davon Zucker',x.zucker,'g','ein')+w('Fett',f.f,'g')+w('davon gesättigt',x.ges,'g','ein')+w('Salz',x.salz,'g'),n=f.n||'Produkt '+g;
 show(n,`${x.men?`<p class="soft">${esc(x.men)}</p>`:''}${warn({...f,off:0})}${zutHtml(x)}<h3 style="margin-top:16px">Pro 100 g oder 100 ml</h3>${W?`<div class="werte">${W}</div>`:'<p>Keine Angabe</p>'}${x.ns?`<p style="margin-top:12px">Nutri-Score: <b>${x.ns}</b></p>`:''}<label style="margin-top:18px">Bereich auf der Liste<select id="ekr">${REG.map((g,i)=>`<option value="${i}" ${i===7?'selected':''}>${esc(g)}</option>`).join('')}</select></label><button class="main" id="ekp" style="width:100%;margin-top:10px">Auf die Einkaufsliste</button>${B}<p class="soft" style="margin-top:14px">Daten von Open Food Facts, von Nutzern gepflegt. Rezepturen ändern sich, bei Allergien zählt immer die Packung.</p>`);
 $('ekp').onclick=()=>{if(Object.values(get('liste')).some(y=>!y.ok&&y.ean===g))return toast('Steht schon auf deiner Liste.');const q=REG[$('ekr').value];dlg.close();ekAdd(n,g,q)}}
async function lookup(s,g){
 if(s==='x')return infoDlg(g);
 const mine=allFood().find(f=>f.ean===g);if(mine)return amtDlg(s,mine);
 show('Produkt suchen','<p role="status">Einen Moment, ich schaue nach.</p>');const no=scanNo,x=await prodGet(g);if(no!==scanNo||!dlg.open)return;
 if(!x||x==='err')return ownDlg(s,{ean:g},x?'Die Produktdatenbank ist gerade nicht erreichbar. Trag die Werte von der Packung ein, dann kennt die App das Produkt beim nächsten Mal.':'Dieses Produkt steht nicht in der Datenbank. Trag die Werte von der Packung ein, dann kennt die App es beim nächsten Mal.');
 const f={...x.f};
 if(!f.n||[f.k,f.p,f.c,f.f].some(v=>v===undefined))return ownDlg(s,f,'In der Datenbank fehlen Angaben. Ergänze sie bitte von der Packung.');
 const id='e'+g;change('eigene',d=>{d[id]=f});amtDlg(s,{...f,id,own:1});
}
function ownDlg(s,f,msg){const v=x=>x==null?'':esc(String(x).replace('.',','));
 show(f.id?'Nährwerte korrigieren':'Produkt anlegen',`<p>${msg}</p>${warn(f)}<form id="own2" style="margin-top:12px"><label>Name<input id="o2n" maxlength="60" autocomplete="off" value="${esc(f.n||'')}"></label><div class="row" style="margin:10px 0"><label class="grow">kcal<input id="o2k" inputmode="decimal" value="${v(f.k)}"></label><label class="grow">Protein (g)<input id="o2p" inputmode="decimal" value="${v(f.p)}"></label></div><div class="row"><label class="grow">Kohlenhydrate (g)<input id="o2c" inputmode="decimal" value="${v(f.c)}"></label><label class="grow">Fett (g)<input id="o2f" inputmode="decimal" value="${v(f.f)}"></label></div><p class="soft" style="margin:8px 0">Alles pro 100 g oder 100 ml, kcal statt kJ.</p><button class="main">Speichern und weiter</button><p id="o2e" role="alert" style="color:var(--red);font-weight:600"></p></form>`);
 $('own2').onsubmit=e=>{e.preventDefault();const o={por:100,pn:'100 g',t:'',...f,n:$('o2n').value.trim()};for(const k of'kpcf')o[k]=num($('o2'+k).value);if(!o.n||!(o.k>=0&&o.k<=900)||[o.p,o.c,o.f].some(x=>!(x>=0&&x<=100)))return $('o2e').textContent='Bitte fülle alle Felder mit Werten pro 100 g aus. Null ist erlaubt.';const id=f.id||'e'+(f.ean||uid());delete o.id;delete o.own;change('eigene',d=>{d[id]=o});amtDlg(s,{...o,id,own:1})}}

function toast(t,undo){clearTimeout(toastT);$('toast').textContent=t;if(undo){const b=document.createElement('button');b.textContent='Rückgängig';b.onclick=()=>{undo();$('toast').hidden=true};$('toast').append(b)}$('toast').hidden=false;toastT=setTimeout(()=>$('toast').hidden=true,5000)}
function log(es,t){const dn=dayDoc(),ids=es.map(e=>e.id);change(dn,d=>{d.e=[...(d.e||[]).filter(x=>!ids.includes(x.id)),...es]});toast(t,()=>change(dn,d=>{d.e=(d.e||[]).filter(e=>!ids.includes(e.id))}))}
const allFood=()=>[...Object.entries(get('eigene')).map(([id,f])=>({...f,id,own:1})),...Object.values(F)];
function show(t,h){stopScan();$('dclose').hidden=zu;$('dt').textContent=t;$('dbody').innerHTML=h;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
const PWF=(n,neu)=>`<label${neu?' style="margin-top:10px"':' hidden'}>Name<input id="pnn" name="username" maxlength="30" autocomplete="username" value="${esc(n)}"></label>`;
const PW2=`<label style="margin-top:10px">Passwort (mindestens 8 Zeichen)<input id="pw1" type="password" autocomplete="new-password"></label><label style="margin-top:10px">Passwort wiederholen<input id="pw2" type="password" autocomplete="new-password"></label><p class="soft" style="margin-top:8px">Merke es dir gut. Ohne Passwort kann niemand die Daten wiederherstellen, auch nicht der Betreiber der App.</p>`,PWE='<p id="pne" role="alert" style="color:var(--red);font-weight:600"></p>';
const schwach=(a,n)=>{const t=a.toLowerCase(),o=t.replace(/\d/g,'');return new Set(t).size<4||'01234567890123456789'.includes(t)||'98765432109876543210'.includes(t)||['password','passwort','qwertz','qwerty','qwertzui','qwertzuiop','asdfghjk','iloveyou','hallo','hallohallo','geheim','schatz','aufbau'].includes(o)||!!n&&o===n.trim().toLowerCase()};
// Nach 5 Fehlversuchen steigt die Wartezeit: 30 s, 1 min, 2 min ... höchstens 15 min. Außerdem ein Protokoll je Konto.
const lsj=(k,v)=>{try{if(v===undefined){const o=JSON.parse(localStorage.getItem(k)||'{}');return o&&typeof o==='object'?o:{}}localStorage.setItem(k,JSON.stringify(v))}catch{return{}}};
const warteS=()=>Math.min(900,Math.max(0,Math.ceil(((+lsj('aufbau-sperre').bis||0)-Date.now())/1000)));
function fehl(i){const q=lsj('aufbau-sperre'),n=(+q.n||0)+1;lsj('aufbau-sperre',{n,bis:n>=5?Date.now()+Math.min(900,30*2**Math.min(n-5,5))*1000:0});if(i){const l=lsj('aufbau-log');l[i]={...l[i],f:((l[i]||{}).f||0)+1};lsj('aufbau-log',l)}}
let logInfo={};
function drin(i,kurz){lsj('aufbau-sperre',{});const l=lsj('aufbau-log'),v=l[i]||{};logInfo={l:v.l,f:v.f||0};l[i]={l:Date.now(),f:0};lsj('aufbau-log',l);if(v.f)toast(`Seit deiner letzten Anmeldung: ${v.f} falsche Passwort-${v.f>1?'Versuche':'Versuch'}. Warst du das nicht, ändere dein Passwort.`);else if(kurz)toast('Dein Passwort ist recht kurz. In den Einstellungen kannst du ein längeres festlegen.')}
const pwOk=()=>{const a=$('pw1').value,t=!window.crypto?.subtle?'Dieser Browser unterstützt keine Verschlüsselung.':[...a].length<8?'Das Passwort braucht mindestens 8 Zeichen.':schwach(a,$('pnn')?.value)?'Dieses Passwort ist zu leicht zu erraten. Nimm zum Beispiel drei zufällige Wörter.':a!==$('pw2').value?'Die Passwörter sind nicht gleich.':'';$('pne').textContent=t;return!t};
const wait=f=>{const b=f.querySelector('button.main');b.disabled=true;$('pne').textContent='Einen Moment.';return()=>{b.disabled=false}};
const alt=()=>P.l.filter(i=>!pz(i)&&Object.keys(pload(i)).length),nameOk=(n,i)=>{const t=!n?'Bitte gib einen Namen ein.':plist().some(x=>x.i!==i&&(x.z||alt().includes(x.i))&&x.n.toLowerCase()===n.toLowerCase())?'Diesen Namen gibt es schon.':'';if(t&&$('pne'))$('pne').textContent=t;return t};
const HIN='<p class="soft" style="margin-top:12px">Dein Konto gilt nur auf diesem Gerät. Die Daten liegen verschlüsselt hier und auf keinem Server.</p>';
function profDlg(m){if(!zu){if(dlg.open)dlg.close();return go('einstellungen')}const a=alt(),k=P.l.some(pz);if(m==='neu'||!m&&!k&&!a.length)return neuDlg(k||a.length);if(!m&&!k&&a.length===1)return schutzDlg(a[0]);
 const last=plist().find(x=>x.i===P.akt&&x.z);
 show('Anmelden',(k?`<form id="pauf"><label>Name oder E-Mail<input id="pnn" name="username" maxlength="100" autocomplete="username" value="${last?esc(last.n):''}"></label><label style="margin-top:10px">Passwort<input id="pw0" type="password" autocomplete="current-password"></label><button class="main" style="width:100%;margin-top:14px">Anmelden</button>${PWE}</form>`:'')+a.map(i=>`<button data-schutz="${i}" style="width:100%;margin-top:10px">${esc(plist().find(x=>x.i===i).n)}: Passwort festlegen</button>`).join('')+`<button data-neu="1" style="width:100%;margin-top:10px">Neues Konto erstellen</button>${k?'<details><summary>Passwort vergessen?</summary><p>Ohne Passwort lassen sich die Daten nicht öffnen. Du kannst das Konto mit dem oben eingetragenen Namen nur löschen und neu anlegen.</p><button data-vergessen="1" style="margin-top:10px">Konto löschen</button></details>':''}`+HIN);
 if(k)$('pauf').onsubmit=async e=>{e.preventDefault();const ws=warteS();if(ws)return $('pne').textContent=`Zu viele Fehlversuche. Bitte warte noch ${ws>90?Math.ceil(ws/60)+' Minuten':ws+' Sekunden'}.`;const n=$('pnn').value,pw=$('pw0').value,no=scanNo,fin=wait(e.target);try{await chain;const x=await finde(n),z=x?JSON.parse(pz(x.i)):{s:b64(new Uint8Array(16)),it:ITER},s=unb(z.s),key2=await derive(pw,s,z.it);if(!x)throw 0;const d=await dec(key2,z);if(no!==scanNo)return;openProf(x.i,d,key2,s);drin(x.i,[...pw].length<8)}catch{if(no!==scanNo)return;fehl((await finde(n))?.i);fin();$('pw0').value='';$('pne').textContent='Name oder Passwort stimmt nicht.'}}}
function neuDlg(back){show('Konto erstellen',`<form id="pneu">${PWF('',true)}${PW2}<div class="row" style="margin-top:12px"><button class="main grow">Konto erstellen</button>${back?'<button type="button" data-profile="1">Zurück</button>':''}</div>${PWE}</form>`+HIN);
 $('pneu').onsubmit=async e=>{e.preventDefault();const n=$('pnn').value.trim().slice(0,30);if(nameOk(n)||!pwOk())return;const pw=$('pw1').value,no=scanNo,fin=wait(e.target);
  try{await chain;const s=crypto.getRandomValues(new Uint8Array(16)),k=await derive(pw,s),d={profil:{name:n}},t=await enc(k,s,JSON.stringify(d)),i='p'+uid();if(no!==scanNo)return;localStorage.setItem(zkey(i),t);const a=alt();P.l=[...P.l.filter(x=>pz(x)||a.includes(x)),i];openProf(i,d,k,s);drin(i)}catch{fin();if($('pne'))$('pne').textContent='Das Konto konnte nicht gespeichert werden.'}}}
function schutzDlg(i){const d=pload(i);show('Konto einrichten',`<p>Ab jetzt braucht jeder ein Konto. Deine bisherigen Einträge bleiben erhalten.</p><form id="pneu">${PWF((d.profil||{}).name||'',true)}${PW2}<button class="main" style="width:100%;margin-top:12px">Speichern und öffnen</button>${PWE}</form>${P.l.some(pz)||alt().length>1?'<button class="link" data-profile="1">Zurück</button>':''}`+HIN);
 $('pneu').onsubmit=async e=>{e.preventDefault();const n=$('pnn').value.trim().slice(0,30);if(nameOk(n,i)||!pwOk())return;const pw=$('pw1').value,no=scanNo,fin=wait(e.target);
  try{await chain;d.profil={...d.profil,name:n};const s=crypto.getRandomValues(new Uint8Array(16)),k=await derive(pw,s),t=JSON.stringify(d),c=await enc(k,s,t);if(JSON.stringify(await dec(k,JSON.parse(c)))!==t)throw 0;if(no!==scanNo)return;localStorage.setItem(zkey(i),c);localStorage.removeItem(pkey(i));openProf(i,d,k,s);drin(i)}catch{fin();if($('pne'))$('pne').textContent='Das Konto konnte nicht gespeichert werden.'}}}
// ---------- Einstellungen ----------
// Sprache, Modus und Schriftgröße gelten auch auf der Anmeldeseite, deshalb zusätzlich in 'aufbau-ui'
function ui(){const p=zu?{}:prof(),d=lsj('aufbau-ui'),sp=p.sprache||d.s||'de',mo=p.design||d.d||'auto',gr=p.gross??d.g??0,H=document.documentElement;if(mo==='light'||mo==='dark')H.dataset.theme=mo;else delete H.dataset.theme;if(+gr)H.dataset.gross='1';else delete H.dataset.gross;sprache(sp==='en'?'en':'de');if(!zu&&(d.s!==sp||d.d!==mo||+d.g!==+gr))lsj('aufbau-ui',{s:sp,d:mo,g:+gr})}
let lang='de',EN=null,obs=null;const orig=new WeakMap();
// Englisch: übersetzt sichtbare Texte über die Wortliste in lang-en.js
function uebers(t){const k=t.trim();if(!k||!EN)return t;const v=EN(k);return v===k?t:t.replace(k,()=>v)}
function trNode(n){if(n.nodeType===3){if(n.parentNode&&/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName))return;const v=uebers(n.data);if(v!==n.data){orig.set(n,{d:n.data,v});n.data=v}return}if(n.nodeType!==1)return;for(const a of['placeholder','aria-label'])if(n.hasAttribute(a)){const o=n.getAttribute(a),v=uebers(o);if(v!==o){const q=orig.get(n)||{};q[a]=o;orig.set(n,q);n.setAttribute(a,v)}}n.childNodes.forEach(trNode)}
function zurueck(n){const o=orig.get(n);if(o){if(n.nodeType===3){if(n.data===o.v)n.data=o.d}else for(const a in o)n.setAttribute(a,o[a]);orig.delete(n)}n.childNodes.forEach(zurueck)}
let ladeEN=null;
function sprache(l){if(l===lang)return;lang=l;document.documentElement.lang=l;LOC=l==='en'?'en-GB':'de-DE';if(obs){obs.disconnect();obs=null}
 if(l==='de'){EN=null;zurueck(document.body);return void queueMicrotask(render)}
 (ladeEN||(ladeEN=new Promise((ok,no)=>{const e=document.createElement('script');e.src='lang-en.js?v=14';e.onload=ok;e.onerror=no;document.head.append(e)}))).then(()=>{if(lang!=='en')return;EN=window.aufbauEN;trNode(document.body);obs=new MutationObserver(m=>{for(const x of m){if(x.type==='characterData')trNode(x.target);else if(x.type==='attributes')trNode(x.target);else x.addedNodes.forEach(trNode)}});obs.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['placeholder','aria-label']});render()},()=>{ladeEN=null;lang='de';LOC='de-DE';toast('Englisch konnte nicht geladen werden. Prüfe deine Verbindung.')})}
let eDirty=false;
function rE(){const p=prof(),ch=(n,v)=>{const q=document.querySelector(`[name=${n}][value="${v}"]`);if(q)q.checked=true};$('ewer').textContent='Angemeldet als '+(p.name||'');if(!eDirty){$('e-name').value=p.name;$('e-mail').value=p.mail||''}
 $('elog').textContent=logInfo.l?`Letzte Anmeldung davor: ${new Date(logInfo.l).toLocaleString(LOC,{dateStyle:'medium',timeStyle:'short'})}. Falsche Versuche seitdem: ${+logInfo.f}`:'Dein Passwort wird nirgends gespeichert. Deine Daten sind damit verschlüsselt.';
 $('e-sperre').value=[2,10,30].includes(p.sperre)?p.sperre:2;ch('sprache',lang);ch('design',p.design||lsj('aufbau-ui').d||'auto');ch('farbe',p.farbe);ch('gross',+(p.gross??lsj('aufbau-ui').g??0))}
async function mailHash(m,s){s=s||crypto.getRandomValues(new Uint8Array(12));const a=new TextEncoder().encode(m.trim().toLowerCase()),q=new Uint8Array(s.length+a.length);q.set(s);q.set(a,s.length);return b64(s)+'.'+b64(await crypto.subtle.digest('SHA-256',q))}
// Konto über Name oder E-Mail finden. Die E-Mail steht unverschlüsselt nur als Prüfsumme in der Kontoliste.
async function finde(t,ohne){t=t.trim().toLowerCase();const l=plist().filter(x=>x.z&&x.i!==ohne),x=l.find(x=>x.n.toLowerCase()===t);if(x||!t.includes('@'))return x;for(const y of l){const e=(P.m[y.i]||{}).e;if(e&&await mailHash(t,unb(e.split('.')[0]))===e)return y}}
$('eform').oninput=()=>{eDirty=true};
$('eform').onsubmit=async e=>{e.preventDefault();const n=$('e-name').value.trim().slice(0,30),m=$('e-mail').value.trim(),i=P.akt,F2=t=>{$('eerr').textContent=t};F2('');const er=nameOk(n,i)||(m&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m)?'Diese E-Mail-Adresse sieht nicht richtig aus.':'');if(er)return F2(er);if(m&&await finde(m,i))return F2('Diese E-Mail nutzt schon ein anderes Konto auf diesem Gerät.');const mh=m?await mailHash(m):'';if(zu||i!==P.akt)return;eDirty=false;change('profil',d=>{d.name=n;if(m){d.mail=m;d.mh=mh}else{delete d.mail;delete d.mh}});toast('Gespeichert')};
$('v-einstellungen').addEventListener('change',e=>{const n=e.target.name,v=e.target.value;if(e.target.id==='e-sperre')change('profil',d=>{d.sperre=+v});else if(n==='sprache')change('profil',d=>{d.sprache=v});else if(n==='design')change('profil',d=>{d.design=v});else if(n==='farbe')change('profil',d=>{d.farbe=v});else if(n==='gross')change('profil',d=>{d.gross=+v})});
$('eweg').onclick=()=>delProf(P.akt);
function pwDlg(){show('Passwort ändern',`<form id="pset">${PWF(plist().find(x=>x.i===P.akt).n)}${key?'<label>Bisheriges Passwort<input id="pw0" type="password" autocomplete="current-password"></label>':''}${PW2}<button class="main" style="margin-top:10px">Speichern</button>${PWE}</form>`);
 $('pset').onsubmit=async e=>{e.preventDefault();if(!pwOk())return;const pw=$('pw1').value,old=$('pw0')?.value,no=scanNo,i=P.akt,fin=wait(e.target);try{await chain;if(key){const z=JSON.parse(pz(i));try{await dec(await derive(old,unb(z.s),z.it),z)}catch{fin();return $('pne').textContent='Das bisherige Passwort stimmt nicht.'}}
  const s=crypto.getRandomValues(new Uint8Array(16)),k=await derive(pw,s),t=JSON.stringify(docs),c=await enc(k,s,t);if(JSON.stringify(await dec(k,JSON.parse(c)))!==t)throw 0;if(no!==scanNo||i!==P.akt)return;localStorage.setItem(zkey(i),c);localStorage.removeItem(pkey(i));key=k;salt=s;meta();dlg.close();render();toast('Passwort gespeichert')}catch{fin();if($('pne'))$('pne').textContent='Das Passwort konnte nicht gespeichert werden.'}}}
async function sperren(){document.querySelector('main').hidden=document.querySelector('nav').hidden=true;await chain;location.reload()}

function openProf(i,d,k,s){stopScan();clearTimeout(toastT);$('toast').hidden=true;P.akt=i;zu=false;key=k||null;salt=s||null;docs=d||pload(i);meta();psave();
 tab='heute';date=today();autoDay=true;pday=(new Date().getDay()+6)%7;formDirty=false;eDirty=false;open={};for(const k in zul)delete zul[k];mon=null;['wkg','bin'].forEach(k=>$(k).value='');$('wdate').value=today();$('perr').textContent='';if(dlg.open)dlg.close();render();scrollTo(0,0)}
function delProf(i){const x=plist().find(x=>x.i===i);show('Konto löschen?',`<p>Alle Einträge, Gewichte und Pläne von <b>${esc(x.n)}</b> werden von diesem Gerät gelöscht. Das lässt sich nicht rückgängig machen.</p><div class="row wrapit" style="margin-top:14px"><button class="main" data-profja="${i}">Endgültig löschen</button><button data-profile="1">Abbrechen</button></div>`)}
function addDlg(s){const n=SL.find(x=>x[0]===s)[1];
 show(n,`<button class="main" data-scan="${s}" style="width:100%;margin-bottom:14px"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" style="vertical-align:middle"><path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3M8 8v8M12 8v8M16 8v8"/></svg> Code scannen</button><label>Lebensmittel suchen<input id="q" type="search" placeholder="z. B. Banane" autocomplete="off"></label><div id="res" style="margin:10px 0"></div><details><summary>Nur Kalorien eintragen</summary><form id="quick"><label>Was war es?<input id="qn" autocomplete="off"></label><div class="row" style="margin:10px 0"><label class="grow">kcal<input id="qk" inputmode="decimal"></label><label class="grow">Protein (g)<input id="qp" inputmode="decimal"></label></div><button class="main">Eintragen</button></form></details><details><summary>Eigenes Lebensmittel anlegen</summary><form id="own"><p class="soft">Werte pro 100 g von der Packung.</p><label>Name<input id="on" autocomplete="off"></label><div class="row" style="margin:10px 0"><label class="grow">kcal<input id="ok" inputmode="decimal"></label><label class="grow">Protein<input id="op" inputmode="decimal"></label></div><div class="row" style="margin-bottom:10px"><label class="grow">Kohlenhydrate<input id="oc" inputmode="decimal"></label><label class="grow">Fett<input id="of" inputmode="decimal"></label></div><button class="main">Anlegen</button></form></details><p id="derr" role="alert" style="color:var(--red);font-weight:600"></p>`);
 const res=()=>{const q=$('q').value.trim().toLowerCase(),cnt={};if(!q)for(let i=0;i<14;i++)(get('tag-'+add(today(),-i)).e||[]).forEach(e=>e.fid&&(cnt[e.fid]=(cnt[e.fid]||0)+1));
  const l=allFood().filter(f=>f.n.toLowerCase().includes(q)).sort((a,b)=>(cnt[b.id]||0)-(cnt[a.id]||0)).slice(0,q?25:8);
  $('res').innerHTML=l.length?l.map(f=>`<button class="item" data-food="${esc(f.id)}"><span>${esc(f.n)}</span><span class="soft">${nf(f.k)} kcal / 100 g</span></button>`).join(''):'<p>Nichts gefunden. Leg es unten selbst an.</p>'};
 $('q').oninput=res;res();$('res').onclick=e=>{const b=e.target.closest('[data-food]');if(b)amtDlg(s,allFood().find(f=>f.id===b.dataset.food))};
 $('quick').onsubmit=e=>{e.preventDefault();const k=num($('qk').value),p=num($('qp').value)||0;if(!(k>0&&k<6000&&p>=0&&p<500))return $('derr').textContent='Bitte gib sinnvolle Kalorien ein.';dlg.close();log([{id:uid(),s,n:$('qn').value.trim().slice(0,60)||'Schnelleintrag',k,p,c:0,f:0}],'Eingetragen')};
 $('own').onsubmit=e=>{e.preventDefault();const f={n:$('on').value.trim().slice(0,60),k:num($('ok').value),p:num($('op').value)||0,c:num($('oc').value)||0,f:num($('of').value)||0,por:100,pn:'Portion',t:''};if(!f.n||!(f.k>=0&&f.k<=900)||[f.p,f.c,f.f].some(v=>v<0||v>100))return $('derr').textContent='Bitte prüfe Name und Werte pro 100 g.';const id='e'+uid();change('eigene',d=>{d[id]=f});amtDlg(s,{...f,id,own:1})};
}
function amtDlg(s,f,entry){const g0=entry?entry.g:f.por;
 show(f.n,`<form id="af"><label>Menge in Gramm oder ml<input id="ag" inputmode="decimal" value="${String(g0).replace('.',',')}"></label><div class="chips" style="margin:10px 0">${[1,2,3].map(x=>`<button type="button" data-g="${f.por*x}">${x} × ${esc(f.pn||'Portion')}</button>`).join('')}</div>${warn(f)}${f.ean?PROD[f.ean]?`<details><summary>Zutaten und Allergene</summary>${zutHtml(PROD[f.ean])}</details>`:`<button type="button" class="link" data-info="${esc(f.ean)}">Zutaten ansehen</button>`:''}<p id="ap" style="margin:12px 0"></p><div class="row"><button class="main grow">${entry?'Ändern':'Eintragen'}</button>${entry?'<button type="button" id="del">Löschen</button>':''}</div>${f.own&&!entry?'<button type="button" class="link" id="fix">Nährwerte korrigieren</button>':''}</form>`);if($('fix'))$('fix').onclick=()=>ownDlg(s,f,'Werte pro 100 g oder 100 ml von der Packung.');
 const up=()=>{const m=mac(f,num($('ag').value)||0);$('ap').textContent=`${nf(m.k)} kcal, ${nf(m.p,1)} g Protein, ${nf(m.c,1)} g KH, ${nf(m.f,1)} g Fett`};$('ag').oninput=up;up();
 $('af').onclick=e=>{const b=e.target.closest('[data-g]');if(b){$('ag').value=b.dataset.g;up()}};
 $('af').onsubmit=e=>{e.preventDefault();const g=num($('ag').value);if(!(g>0&&g<=5000))return $('ap').textContent='Bitte gib eine Menge zwischen 1 und 5000 ein.';const en={id:entry?entry.id:uid(),s,n:f.n,g,fid:f.id,...mac(f,g)};dlg.close();if(entry)change(dayDoc(),d=>{d.e=(d.e||[]).map(x=>x.id===en.id?en:x)});else log([en],f.n+' eingetragen')};
 if(entry)$('del').onclick=()=>{dlg.close();rem(entry)}}
function rem(en){const n=dayDoc();change(n,d=>{d.e=(d.e||[]).filter(x=>x.id!==en.id)});toast('Gelöscht',()=>change(n,d=>{d.e=[...(d.e||[]),en]}))}
function swapDlg(i){const l=pool(SL[i][0]).sort((a,b)=>!!fav(b.id)-!!fav(a.id)),cur=planId(pday,i);show(SL[i][1]+' tauschen',l.map(r=>{const m=scale(r.id,i);return`<button class="item" data-pick="${r.id}" style="border-bottom:1px solid var(--line);min-height:58px"><span><b style="white-space:normal">${fav(r.id)?'★ ':''}${r.n}</b>${r.id===cur?' (aktuell)':''}<br><span class="soft">${nf(m.k)} kcal, ${nf(m.p)} g Protein, ${r.min} Min.</span></span></button>`}).join(''));
 $('dbody').onclick=e=>{const b=e.target.closest('[data-pick]');if(!b)return;$('dbody').onclick=null;const d=pday;change('plan',p=>{p['t'+d]={...(p['t'+d]||{}),['s'+i]:b.dataset.pick}});dlg.close()}}
$('dclose').onclick=()=>zu?profDlg():dlg.close();dlg.onclick=e=>{if(e.target===dlg&&!zu)dlg.close()};dlg.addEventListener('cancel',e=>{if(zu)e.preventDefault()});dlg.addEventListener('close',()=>{if(dlg.open)return;if(zu)return profDlg();$('dbody').onclick=null;stopScan()});
// ---------- Ereignisse ----------
// ---------- Training ----------
// Doc 'training': {t:{d0..d6:{n:Name,u:[{n,s,w}]}},seit}. Doc 'sport': je Datum {d:Plantag oder -1,n,u:[{n,w,s:[[kg,wdh,ok]]}],ok}
const LT=['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'];
const UE=(n,t)=>({n,u:t.split('|').map(x=>{const a=x.split(';');return{n:a[0],s:+a[1],w:a[2]}})});
const PUA=UE('Push','Bankdrücken;3;6-10|Schrägbankdrücken mit Kurzhanteln;3;8-12|Schulterdrücken;3;8-12|Seitheben;3;12-15|Trizepsdrücken am Kabel;3;10-15'),PUB=UE('Push','Brustpresse;3;8-12|Butterfly;3;10-15|Schulterdrücken an der Maschine;3;8-12|Seitheben am Kabel;3;12-15|Trizeps über Kopf;2;10-15'),PLA=UE('Pull','Latzug;3;8-12|Rudern am Kabel;3;8-12|Reverse Butterfly;3;12-15|Bizepscurls;3;10-15|Hammercurls;2;10-15'),PLB=UE('Pull','Rudern an der Maschine;3;8-12|Latzug mit engem Griff;3;8-12|Face Pulls;3;12-15|Bizepscurls am Kabel;3;10-15');
const BN=UE('Beine','Beinpresse;4;8-12|Rumänisches Kreuzheben;3;8-12|Beinstrecker;3;10-15|Beinbeuger;3;10-15|Wadenheben;3;10-15'),BR=UE('Beine','Beinpresse, leicht;2;12-15|Beinbeuger, leicht;2;12-15|Hüftheben ohne Gewicht;2;12-15|Wadenheben, leicht;2;12-15');
const GA=UE('Ganz','Beinpresse;3;8-12|Bankdrücken;3;8-12|Rudern am Kabel;3;8-12|Schulterdrücken;2;8-12|Bizepscurls;2;10-15'),GB=UE('Ganz','Rumänisches Kreuzheben;3;8-12|Brustpresse;3;8-12|Latzug;3;8-12|Seitheben;2;12-15|Trizepsdrücken am Kabel;2;10-15');
const VORL={ppl:['Push, Pull, Beine: 5 Tage','2 Push, 2 Pull, 1 Beintag, 2 Ruhetage',{d0:PUA,d1:PLA,d2:BN,d4:PUB,d5:PLB}],pplr:['Push, Pull, Beine: 5 Tage, Beine ruhig','Wie oben, aber der Beintag ist kurz und leicht',{d0:PUA,d1:PLA,d2:BR,d4:PUB,d5:PLB}],gk:['Ganzkörper: 3 Tage','Montag, Mittwoch, Freitag',{d0:GA,d2:GB,d4:GA}],leer:['Leerer Plan','Du trägst alles selbst ein',{}]};
const tt=()=>get('training').t,wt=ds=>(dt(ds).getDay()+6)%7,tag=i=>{const x=(tt()||{})['d'+i];return x&&x.u.length?x:null};
function tinfo(ds){const e=get('sport')[ds],d=e&&e.d!=null?e.d:wt(ds),p=d<0?null:tag(d);if(e&&e.u)return{e,n:e.n,p:p||{n:e.n,u:[]},ok:!!e.ok};if(!p||!e&&ds<(get('training').seit||'9'))return{e,n:'',p:null};return{e,n:p.n,p}}
const laeuft=()=>{const e=get('sport')[today()];return!!(e&&e.u&&!e.ok)};
let mon=null;
const kgs=k=>k==null?'':LOC==='de-DE'?String(k).replace('.',','):String(k),kgn=t=>{const v=num(t);return/^\s*\d+([.,]\d+)?\s*$/.test(t)&&v<=600?Math.round(v*100)/100:null};
// Speichert ohne Neuzeichnen, damit der Cursor im Feld bleibt
$('tplan').addEventListener('input',e=>{const w=e.target.dataset.wd,k=e.target.dataset.kg||w;if(!k)return;const[i,j]=k.split(','),t=e.target.value.trim(),v=w?t:t?kgn(t):null,bad=w?!t:!!t&&v==null;e.target.setAttribute('aria-invalid',bad);if(bad)return;const d=clone(get('training')),u=d.t&&d.t['d'+i]&&d.t['d'+i].u[j];if(!u)return;if(w)u.w=t;else if(v==null)delete u.k;else u.k=v;docs.training=d;keep()});
function rT(){const T=today();if(!mon)mon=T.slice(0,8)+'01';const first=dt(mon),off=(first.getDay()+6)%7,last=new Date(first.getFullYear(),first.getMonth()+1,0).getDate();
 $('mname').textContent=first.toLocaleDateString(LOC,{month:'long',year:'numeric'});
 let h=TAG.map(x=>`<span>${x}</span>`).join('')+'<i></i>'.repeat(off);
 for(let i=1;i<=last;i++){const ds=mon.slice(0,8)+String(i).padStart(2,'0'),x=tinfo(ds),off2=ds<T&&!x.ok;h+=`<button data-tag="${ds}" class="${x.ok?'ok':x.n&&!off2?'gep':''}${ds===T?' heute':''}" aria-label="${dt(ds).toLocaleDateString(LOC,{weekday:'long',day:'numeric',month:'long'})}: ${esc(x.n||'kein Training')}${x.ok?', erledigt':x.n&&off2?', nicht erledigt':x.n?', geplant':''}">${i}${x.ok?' ✓':''}<small style="${off2?'opacity:.75':''}">${esc(x.n)||'&nbsp;'}</small></button>`}
 $('cal').innerHTML=h;
 const mo=add(T,-wt(T)),W=[0,1,2,3,4,5,6].map(i=>tinfo(add(mo,i))),done=W.filter(x=>x.ok).length,soll=[0,1,2,3,4,5,6].filter(tag).length;
 $('tsub').textContent=!tt()?'Wähl unten eine Vorlage, dann füllt sich der Kalender.':`Diese Woche ${done} von ${soll} Trainings geschafft. Tippe auf einen Tag, um ihn zu öffnen.`;
 if(!tt()){$('theute').innerHTML='<h2>Womit willst du starten?</h2>'+vorl();$('tplan').innerHTML=HW;return}
 const x=tinfo(T);$('theute').innerHTML=`<h2>Heute${x.n?': '+esc(x.n):''}</h2>`+(x.ok?'<p style="margin:6px 0 12px">Erledigt. Stark.</p><button data-tag="'+T+'">Ansehen oder ändern</button>':x.p?`<p style="margin:6px 0 12px">${x.p.u.map(u=>esc(u.n)).join(', ')}</p><button class="main" data-log="${T}" style="width:100%">${laeuft()?'Training fortsetzen':'Training starten'}</button>`:`<p style="margin:6px 0 12px">Ruhetag. Erholung gehört zum Plan.</p><button data-tag="${T}">Trotzdem trainieren</button>`);
 $('tplan').innerHTML='<h2 style="margin:30px 0 4px">Dein Wochenplan</h2><p class="soft">Trag bei jeder Übung neben den Wiederholungen dein Gewicht ein, bei Kurzhanteln pro Hantel. Nach jedem Training aktualisiert die App es automatisch.</p>'+LT.map((l,i)=>{const p=tag(i);return`<div class="slot" style="padding:12px 0"><div class="row"><div class="grow"><b>${l}: ${p?esc(p.n):'Ruhetag'}</b></div><button data-bearb="${i}">Ändern</button></div>${p?p.u.map((u,j)=>`<div class="plz"><b>${esc(u.n)}</b><div><span>${u.s} ×</span><input maxlength="9" autocomplete="off" data-wd="${i},${j}" value="${esc(u.w)}" aria-label="${esc(u.n)}, Wiederholungen"><span class="soft">Wdh.</span><input inputmode="decimal" autocomplete="off" data-kg="${i},${j}" value="${kgs(u.k)}" placeholder="0" aria-label="${esc(u.n)}, Gewicht in Kilogramm"><span class="soft">kg</span><button class="ico" data-uweg="${i},${j}" aria-label="${esc(u.n)} löschen">×</button></div></div>`).join(''):''}</div>`}).join('')+'<button data-vorlagen="1" style="margin-top:8px">Andere Vorlage wählen</button>'+HW}
const HW='<p class="soft" style="margin-top:22px">Die Vorlagen sind Vorschläge für gesunde Erwachsene. Nimm ein Gewicht, bei dem am Satzende noch etwa 2 Wiederholungen möglich wären. Nach einer Operation, bei Schmerzen oder Vorerkrankungen kläre vorher ärztlich, welche Übungen erlaubt sind, und hör bei Schmerzen auf.</p>';
const vorl=()=>Object.entries(VORL).map(([k,v])=>`<button data-vorl="${k}" style="width:100%;text-align:left;margin-top:10px;padding:12px 16px"><b>${v[0]}</b><br><span class="soft" style="font-weight:400">${v[1]}</span></button>`).join('');
function tagDlg(ds){const x=tinfo(ds),T=today(),name=dt(ds).toLocaleDateString(LOC,{weekday:'long',day:'numeric',month:'long'}),sel=x.e&&x.e.d!=null?x.e.d:wt(ds);
 if(!tt())return toast('Wähl zuerst eine Vorlage.');
 show(name,`<p><b>${esc(x.n||'Ruhetag')}</b>${x.ok?', erledigt':ds<T&&x.n?', nicht erledigt':''}</p>${x.e&&x.e.u?`<ul>${x.e.u.map(u=>`<li>${esc(u.n)}: ${u.s.filter(s=>s[2]).map(s=>(s[0]?nf(num(s[0])||0,2)+' kg × ':'')+(esc(s[1])||'?')).join(', ')||'keine Sätze abgehakt'}</li>`).join('')}</ul>`:x.p?`<ul>${x.p.u.map(u=>`<li>${esc(u.n)}: ${u.s} × ${esc(u.w)}${u.k!=null?', '+kgs(u.k)+' kg':''}</li>`).join('')}</ul>`:''}
 ${x.p&&ds<=T?`<button class="main" data-log="${ds}" style="width:100%">${x.ok?'Einträge ändern':x.e&&x.e.u?'Fortsetzen':ds===T?'Training starten':'Nachtragen'}</button>`:''}
 ${x.e&&x.e.u?'':`<label style="margin-top:14px">An diesem Tag<select id="tsel">${LT.map((l,i)=>tag(i)?`<option value="${i}" ${sel===i?'selected':''}>${esc(tag(i).n)} (Plan von ${l})</option>`:'').join('')}<option value="-1" ${x.p?'':'selected'}>Ruhetag</option></select></label>`}
 ${x.e&&x.e.u?`<button class="link" data-logweg="${ds}" style="margin-top:8px">Eintrag löschen</button>`:''}`);
 if($('tsel'))$('tsel').onchange=e=>{const v=+e.target.value;change('sport',d=>{d[ds]={d:v}});tagDlg(ds)}}
function letzte(n,ds){const S=get('sport');for(const k of Object.keys(S).filter(k=>k<ds&&S[k].u).sort().reverse()){const u=S[k].u.find(u=>u.n===n&&u.s.some(s=>s[2]));if(u)return u}return null}
function logDlg(ds){const x=tinfo(ds);if(!x.p)return;const L=x.e&&x.e.u?clone(x.e.u):x.p.u.map(u=>({n:u.n,w:u.w,s:Array.from({length:u.s},()=>['','',0])}));
 if(!(x.e&&x.e.u))change('sport',d=>{d[ds]={d:x.e&&x.e.d!=null?x.e.d:wt(ds),n:x.n,u:L}});
 const save=()=>change('sport',d=>{d[ds]={...d[ds],u:clone(L)}});
 show(x.n,`<p class="soft">Alles wird sofort gespeichert. Setzt du nur den Haken, übernimmt die App die grauen Vorschläge.</p><div id="lbody"></div><button class="main" id="lok" style="width:100%;margin-top:14px">Training abschließen</button>`);
 const draw2=()=>$('lbody').innerHTML=L.map((u,i)=>{const o=letzte(u.n,ds),pk=(x.p.u.find(q=>q.n===u.n)||{}).k,top=parseInt(String(u.w||'').split('-').pop()),gut=o&&top&&o.s.every(s=>s[2]&&num(s[1])>=top);return`<div class="ueb"><b>${esc(u.n)}</b><br><span class="soft">Ziel: ${u.s.length} × ${esc(u.w||'')}${pk!=null?' mit '+kgs(pk)+' kg':''}${o?`. Zuletzt ${o.s.filter(s=>s[2]).map(s=>(s[0]?esc(s[0])+' kg × ':'')+esc(s[1])).join(', ')}`:''}</span>${gut?'<br><span style="font-weight:600">Letztes Mal alles geschafft. Probier etwas mehr Gewicht, wenn es sich gut anfühlt.</span>':''}${u.s.map((s,j)=>{const v=[...(o&&(o.s[j]||o.s[o.s.length-1])||[])];if(pk!=null)v[0]=kgs(pk);return`<div class="satz"><b>${j+1}</b><input inputmode="decimal" data-s="${i},${j},0" value="${esc(s[0])}" placeholder="${v[0]?esc(v[0]):'kg'}" aria-label="${esc(u.n)}, Satz ${j+1}, Kilogramm"><input inputmode="numeric" data-s="${i},${j},1" value="${esc(s[1])}" placeholder="${v[1]?esc(v[1]):'Wdh.'}" aria-label="${esc(u.n)}, Satz ${j+1}, Wiederholungen"><input type="checkbox" data-s="${i},${j},2" ${s[2]?'checked':''} aria-label="${esc(u.n)}, Satz ${j+1} geschafft"></div>`}).join('')}<button data-plus="${i}" class="link">+ Satz</button>${u.s.length>1?`<button data-minus="${i}" class="link">Satz entfernen</button>`:''}</div>`}).join('');
 draw2();
 $('lbody').oninput=e=>{const k=e.target.dataset.s;if(!k)return;const[i,j,f]=k.split(',').map(Number),s=L[i].s[j];if(f<2)s[f]=e.target.value.trim().slice(0,7);else{s[2]=e.target.checked?1:0;if(s[2])e.target.parentNode.querySelectorAll('input:not([type=checkbox])').forEach((q,m)=>{if(!q.value&&/\d/.test(q.placeholder)){q.value=q.placeholder;s[m]=q.placeholder}})}save()};
 $('lbody').onclick=e=>{const b=e.target.closest('button');if(!b)return;const p=b.dataset.plus,m=b.dataset.minus;if(p!=null){if(L[p].s.length<12)L[p].s.push(['','',0])}else if(m!=null)L[m].s.pop();save();draw2()};
 $('lok').onclick=()=>{if(!L.some(u=>u.s.some(s=>s[2])))return toast('Hak zuerst mindestens einen Satz ab.');change('sport',d=>{d[ds]={...d[ds],u:clone(L),ok:1}});dlg.close();
  // benutztes Höchstgewicht in den Plan übernehmen, wenn es das neueste Training dieser Übung ist
  const alt2=clone(get('training')),S=get('sport'),di='d'+S[ds].d,neu=L.map(u=>({n:u.n,k:Math.max(-1,...u.s.filter(s=>s[2]).map(s=>kgn(String(s[0]))??-1))})).filter(q=>q.k>=0&&!Object.keys(S).some(k=>k>ds&&S[k].d===S[ds].d&&S[k].ok)),pu=(alt2.t[di]||{u:[]}).u.filter(u=>neu.some(q=>q.n===u.n&&q.k!==u.k));
  if(!pu.length)return toast('Training gespeichert. Gut gemacht!');
  change('training',d=>d.t[di].u.forEach(u=>{const q=neu.find(q=>q.n===u.n);if(q)u.k=q.k}));toast('Gespeichert. Die Gewichte im Plan sind aktualisiert.',()=>change('training',d=>{d.t=clone(alt2.t)}))}}
function bearbDlg(i){const p=(tt()||{})['d'+i],U=p?clone(p.u):[];show(LT[i],`<label>Name des Trainings<input id="bn" maxlength="12" value="${esc(p?p.n:'')}" placeholder="z. B. Push" autocomplete="off"></label><div id="bl"></div><button id="bplus" style="margin-top:12px">+ Übung</button><p class="soft" style="margin-top:10px">Ohne Übungen wird der Tag zum Ruhetag.</p><p id="be" role="alert" style="color:var(--red);font-weight:600"></p><button class="main" id="bok" style="width:100%;margin-top:6px">Speichern</button>`);
 const d2=()=>$('bl').innerHTML=U.map((u,j)=>`<div class="ueb"><label>Übung<input data-b="${j},n" maxlength="60" value="${esc(u.n)}" autocomplete="off"></label><div class="row" style="margin-top:8px;align-items:end;gap:6px"><label class="grow">Sätze<input data-b="${j},s" inputmode="numeric" value="${esc(u.s)}"></label><label class="grow">Wdh.<input data-b="${j},w" maxlength="9" value="${esc(u.w)}"></label><label class="grow">kg<input data-b="${j},k" inputmode="decimal" value="${esc(kgs(u.k))}"></label><button class="ico" data-bw="${j}" aria-label="Übung entfernen">×</button></div></div>`).join('');d2();
 $('bl').oninput=e=>{const k=e.target.dataset.b;if(k){const[j,f]=k.split(',');U[j][f]=e.target.value}};
 $('bl').onclick=e=>{const b=e.target.closest('[data-bw]');if(b){U.splice(+b.dataset.bw,1);d2()}};
 $('bplus').onclick=()=>{U.push({n:'',s:3,w:'8-12'});d2();$('bl').lastElementChild.querySelector('input').focus()};
 $('bok').onclick=()=>{const n=$('bn').value.trim(),u=U.map(x=>({n:x.n.trim(),s:parseInt(x.s),w:String(x.w).trim(),k:kgs(x.k).trim()}));if(u.some(x=>x.k&&kgn(x.k)==null))return $('be').textContent='Bitte gib das Gewicht als Zahl in kg an oder lass es leer.';u.forEach(x=>{if(x.k)x.k=kgn(x.k);else delete x.k});if(u.some(x=>!x.n||!(x.s>=1&&x.s<=12)||!x.w))return $('be').textContent='Bitte fülle jede Übung aus, mit 1 bis 12 Sätzen.';if(u.length&&!n)return $('be').textContent='Bitte gib dem Training einen Namen.';change('training',d=>{d.t=d.t||{};d.seit=d.seit||today();if(u.length)d.t['d'+i]={n,u};else delete d.t['d'+i]});dlg.close();toast('Plan gespeichert')}}
$('mprev').onclick=$('mnext').onclick=e=>{const d=dt(mon);d.setDate(1);d.setMonth(d.getMonth()+(e.currentTarget.id==='mprev'?-1:1));mon=iso(d);rT()};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const D=b.dataset;
 if(D.tag)return tagDlg(D.tag);if(D.log)return logDlg(D.log);if(D.bearb)return bearbDlg(+D.bearb);
 if(D.vorlagen)return show('Vorlage wählen','<p>Dein Wochenplan wird ersetzt. Bereits erledigte Trainings bleiben im Kalender.</p>'+vorl());
 if(D.vorl){const old=clone(get('training')),v=clone(VORL[D.vorl][2]),set=x=>change('training',d=>{for(const k in d)delete d[k];Object.assign(d,clone(x))});if(dlg.open)dlg.close();set({t:v,seit:old.seit||today()});scrollTo(0,0);return toast('Plan übernommen',()=>set(old))}
 if(D.uweg){const[i,j]=D.uweg.split(','),k='d'+i,o=clone(tt()[k]),n=o.u[j].n;change('training',d=>{d.t[k].u.splice(j,1);if(!d.t[k].u.length)delete d.t[k]});return toast(n+' gelöscht'+(o.u.length<2?'. Der Tag ist jetzt ein Ruhetag.':''),()=>change('training',d=>{d.t[k]=o}))}
 if(D.logweg){const k=D.logweg,o=clone(get('sport')[k]);change('sport',d=>{delete d[k]});dlg.close();return toast('Eintrag gelöscht',()=>change('sport',d=>{d[k]=o}))}
 if(D.gr)go(zul[D.gr]||D.gr);else if(D.go)go(D.go);else if(D.add)addDlg(D.add);else if(D.day){pday=+D.day;render()}else if(D.swap)swapDlg(+D.swap);
 else if(D.eat){const i=+D.eat,m=scale(planId((dt(date).getDay()+6)%7,i),i);log([{id:uid(),s:SL[i][0],r:m.r.id,n:m.r.n,k:m.k,p:m.p,c:m.c,f:m.f}],m.r.n+' eingetragen')}
 else if(D.edit){const en=items().find(x=>x.id===D.edit),f=en&&en.fid&&allFood().find(x=>x.id===en.fid);if(!en)return;if(f)amtDlg(en.s,f,en);else{show(en.n,`<p>${nf(en.k)} kcal, ${nf(en.p)} g Protein</p><label style="margin:12px 0">Wie viel davon hast du gegessen?<select id="part"><option value="1">Alles</option><option value=".75">Drei Viertel</option><option value=".5">Die Hälfte</option><option value="1.5">Anderthalb Portionen</option></select></label><div class="row"><button class="main grow" id="pok">Übernehmen</button><button id="pdel">Löschen</button></div>`);$('pok').onclick=()=>{const q=+$('part').value;dlg.close();if(q!==1)change(dayDoc(),d=>{d.e=(d.e||[]).map(x=>x.id===en.id?{...x,k:en.k*q,p:en.p*q,c:en.c*q,f:en.f*q}:x)})};$('pdel').onclick=()=>{dlg.close();rem(en)}}}
 else if(D.wdel){const v=get('gewicht')[D.wdel];change('gewicht',d=>{delete d[D.wdel]});toast('Eintrag gelöscht',()=>change('gewicht',d=>{d[D.wdel]=v}))}
 else if(D.korr){const v=+D.korr,k=today();change('profil',d=>{d.korr=(d.korr||0)+v;d.kd=k});toast('Kalorienziel angepasst')}
 else if(D.fav){const on=!fav(D.fav);change('profil',d=>{d.fav=d.fav||{};if(on)d.fav[D.fav]=1;else delete d.fav[D.fav]});toast(on?'Favorit gemerkt. Er kommt beim Mischen öfter dran.':'Kein Favorit mehr')}
 else if(D.weg){const id=D.weg;if(pool(R[id].s).length<2)return toast('Das ist das letzte passende Rezept für diese Mahlzeit.');change('profil',d=>{d.no=d.no||{};d.no[id]=1});toast('Ausgeblendet',()=>change('profil',d=>{if(d.no)delete d.no[id]}))}
 else if(D.profile)profDlg();
 else if(D.schutz)schutzDlg(D.schutz);else if(D.neu)profDlg('neu');
 else if(D.vergessen){finde($('pnn').value).then(x=>{if(x)delProf(x.i);else $('pne').textContent='Trag oben zuerst den Namen des Kontos ein.'})}
 else if(D.pwneu)pwDlg();else if(D.sperren)sperren();
 else if(D.profweg)delProf(D.profweg);
 else if(D.profja){const i=D.profja;chain.then(()=>{try{localStorage.removeItem(pkey(i));localStorage.removeItem(zkey(i));const q=lsj('aufbau-log');delete q[i];lsj('aufbau-log',q)}catch{}P.l=P.l.filter(x=>x!==i);delete P.m[i];if(!P.l.length)P.l=['p1'];if(!P.l.includes(P.akt))P.akt=P.l[0];psave();location.reload()})}
 else if(b.id==='unhide')change('profil',d=>{delete d.no});
 else if(D.scan)scanDlg(D.scan);
 else if(D.info)infoDlg(D.info);
 else if(D.ownweg){const i=D.ownweg,o=clone(get('liste')[i]);change('liste',d=>{delete d[i]});toast('Gelöscht',()=>change('liste',d=>{d[i]=o}))}
 else if(b.id==='korr0')change('profil',d=>{d.korr=0;delete d.kd});
 else if(b.id==='copyday')log((get('tag-'+add(date,-1)).e||[]).map(x=>({...x,id:uid()})),'Vortag übernommen');
});
const move=n=>{date=add(date,n);autoDay=date===today();render()};$('prev').onclick=()=>move(-1);$('next').onclick=()=>move(1);
$('meals').addEventListener('toggle',e=>{if(e.target.dataset.k)open[e.target.dataset.k]=e.target.open},true);
$('shuffle').onclick=()=>{const old=clone(get('plan')),neu={};for(let d=0;d<7;d++)neu['t'+d]={};SL.forEach(([s],i)=>{let bag=[],last;for(let d=0;d<7;d++){if(!bag.length)bag=pool(s).flatMap(r=>fav(r.id)?[r.id,r.id]:[r.id]).sort(()=>Math.random()-.5);if(bag.length)neu['t'+d]['s'+i]=last=bag.splice(Math.max(0,bag.findIndex(x=>x!==last)),1)[0]}});const set=x=>change('plan',p=>{for(const k in p)delete p[k];Object.assign(p,clone(x))});set(neu);toast('Neuer Wochenplan',()=>set(old))};
$('shop').onchange=e=>{const f=e.target.dataset.chk,w=e.target.dataset.own,v=e.target.checked;if(f)change('einkauf',d=>{if(v)d[f]=1;else delete d[f]});else if(w)change('liste',d=>{if(d[w])d[w].ok=v?1:0})};
function ekNeuDlg(){show('Artikel hinzufügen',`<form id="ekf"><label>Artikel<input id="ekn" maxlength="60" autocomplete="off" placeholder="z. B. Kaffee"></label><div class="row" style="margin-top:12px;align-items:end"><label class="grow">Anzahl oder Menge<input id="eka" maxlength="15" autocomplete="off" value="1"></label><label class="grow">Einheit<select id="eke"><option>Stück</option><option>Packung</option><option>Flasche</option><option>Dose</option><option>g</option><option>kg</option><option>ml</option><option>l</option></select></label></div><label style="margin-top:12px">Bereich<select id="ekb">${REG.map((g,i)=>`<option value="${i}" ${i===(ekNeuDlg.r??7)?'selected':''}>${esc(g)}</option>`).join('')}</select></label><button class="main" style="width:100%;margin-top:16px">Auf die Liste</button><p id="ekfe" role="alert" style="color:var(--red);font-weight:600"></p></form>`);$('ekn').focus();
 $('ekf').onsubmit=e=>{e.preventDefault();const n=$('ekn').value.trim(),m=num($('eka').value);if(!n)return $('ekfe').textContent='Bitte gib einen Artikel ein.';if(!(m>0&&m<=100000))return $('ekfe').textContent='Bitte gib die Anzahl als Zahl ein.';if(Object.values(get('liste')).some(x=>!x.ok&&x.n.toLowerCase()===n.toLowerCase()))return $('ekfe').textContent='Steht schon auf deiner Liste.';ekNeuDlg.r=+$('ekb').value;const a=nf(m,2)+' '+$('eke').value.replace(/^(Packung|Flasche|Dose)$/,x=>m>1?x+(x==='Packung'?'en':'n'):x),g=REG[ekNeuDlg.r];dlg.close();ekAdd(n,null,g,a)}}
$('ekplus').onclick=ekNeuDlg;
$('ekaus').onclick=()=>{ekAus=!ekAus;rShop()};
function ekAdd(n,ean,g,a){const i='a'+uid();change('liste',d=>{d[i]={n:n.slice(0,60),ok:0,r:g||REG[7],a:a||'1 Stück',...(ean?{ean}:{})}});toast('Auf der Liste: '+n.slice(0,60),()=>change('liste',d=>{delete d[i]}))}
$('uncheck').onclick=()=>{const a=clone(get('einkauf')),l=Object.keys(get('liste')).filter(i=>get('liste')[i].ok);if(!Object.keys(a).length&&!l.length)return toast('Es ist noch nichts abgehakt.');const set=(x,ok)=>{change('einkauf',d=>{for(const k in d)delete d[k];Object.assign(d,x)});change('liste',d=>l.forEach(i=>{if(d[i])d[i].ok=ok}))};set({},0);toast('Haken entfernt',()=>set(a,1))};
$('copy').onclick=async()=>{const o=ekRows().filter(x=>!x.ok),t=REG.map(g=>{const q=o.filter(x=>x.r===g);return q.length?g+'\n'+q.map(x=>'- '+x.n+(x.a?': '+x.a:'')).join('\n'):''}).filter(Boolean).join('\n\n');if(!t)return toast('Es ist nichts mehr offen.');try{await navigator.clipboard.writeText(t);toast('Liste kopiert')}catch{toast('Kopieren wurde vom Browser blockiert')}};
$('wform').onsubmit=e=>{e.preventDefault();const v=num($('wkg').value),d=$('wdate').value||today();if(!(v>=35&&v<=250))return toast('Bitte gib ein Gewicht zwischen 35 und 250 kg ein.');if(d>today())return toast('Das Datum liegt in der Zukunft.');change('gewicht',x=>{x[d]=Math.round(v*10)/10});$('wkg').value='';$('wdate').value=today();toast('Gewicht gespeichert')};
$('pform').oninput=()=>formDirty=true;
$('pform').onsubmit=e=>{e.preventDefault();const o={};PF.forEach(k=>o[k]=k==='sex'?$('p-sex').value:num($('p-'+k).value));o.ex=EX.filter(([k])=>$('x-'+k).checked).map(x=>x[0]).join('');o.ok=true;
 const er=!(o.start>=35&&o.start<=250&&o.ziel>=35&&o.ziel<=250)?'Bitte prüfe Start- und Zielgewicht.':o.ziel<o.start?'Die App ist zum Zunehmen oder Halten gedacht. Das Zielgewicht darf nicht unter dem Startgewicht liegen.':!(o.cm>=130&&o.cm<=230)?'Bitte gib die Größe in cm an, zum Beispiel 180.':!(o.alter>=18&&o.alter<=99)?'Die Formel gilt hier nur für Erwachsene ab 18 Jahren.':!o.sex||!o.pal?'Bitte wähle Formel und Alltag aus.':'';$('perr').textContent=er;if(er)return;formDirty=false;if(!prof().ok)tab='heute';change('profil',d=>Object.assign(d,o));scrollTo(0,0);toast('Gespeichert. Plan und Portionen sind angepasst.')};
addEventListener('hashchange',()=>{const t=location.hash.slice(1);if(TN[t]&&t!==tab)go(t)});
document.addEventListener('visibilitychange',()=>{if(document.hidden)hid=Date.now();else if(key&&hid&&Date.now()-hid>(laeuft()?5400000:(prof().sperre||2)*60000))return sperren();if(!document.hidden&&autoDay&&date!==today())render()});
$('bak').onclick=async()=>{try{await navigator.clipboard.writeText(JSON.stringify(docs));toast('Sicherung kopiert')}catch{toast('Kopieren wurde blockiert')}};
// Baut aus einer eingefügten Sicherung ein sauberes Objekt. Unbekanntes und Ungültiges fällt weg.
function pruef(q){const obj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{},arr=(x,n)=>Array.isArray(x)?x.slice(0,n):[],T=(v,n)=>typeof v==='string'?v.slice(0,n):'',N=(v,a,b)=>typeof v==='number'&&v>=a&&v<=b?v:undefined,DA=/^\d{4}-\d\d-\d\d$/,ID=/^[a-z0-9]{1,24}$/i,EAN=/^\d{8,14}$/,
 weg2=o=>{for(const k in o)if(o[k]===undefined)delete o[k];return o},map=(o,ok,f,m=5000)=>{const z={};Object.keys(obj(o)).slice(0,m).forEach(k=>{if(ok(k)){const v=f(o[k],k);if(v!==undefined)z[k]=v}});return z},has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k),buch=v=>[...T(v,20)].filter(c=>'xfmgneo'.includes(c)).join('');
 const mak=x=>({k:N(x.k,0,20000),p:N(x.p,0,5000),c:N(x.c,0,5000),f:N(x.f,0,5000)}),voll=m=>[m.k,m.p,m.c,m.f].every(v=>v!==undefined);
 const tagD=v=>({e:arr(obj(v).e,200).map(obj).filter(x=>voll(mak(x))&&ID.test(x.id)&&'bsmka'.includes(x.s)&&T(x.s,2).length===1).map(x=>weg2({id:x.id,s:x.s,n:T(x.n,80),...mak(x),g:N(x.g,0,10000),fid:ID.test(x.fid)?x.fid:undefined,r:has(R,x.r)?x.r:undefined}))});
 const D={gewicht:v=>map(v,k=>DA.test(k),x=>N(x,20,400)),
  profil:v=>{v=obj(v);return weg2({start:N(v.start,35,250),ziel:N(v.ziel,35,250),cm:N(v.cm,130,230),alter:N(v.alter,18,99),pal:N(v.pal,1,3),plus:N(v.plus,0,1000),meals:N(v.meals,3,5),korr:N(v.korr,-600,600),sex:v.sex==='w'?'w':'m',ex:buch(v.ex),ok:v.ok===true&&[v.start,v.ziel,v.cm,v.alter].every(x=>typeof x==='number'),farbe:FARB.some(f=>f[0]===v.farbe)?v.farbe:'gelb',kd:DA.test(v.kd)?v.kd:undefined,fav:map(v.fav,k=>has(R,k),()=>1),no:map(v.no,k=>has(R,k),()=>1)})},
  plan:v=>map(v,k=>/^t[0-6]$/.test(k),x=>map(x,k=>/^s[0-4]$/.test(k),y=>has(R,y)?y:undefined)),
  einkauf:v=>map(v,k=>has(F,k),()=>1),
  eigene:v=>map(v,k=>ID.test(k),x=>{x=obj(x);return voll(mak(x))&&T(x.n,60)?weg2({n:T(x.n,60),...mak(x),por:N(x.por,.1,5000)||100,pn:T(x.pn,20)||'Portion',t:'',al:buch(x.al),spk:buch(x.spk),off:x.off?1:undefined,ean:EAN.test(x.ean)?x.ean:undefined}):undefined}),
  liste:v=>map(v,k=>ID.test(k),x=>{x=obj(x);return T(x.n,60)?weg2({n:T(x.n,60),a:T(x.a,30)||undefined,ok:x.ok?1:0,ean:EAN.test(x.ean)?x.ean:undefined,r:REG.includes(x.r)?x.r:undefined}):undefined}),
  training:v=>{v=obj(v);return weg2({t:map(v.t,k=>/^d[0-6]$/.test(k),x=>({n:T(obj(x).n,12),u:arr(obj(x).u,40).map(obj).filter(u=>T(u.n,60)).map(u=>weg2({n:T(u.n,60),s:Math.round(N(u.s,1,12)||3),w:T(u.w,9),k:N(u.k,0,600)}))})),seit:DA.test(v.seit)?v.seit:today()})},
  sport:v=>map(v,k=>DA.test(k),x=>{x=obj(x);const d=N(x.d,-1,6);return weg2({d:d===undefined?undefined:Math.round(d),n:x.n===undefined?undefined:T(x.n,12),u:Array.isArray(x.u)?arr(x.u,40).map(obj).map(u=>({n:T(u.n,60),w:T(u.w,9),s:arr(u.s,12).map(s=>[T(arr(s,3)[0],7),T(arr(s,3)[1],7),arr(s,3)[2]?1:0])})):undefined,ok:x.ok?1:undefined})})};
 const z={};for(const k of Object.keys(obj(q)))if(/^tag-\d{4}-\d\d-\d\d$/.test(k))z[k]=tagD(q[k]);else if(has(D,k))z[k]=D[k](q[k]);return Object.keys(z).length?z:null}
$('bgo').onclick=()=>{let d=null;const t=$('bin').value;if(t.length<=8e6)try{d=pruef(JSON.parse(t))}catch{}
 if(!d)return toast('Das ist keine gültige Sicherung.');const old=docs;docs=d;formDirty=false;docs.profil={...docs.profil};for(const k of['name','mail','mh','sprache','design','gross','sperre'])if((old.profil||{})[k]!==undefined)docs.profil[k]=old.profil[k];keep();$('bin').value='';render();toast('Sicherung eingespielt',()=>{docs=old;keep();render()})};
navigator.storage?.persist?.();if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
// ---------- Start ----------
const h0=location.hash.slice(1);if(TN[h0])tab=h0;connect();
}
