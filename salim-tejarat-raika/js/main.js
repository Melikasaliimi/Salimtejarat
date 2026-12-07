let lang = localStorage.getItem("lang") || "fa";
let openCat = null;
const $ = id => document.getElementById(id);

/* نوار دسته‌ها و زیرمنو */
function buildBar(){
  $("catbar").innerHTML = CATS.map(c => `<li><button type="button" class="catbtn" data-c="${c.id}" aria-expanded="false">${c[lang]}</button></li>`).join("");
  setOpen(openCat);
}
function setOpen(id){
  openCat = id;
  document.querySelectorAll(".catbtn").forEach(b => b.setAttribute("aria-expanded", String(b.dataset.c === id)));
  const c = CATS.find(x => x.id === id), sub = $("subbar");
  sub.hidden = !c;
  sub.innerHTML = c ? `<div class="wrap"><ul>${c.items.map(i => `<li><a href="#/p/${i.id}">${i[lang]}</a></li>`).join("")}</ul></div>` : "";
}
const canHover = window.matchMedia("(hover:hover)").matches;
$("catbar").addEventListener("click", e => { const b = e.target.closest(".catbtn"); if (b) setOpen(openCat === b.dataset.c && !canHover ? null : b.dataset.c); });
if (canHover){
  $("catbar").addEventListener("mouseover", e => { const b = e.target.closest(".catbtn"); if (b && openCat !== b.dataset.c) setOpen(b.dataset.c); });
  document.querySelector("header").addEventListener("mouseleave", () => setOpen(null));
}
document.addEventListener("click", e => { if (!e.target.closest("header")) setOpen(null); });
$("subbar").addEventListener("click", e => { if (e.target.closest("a")) setOpen(null); });
document.addEventListener("keydown", e => { if (e.key === "Escape") setOpen(null); });

/* بخش محصولات صفحه اصلی: فیلتر، کارت‌ها، آمار و نوار متحرک */
let filter = "all";
const num = n => lang === "fa" ? n.toLocaleString("fa-IR") : n;
function renderHome(){
  const t = T[lang];
  $("filters").innerHTML = [["all",t.all],...CATS.map(c => [c.id,c[lang]])].map(([id,n]) => `<button type="button" class="chip${id === filter ? " on" : ""}" data-f="${id}">${n}</button>`).join("");
  $("cats").innerHTML = CATS.filter(c => filter === "all" || c.id === filter).flatMap(c => c.items.map(i =>
    `<a class="pc" data-c="${c.id}" href="#/p/${i.id}"><div class="pc-img" style="--img:url(images/products/${i.id}.jpg)"></div>
     <div class="pc-body"><span class="pc-tag">${c[lang]}</span><h3>${i[lang]}</h3><p>${i.d[lang]}</p><span class="pc-go">${t.view}</span></div></a>`)).join("");
  $("stats").innerHTML = [[num(CATS.length),t.st1],[num(CATS.reduce((n,c) => n + c.items.length,0)),t.st2],[t.st3v,t.st3],[t.st4v,t.st4]]
    .map(([b,s]) => `<div class="stat"><b>${b}</b><span>${s}</span></div>`).join("");
  const names = CATS.flatMap(c => c.items.map(i => `<span>${i[lang]}</span>`)).join("");
  $("track").innerHTML = names + names;
}
$("filters").addEventListener("click", e => { const b = e.target.closest(".chip"); if (b){ filter = b.dataset.f; renderHome(); } });

/* انیمیشن ظاهر شدن هنگام اسکرول و کوچک شدن هدر */
const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } }), {threshold:.1}) : null;
function initFx(){
  document.querySelectorAll("section .wrap>h2,section .wrap>.lead,.filters,#cats,.grid3,.steps,.form-box,.pp>*").forEach(el => {
    if (el.classList.contains("reveal")) return;
    el.classList.add("reveal"); io ? io.observe(el) : el.classList.add("in");
  });
}
window.addEventListener("scroll", () => document.querySelector("header").classList.toggle("scrolled", scrollY > 30), {passive:true});

/* صفحه هر محصول */
function renderProduct(c,i){
  const t = T[lang], name = i[lang];
  const steps = [1,2,3,4].map(n => `<li><h3>${t["s"+n+"h"]}</h3><p>${t["s"+n+"p"]}</p></li>`).join("");
  const others = c.items.filter(x => x.id !== i.id).map(x => `<a href="#/p/${x.id}">${x[lang]}</a>`).join("");
  $("pp").innerHTML = `<div class="pp-hero" data-c="${c.id}" style="--img:url(images/products/${i.id}.jpg)"><div class="wrap">
    <p class="crumb"><a href="#products">${t.nav_products}</a> / ${c[lang]} / ${name}</p>
    <h1>${t.pp_h(name)}</h1>
    <p class="lead">${i.d[lang]}</p></div></div><div class="wrap pp">
    <h2>${t.pp_how}</h2><ol class="steps">${steps}</ol>
    <div class="two"><div><h2>${t.pp_pack}</h2><p>${i.p[lang]}</p></div>
    <div><h2>${t.pp_docs}</h2><ul class="docs">${c.docs[lang].map(d => `<li>${d}</li>`).join("")}</ul></div></div>
    <p class="note2">${t.pp_note}</p>
    <div class="cta"><h2>${t.pp_cta}</h2><div class="actions">
      <a class="btn btn-gold" href="#inquiry" data-prefill="${name}">${t.cta_inquiry}</a>
      <a class="btn btn-wa" target="_blank" rel="noopener" href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t.wa_msg(name))}">WhatsApp</a></div></div>
    ${others ? `<h2>${t.pp_more}</h2><p class="others">${others}</p>` : ""}</div>`;
  document.title = t.pp_title(name);
  const md = document.querySelector('meta[name="description"]');
  if (md) md.content = `${t.pp_h(name)}. ${i.d[lang]}`;
}

/* مسیریابی با hash: #/p/eggs صفحه محصول است */
function route(){
  const m = location.hash.match(/^#\/p\/([\w-]+)/);
  const found = m && CATS.map(c => [c, c.items.find(x => x.id === m[1])]).find(x => x[1]);
  if (found){
    $("home").hidden = true; $("pp").hidden = false;
    renderProduct(found[0], found[1]);
    window.scrollTo(0,0);
  } else {
    $("home").hidden = false; $("pp").hidden = true;
    document.title = T[lang].title;
    const el = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (el) el.scrollIntoView();
  }
  initFx();
}

function render(){
  const t = T[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(el => { if (typeof t[el.dataset.i18n] === "string") el.textContent = t[el.dataset.i18n]; });
  $("langBtn").textContent = lang === "fa" ? "English" : "فارسی";
  buildBar(); renderHome(); route();
}
document.addEventListener("click", e => { const a = e.target.closest("[data-prefill]"); if (a) $("product").value = a.dataset.prefill; });
window.addEventListener("hashchange", route);

document.getElementById("langBtn").addEventListener("click", () => {
  lang = lang === "fa" ? "en" : "fa"; localStorage.setItem("lang", lang); render();
});
document.getElementById("menuBtn").addEventListener("click", () => document.getElementById("nav").classList.toggle("open"));
document.querySelectorAll("nav a").forEach(a => a.addEventListener("click", () => document.getElementById("nav").classList.remove("open")));

/* فرم: پیام آماده را در واتساپ باز می‌کند (بدون نیاز به سرور) */
document.getElementById("inqForm").addEventListener("submit", e => {
  e.preventDefault();
  const v = id => document.getElementById(id).value.trim();
  const text = `Inquiry / استعلام\nName: ${v("name")}\nCompany: ${v("company")}\nCountry: ${v("country")}\nPhone: ${v("phone")}\nProduct: ${v("product")}\nQuantity: ${v("qty")}\nIncoterms: ${v("inco")}\nDetails: ${v("msg")}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank");
  document.getElementById("formMsg").textContent = T[lang].ok;
});

render();
