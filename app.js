const CONFIG={
  marca:"Ortiz Propiedades",
  logo:"img/logo.png",
  ciudad:"Chascomús",
  provincia:"Buenos Aires",
  matricula:"Martillero y corredor público, MP 123456",
  telefono:"2241 581041",          // se muestra tal cual en pantalla
  whatsapp:"5492241581041",        // para el link del chat: 549 + código de área (sin 0) + número (sin 15), solo dígitos
  subtitulo:"",
  color:"",
  hero:{titulo:"Propiedades en Chascomús",texto:"Venta y alquiler de casas, departamentos, lotes y quintas. Datos completos y contacto directo con la inmobiliaria."},
  sobre:"Somos una inmobiliaria local de Chascomús. Te ayudamos a comprar, vender o alquilar con precios claros, información completa de cada propiedad y acompañamiento hasta la firma.",
  stats:{anos:"5+",ops:"300+"}
};

/* Link directo al chat de WhatsApp (con mensaje opcional ya escrito) */
function waLink(msg){
  const num=String(CONFIG.whatsapp).replace(/\D/g,"");
  return "https://wa.me/"+num+(msg?"?text="+encodeURIComponent(msg):"");
}

function applyBrand(){
  const set=(id,t)=>{const e=document.getElementById(id);if(e)e.textContent=t};
  document.title=CONFIG.marca;
  document.querySelectorAll("[data-brand]").forEach(e=>e.textContent=CONFIG.marca);
  document.querySelectorAll("[data-sub]").forEach(e=>e.textContent=CONFIG.subtitulo||"");
  const lg=document.querySelector("[data-logo]");if(lg)lg.src=CONFIG.logo;
  set("heroT",CONFIG.hero.titulo);set("heroP",CONFIG.hero.texto);set("aboutP",CONFIG.sobre);
  set("foot",`${CONFIG.marca} · ${CONFIG.matricula} · ${CONFIG.ciudad}, ${CONFIG.provincia}`);
  const w=document.getElementById("ctaWa");if(w){w.href=waLink("Hola, quiero una tasación");w.target="_blank";w.rel="noopener"}
  if(CONFIG.color){const r=document.documentElement.style;r.setProperty("--ink",CONFIG.color);r.setProperty("--onink","#fff")}
}
applyBrand();
const MOTION=!matchMedia("(prefers-reduced-motion: reduce)").matches,SEEN=new Set();
const statParts=v=>{const m=String(v).match(/^(\D*)(\d+)(.*)$/);return m?{p:m[1],n:+m[2],s:m[3]}:{p:"",n:0,s:String(v)}};
function countUp(b){const n=+b.dataset.n,key=b.dataset.k+n;if(SEEN.has(key))return;SEEN.add(key);const p=b.dataset.p,sf=b.dataset.s,t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/1300),e=1-Math.pow(1-k,3);b.textContent=p+Math.round(n*e)+sf;if(k<1)requestAnimationFrame(f)})(t0)}
const sio=window.IntersectionObserver?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){sio.unobserve(e.target);countUp(e.target)}}),{threshold:.6}):null;
function watchStats(){if(!MOTION||!sio)return;document.querySelectorAll("#stats2 b").forEach(b=>{if(!SEEN.has(b.dataset.k+b.dataset.n))sio.observe(b)})}
function initReveal(){if(!MOTION||!window.IntersectionObserver)return;document.documentElement.classList.add("anim");
  const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");rio.unobserve(e.target)}}),{threshold:.15});
  document.querySelectorAll(".about,.sec,.cta,.hi,.steps li").forEach(el=>{el.classList.add("rv");if(el.matches(".steps li"))el.style.transitionDelay=[...el.parentNode.children].indexOf(el)*90+"ms";rio.observe(el)})}
const STATS=CONFIG.stats;
const DAY=864e5,NUM=["precio","expensas","amb","dorm","banos","coch","mcub","mdes","ant"];
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const today=()=>new Date().toISOString().slice(0,10);
const ago=d=>Math.max(0,Math.round((Date.now()-new Date(d).getTime())/DAY));
const money=p=>`${p.moneda||"USD"} ${Number(p.precio).toLocaleString("es-AR")}`;
const BG={Casa:"#9aa5ab,#4a565c",Departamento:"#aab7c2,#3f4d58",Lote:"#a9b49a,#5c6a4f",Quinta:"#b7ad98,#675d49",Local:"#a7a3b5,#4d4961"};
const DEMO=[
 {id:"d1",titulo:"Casa con jardín y parrilla",op:"Venta",tipo:"Casa",zona:"Centro",precio:145000,moneda:"USD",amb:4,dorm:3,banos:2,coch:1,mcub:140,mdes:220,ant:12,cre:true,mas:true,estado:"Disponible",desc:"Living comedor, cocina separada, jardín arbolado y quincho con parrilla. A pocas cuadras de la plaza.",act:today()},
 {id:"d2",titulo:"Depto a una cuadra de la laguna",op:"Alquiler",tipo:"Departamento",zona:"Costanera",precio:450000,moneda:"ARS",expensas:45000,amb:2,dorm:1,banos:1,coch:0,mcub:48,mdes:4,ant:5,cre:false,mas:true,estado:"Disponible",desc:"Luminoso, con balcón y vista parcial a la laguna.",act:today()},
 {id:"d3",titulo:"Lote en barrio residencial",op:"Venta",tipo:"Lote",zona:"Barrio Parque",precio:38000,moneda:"USD",mdes:600,cre:true,mas:true,estado:"Disponible",desc:"10 x 60 m, con servicios a pie de lote.",act:today()},
 {id:"d4",titulo:"Casa quinta con pileta",op:"Venta",tipo:"Quinta",zona:"Ruta 2",precio:210000,moneda:"USD",amb:5,dorm:4,banos:3,coch:2,mcub:210,mdes:4790,ant:8,cre:false,mas:true,estado:"Reservada",desc:"Una hectárea con pileta y galería.",act:new Date(Date.now()-40*DAY).toISOString().slice(0,10)},
 {id:"d5",titulo:"Casa de 3 ambientes con cochera",op:"Alquiler",tipo:"Casa",zona:"Centro",precio:700000,moneda:"ARS",amb:3,dorm:2,banos:1,coch:1,mcub:95,mdes:60,ant:20,cre:false,mas:false,estado:"Disponible",desc:"Casa de pasillo, patio y cochera cubierta.",act:today()},
 {id:"d6",titulo:"Depto luminoso al frente",op:"Venta",tipo:"Departamento",zona:"Centro",precio:72000,moneda:"USD",expensas:60000,amb:3,dorm:2,banos:1,coch:0,mcub:62,mdes:6,ant:15,cre:true,mas:true,estado:"Disponible",desc:"Tercer piso por escalera, balcón al frente.",act:today()}
];
const COORD={d1:[-35.5736,-58.0100],d2:[-35.5690,-58.0032],d3:[-35.5625,-58.0190],d4:[-35.5520,-58.0290],d5:[-35.5760,-58.0150],d6:[-35.5722,-58.0088]};DEMO.forEach(p=>{const c=COORD[p.id];if(c){p.lat=c[0];p.lng=c[1]}});
let items=[],db=null,canWrite=false,fromDb=false,editId=null,gi=0,cur=null;
let favs=[];try{favs=JSON.parse(localStorage.getItem("favs")||"[]")}catch(e){}
const saveFavs=()=>{try{localStorage.setItem("favs",JSON.stringify(favs))}catch(e){}};
const fotos=p=>Array.isArray(p.fotos)&&p.fotos.length?p.fotos:(p.foto?[p.foto]:[]);
function pic(p,i,c){const f=fotos(p);return f[i]?`<img class="${c}" src="${esc(f[i])}" alt="${esc(p.titulo)}" loading="lazy">`:`<div class="${c} pl" style="background:linear-gradient(${135+i*40}deg,${BG[p.tipo]||BG.Casa})"><span>Foto de ejemplo</span></div>`}

/* ---------- datos ---------- */
async function init(){
  try{const u=await claude.use("user");canWrite=!!(u&&await u.canEdit());db=await claude.use("db")}catch(e){db=null}
  if(db){fromDb=true;db.collection("propiedades").onSnapshot(s=>{items=s.docs.map(d=>({...d.data(),id:d.id}));if(!items.length&&!s.metadata?.fromCache)items=[...DEMO];draw()},()=>{items=[...DEMO];fromDb=false;draw()})}
  else{try{items=JSON.parse(localStorage.getItem("props")||"null")||[...DEMO]}catch(e){items=[...DEMO]}canWrite=true;draw()}
}
async function persist(p){
  if(fromDb&&db)return db.collection("propiedades").doc(p.id).set(p);
  const i=items.findIndex(x=>x.id===p.id);i<0?items.push(p):items[i]=p;try{localStorage.setItem("props",JSON.stringify(items))}catch(e){}draw()}
async function remove(id){
  if(fromDb&&db)return db.collection("propiedades").doc(id).delete();
  items=items.filter(x=>x.id!==id);try{localStorage.setItem("props",JSON.stringify(items))}catch(e){}draw()}
const comp=p=>{const k=[p.titulo,p.zona,p.precio,p.amb,p.dorm,p.banos,p.mcub,p.ant,p.desc,fotos(p).length,ll(p)?1:0];return Math.round(k.filter(v=>v!=null&&v!==""&&v!==0).length/k.length*100)};

/* ---------- tarjetas y listado ---------- */
function card(p){
  const tot=(+p.mcub||0)+(+p.mdes||0),d=ago(p.act),old=d>30,fv=favs.includes(p.id);
  const dt=[p.amb?p.amb+" amb.":"",p.dorm?p.dorm+" dorm.":"",tot?tot+" m²":""].filter(Boolean).join(" · ");
  return `<article class="card"><div class="im">${pic(p,0,"pi")}<span class="bdg">${esc(p.op)}${p.estado!=="Disponible"?" · "+esc(p.estado):""}</span><button class="fav" data-f="${esc(p.id)}" aria-label="Guardar en favoritos" aria-pressed="${fv}">${fv?"♥":"♡"}</button></div>
  <div class="bd"><div class="pr">${esc(money(p))}${p.op==="Alquiler"?" /mes":""}</div>${p.expensas?`<div class="ex">+ ${Number(p.expensas).toLocaleString("es-AR")} ARS expensas</div>`:""}
  <h3><a href="#propiedad-${esc(p.id)}">${esc(p.titulo)}</a></h3><div class="ex">${esc(p.zona)}, ${CONFIG.ciudad}</div><div class="dt">${esc(dt)}</div>
  <div class="ver ${old?"old":d===0?"hoy":""}">${old?`Sin confirmar hace ${d} días`:d===0?"Confirmada hoy":`Confirmada hace ${d} día${d>1?"s":""}`}</div></div></article>`;
}
function bindCards(root){root.addEventListener("click",e=>{const f=e.target.closest("[data-f]");if(!f)return;const id=f.dataset.f;favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];saveFavs();draw()})}
["gHome","grid"].forEach(i=>bindCards($(i)));
function renderList(){
  const g=id=>$(id).value,op=g("fOp"),tp=g("fTipo"),zn=g("fZona"),am=+g("fAmb"),mx=+g("fMax")||Infinity;
  const l=items.filter(p=>(!op||p.op===op)&&(!tp||p.tipo===tp)&&(!zn||p.zona===zn)&&(+p.amb||0)>=am&&+p.precio<=mx&&(!$("fCre").checked||p.cre)&&(!$("fMas").checked||p.mas)&&(!$("fFav").checked||favs.includes(p.id)));
  const o=g("fOrd");l.sort((a,b)=>o==="asc"?a.precio-b.precio:o==="desc"?b.precio-a.precio:new Date(b.act)-new Date(a.act));
  $("cnt").textContent=l.length+(l.length===1?" resultado":" resultados");
  $("grid").innerHTML=l.length?l.map(card).join(""):`<div class="empty">No hay propiedades con esos filtros. Probá ampliar la búsqueda o escribinos por WhatsApp.</div>`;
}
$("fil").addEventListener("input",renderList);
function zonas(){const s=$("fZona"),v=s.value;s.innerHTML='<option value="">Todas</option>'+[...new Set(items.map(p=>p.zona))].sort().map(z=>`<option>${esc(z)}</option>`).join("");s.value=v}
function renderHome(){
  const av=items.filter(p=>p.estado==="Disponible"),l=[...av].sort((a,b)=>new Date(b.act)-new Date(a.act)).slice(0,6);
  $("gHome").innerHTML=l.map(card).join("");
  const PL={Casa:"Casas",Departamento:"Departamentos",Lote:"Lotes",Quinta:"Quintas",Local:"Locales"};
  $("tHome").innerHTML=Object.keys(PL).filter(t=>av.some(p=>p.tipo===t)).map(t=>{const n=av.filter(p=>p.tipo===t).length;return `<a class="cat" href="#propiedades" data-t="${t}"><div class="ci" style="background:linear-gradient(160deg,${BG[t]})"></div><b>${PL[t]}</b><span>${n} ${n===1?"propiedad":"propiedades"}</span></a>`}).join("");
  const sv=[[STATS.anos,"años en el mercado"],[STATS.ops,"operaciones cerradas"],[av.length,"propiedades disponibles"],[new Set(av.map(p=>p.zona)).size,"zonas de "+CONFIG.ciudad]];
  $("stats2").innerHTML=sv.map(x=>{const t=statParts(x[0]),done=SEEN.has(x[1]+t.n)||!MOTION;return `<div><b data-n="${t.n}" data-k="${esc(x[1])}" data-p="${esc(t.p)}" data-s="${esc(t.s)}">${esc(t.p)}${done?t.n:0}${esc(t.s)}</b><span>${x[1]}</span></div>`}).join("");
  watchStats();
}
$("cPrev").onclick=()=>$("tHome").scrollBy({left:-280,behavior:"smooth"});$("cNext").onclick=()=>$("tHome").scrollBy({left:280,behavior:"smooth"});
$("tHome").addEventListener("click",e=>{const a=e.target.closest("[data-t]");if(a){$("fil").reset();$("fTipo").value=a.dataset.t;renderList()}});
$("hGo").onclick=()=>{$("fil").reset();$("fOp").value=$("hOp").value;$("fTipo").value=$("hTipo").value;$("fMax").value=$("hMax").value;renderList();location.hash="propiedades"};
$("nFav").onclick=()=>{$("fil").reset();$("fFav").checked=true;renderList()};

/* ---------- ficha a pantalla completa ---------- */
const ll=p=>typeof p.lat==="number"&&typeof p.lng==="number"&&isFinite(p.lat)&&isFinite(p.lng);
function parseUbi(s){s=(s||"").trim();if(!s)return null;const m=s.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/)||s.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/)||s.match(/[?&](?:q|query|ll)=(-?\d+\.\d+)(?:,|%2C)(-?\d+\.\d+)/)||s.match(/^(-?\d+(?:\.\d+)?)\s*[,;]\s*(-?\d+(?:\.\d+)?)$/);if(!m)return null;const a=+m[1],b=+m[2];return Math.abs(a)<=90&&Math.abs(b)<=180?[a,b]:null}
function mapa(p){
  if(!ll(p))return "";const e=p.ubiOculta?.012:.0035,bb=[p.lng-e,p.lat-e*.6,p.lng+e,p.lat+e*.6].map(n=>n.toFixed(5)).join("%2C"),q=p.lat+","+p.lng;
  const src=`https://www.openstreetmap.org/export/embed.html?bbox=${bb}&layer=mapnik${p.ubiOculta?"":`&marker=${p.lat}%2C${p.lng}`}`;
  return `<section class="det"><h2>Ubicación</h2><div class="st">${p.ubiOculta?"Zona aproximada. La dirección exacta se informa al coordinar la visita.":"Ubicación exacta de la propiedad."}</div><div class="mapw"><iframe title="Mapa de la propiedad" src="${src}" loading="lazy" referrerpolicy="no-referrer"></iframe></div><div class="m2"><a class="btn sm" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${q}">Abrir en Google Maps</a><a class="btn sm" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${q}">Cómo llegar</a></div></section>`}
const nf=p=>fotos(p).length||4;
function setImg(i){const p=cur;if(!p)return;gi=(i+nf(p))%nf(p);const m=$("gmn");m.querySelector(".gi,.pl").outerHTML=pic(p,gi,"gi");$("gc").textContent=`${gi+1} / ${nf(p)}`;document.querySelectorAll(".gth button").forEach((b,k)=>b.setAttribute("aria-current",k===gi))}
function similares(p){
  return items.filter(x=>x.id!==p.id&&x.estado==="Disponible").map(x=>{let s=0;if(x.op===p.op)s+=3;if(x.tipo===p.tipo)s+=3;if(x.zona===p.zona)s+=2;const r=x.precio/p.precio;if(x.moneda===p.moneda&&r>.7&&r<1.3)s+=2;if(Math.abs((x.amb||0)-(p.amb||0))<=1)s+=1;return{x,s}}).filter(o=>o.s>=4).sort((a,b)=>b.s-a.s).slice(0,4).map(o=>o.x);
}
function renderFicha(id){
  const p=items.find(x=>x.id===id),box=$("vFicha");
  if(!p){box.innerHTML=`<div class="fb"><button id="bk">← Volver</button></div><div class="fw"><div class="empty" style="grid-column:1/-1">Cargando la propiedad o ya no está disponible.</div></div>`;$("bk").onclick=back;return}
  if(!cur||cur.id!==id)gi=0;cur=p;const n=nf(p),tot=(+p.mcub||0)+(+p.mdes||0),d=ago(p.act);
  const ks=[[p.mcub?p.mcub+" m²":"",`cubiertos`],[p.mdes?p.mdes+" m²":"","descubiertos"],[p.amb||"","ambientes"],[p.dorm||"","dormitorios"],[p.banos||"","baños"],[p.coch||"","cocheras"]].filter(k=>k[0]!=="").slice(0,4);
  const tb=[["Operación",p.op],["Tipo",p.tipo],["Zona",p.zona],["Superficie total",tot?tot+" m²":"-"],["Antigüedad",p.ant!=null&&p.ant!==""?(p.ant==0?"A estrenar":p.ant+" años"):"-"],["Expensas",p.expensas?Number(p.expensas).toLocaleString("es-AR")+" ARS":"Sin expensas"],["Apto crédito",p.cre?"Sí":"No"],["Mascotas",p.mas?"Sí":"No"],["Estado",p.estado]];
  const wa=m=>waLink(m+": "+p.titulo+" ("+p.zona+")");
  const sim=similares(p);
  box.innerHTML=`<div class="fb"><button id="bk">← Volver</button><span class="logo" style="margin:0;color:var(--tx)">${esc(CONFIG.marca)}</span></div>
  <div class="fw"><section class="gal"><div class="gth">${Array.from({length:n},(_,i)=>`<button aria-label="Foto ${i+1}" data-g="${i}" aria-current="${i===gi}">${pic(p,i,"pi")}</button>`).join("")}</div>
   <div class="gmn" id="gmn">${pic(p,gi,"gi")}<button class="ar l" data-a="-1" aria-label="Foto anterior">‹</button><button class="ar r" data-a="1" aria-label="Foto siguiente">›</button><span class="gc" id="gc">${gi+1} / ${n}</span></div></section>
   <aside class="side"><div class="st">${esc(p.op)} · ${esc(p.tipo)}${p.estado!=="Disponible"?" · "+esc(p.estado):""}</div><h1>${esc(p.titulo)}</h1><div class="pr">${esc(money(p))}${p.op==="Alquiler"?" /mes":""}</div>${p.expensas?`<div class="st">+ ${Number(p.expensas).toLocaleString("es-AR")} ARS de expensas</div>`:""}
   <div class="kf">${ks.map(k=>`<div><b>${esc(k[0])}</b><span>${k[1]}</span></div>`).join("")}</div>
   <a class="btn fill" target="_blank" rel="noopener" href="${wa("Hola, consulto por")}">Consultar por WhatsApp</a><a class="btn" target="_blank" rel="noopener" href="${wa("Hola, quiero coordinar una visita a")}">Pedir una visita</a>
   <button class="btn" data-f="${esc(p.id)}">${favs.includes(p.id)?"♥ Guardada":"♡ Guardar"}</button>
   <div class="st">${esc(p.zona)}, ${CONFIG.ciudad} · ${d===0?"Confirmada hoy por la inmobiliaria":`Confirmada hace ${d} día${d>1?"s":""}`}${d>30?". Consultá disponibilidad.":""}</div></aside>
   <section class="det">${p.desc?`<h2>Descripción</h2><p>${esc(p.desc)}</p>`:""}<h2>Características</h2><div class="tb">${tb.map(r=>`<b>${esc(r[0])}</b><span>${esc(r[1])}</span>`).join("")}</div></section>${mapa(p)}</div>
  ${sim.length?`<div class="sim"><h2>Propiedades similares</h2><div class="grid" id="gSim">${sim.map(card).join("")}</div></div>`:""}`;
  $("bk").onclick=back;
  box.querySelector(".gal").onclick=e=>{const g=e.target.closest("[data-g]"),a=e.target.closest("[data-a]");if(g)setImg(+g.dataset.g);if(a)setImg(gi+ +a.dataset.a)};
  box.querySelector(".side [data-f]").onclick=e=>{favs=favs.includes(p.id)?favs.filter(x=>x!==p.id):[...favs,p.id];saveFavs();e.currentTarget.textContent=favs.includes(p.id)?"♥ Guardada":"♡ Guardar"};
  if($("gSim"))bindCards($("gSim"));
}
const back=()=>{history.length>1?history.back():(location.hash="propiedades")};
document.addEventListener("keydown",e=>{if(!$("vFicha").classList.contains("hid")){if(e.key==="ArrowRight")setImg(gi+1);if(e.key==="ArrowLeft")setImg(gi-1);if(e.key==="Escape")back()}});

/* ---------- panel ---------- */
function meter(){const k=["titulo","zona","precio","amb","dorm","banos","mcub","ant","desc","fotos","ubi"],n=k.filter(i=>String($(i).value).trim()!=="").length,pc=Math.round(n/k.length*100);$("mt").style.width=pc+"%";$("mtx").textContent=`Aviso completo al ${pc}%. Con más datos y fotos recibís más consultas.`}
$("pf").addEventListener("input",meter);
const FLD=["titulo","op","tipo","zona","precio","moneda","expensas","amb","dorm","banos","coch","mcub","mdes","ant","estado","desc"];
$("pf").addEventListener("submit",async e=>{
  e.preventDefault();const p={id:editId||"p"+Date.now().toString(36),act:today(),cre:$("cre").checked,mas:$("mas").checked};
  FLD.forEach(k=>{const v=$(k).value.trim();p[k]=NUM.includes(k)?(v===""?null:+v):v});
  const uv=$("ubi").value.trim(),u=parseUbi(uv);if(uv&&!u){alert("No pude leer la ubicación. Pegá el link largo de Google Maps (no el acortado) o las coordenadas, por ejemplo: -35.5736, -58.0100");return}
  p.lat=u?u[0]:null;p.lng=u?u[1]:null;p.ubiOculta=$("ubiO").checked;
  p.fotos=$("fotos").value.split("\n").map(s=>s.trim()).filter(s=>/^https:\/\//.test(s));
  $("sv").disabled=true;try{await persist(p);editId=null;$("pf").reset();location.hash="panel"}catch(err){alert("No se pudo guardar: "+(err.message||err.code||"error"))}$("sv").disabled=false});
function edit(id){const p=items.find(x=>x.id===id);if(!p)return;editId=id;location.hash="panel-nueva";FLD.forEach(k=>$(k).value=p[k]??"");$("cre").checked=!!p.cre;$("mas").checked=!!p.mas;$("fotos").value=fotos(p).join("\n");$("ubi").value=ll(p)?p.lat+", "+p.lng:"";$("ubiO").checked=!!p.ubiOculta;$("fTitle").textContent="Editando propiedad";$("sv").textContent="Guardar cambios";meter()}
function renderPanel(){
  const act=items.filter(p=>p.estado==="Disponible").length,res=items.filter(p=>p.estado==="Reservada").length,ven=items.filter(p=>ago(p.act)>30).length,avg=items.length?Math.round(items.reduce((s,p)=>s+comp(p),0)/items.length):0;
  $("stats").innerHTML=[[act,"disponibles"],[res,"reservadas"],[ven,"sin confirmar (+30 días)"],[avg+"%","completitud promedio"]].map(s=>`<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join("");
  $("renew").classList.toggle("hid",!ven);
  $("lst").innerHTML=items.length?items.map(p=>{const d=ago(p.act);return `<div class="it"><div><b>${esc(p.titulo)}</b><br><small>${esc(p.op)} · ${esc(p.zona)} · ${esc(money(p))} · ${esc(p.estado)} · completitud ${comp(p)}% · confirmada hace ${d} d${d>30?" (vencida)":""}</small></div><div class="acts"><a class="btn sm" href="#propiedad-${esc(p.id)}">Ver</a><button class="btn sm" data-k="${esc(p.id)}">Sigue vigente</button><button class="btn sm" data-e="${esc(p.id)}">Editar</button><button class="btn sm red" data-x="${esc(p.id)}">Eliminar</button></div></div>`}).join(""):`<div class="empty">Todavía no cargaste propiedades.</div>`;
  const w=canWrite;$("pOk").classList.toggle("hid",!w);$("gate").classList.toggle("hid",w);
  $("adNote").textContent=fromDb?"Los cambios se publican al instante en la web.":"Modo prueba: las propiedades se guardan solo en este navegador.";
}
$("lst").addEventListener("click",async e=>{
  const k=e.target.closest("[data-k]"),ed=e.target.closest("[data-e]"),x=e.target.closest("[data-x]");
  if(k){const p=items.find(i=>i.id===k.dataset.k);if(p)await persist({...p,act:today()})}
  if(ed)edit(ed.dataset.e);
  if(x&&x.dataset.armed)await remove(x.dataset.x);else if(x){x.dataset.armed=1;x.textContent="Confirmar";setTimeout(()=>{x.dataset.armed="";x.textContent="Eliminar"},3000)}
});
$("renew").onclick=async()=>{for(const p of items.filter(p=>ago(p.act)>30))await persist({...p,act:today()})};
$("seed").onclick=async()=>{for(const p of DEMO)await persist({...p,act:today()})};
$("pNew").onclick=()=>{editId=null;$("pf").reset();$("fTitle").textContent="Cargar propiedad";$("sv").textContent="Publicar propiedad";meter()};

/* ---------- navegación por hash ---------- */
function view(){const h=location.hash.slice(1)||"inicio";return h.startsWith("propiedad-")?["ficha",h.slice(10)]:[["propiedades","panel","panel-nueva"].includes(h)?h:"inicio"]}
let lastV="";
function draw(){
  const [v,id]=view();zonas();renderHome();renderList();renderPanel();
  const show={inicio:"vInicio",propiedades:"vList",panel:"vPanel","panel-nueva":"vPanel",ficha:"vFicha"};
  ["vInicio","vList","vPanel","vFicha"].forEach(x=>$(x).classList.toggle("hid",x!==show[v]));
  $("hd").classList.toggle("hid",v==="ficha");document.body.classList.toggle("lock",v==="ficha");
  const nav=v==="panel-nueva"?"panel":v;document.querySelectorAll(".nv a[data-r]").forEach(a=>a.toggleAttribute("aria-current",a.dataset.r===nav)||0);
  document.querySelectorAll("[data-r]").forEach(a=>{a.dataset.r===v?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")});
  $("nAcc").textContent=canWrite?"Mi panel":"Acceso inmobiliaria";
  $("pLst").classList.toggle("hid",v==="panel-nueva");$("pNue").classList.toggle("hid",v!=="panel-nueva");
  if(v==="ficha")renderFicha(id);
  if(lastV!==v+(id||"")){scrollTo(0,0);if(v==="ficha")$("vFicha").scrollTop=0}lastV=v+(id||"");
}
addEventListener("hashchange",draw);
initReveal();meter();draw();init();