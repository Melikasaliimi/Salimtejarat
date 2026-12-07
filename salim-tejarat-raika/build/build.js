/* ساخت سایت: node build/build.js  ->  برای هر زبان یک صفحه اصلی و برای هر محصول یک صفحه مستقل می‌سازد */
const fs = require('fs'), path = require('path');
const C = require('./content.js');
const ROOT = path.join(__dirname, '..');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const fill = (s, n) => s.replace(/\{n\}/g, n);
const write = (rel, html) => { const f = path.join(ROOT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); };
const urlOf = (l, slug) => `/${l}/` + (slug ? `products/${slug}/` : '');
const FONTS = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Inter:wght@400;600;700&family=Vazirmatn:wght@400;600;800&display=swap';
const allItems = C.CATS.flatMap(c => c.items.map(i => ({ c, i })));

function head(lang, base, title, desc, slug, ld) {
  const alts = C.LANGS.map(l => `<link rel="alternate" hreflang="${l.code}" href="${C.SITE_URL}${urlOf(l.code, slug)}">`).join('\n')
    + `\n<link rel="alternate" hreflang="x-default" href="${C.SITE_URL}${urlOf('en', slug)}">`;
  return `<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${C.SITE_URL}${urlOf(lang.code, slug)}">
${alts}
<meta property="og:type" content="website"><meta property="og:site_name" content="${esc(C.UI[lang.code].brand)}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${C.SITE_URL}${urlOf(lang.code, slug)}"><meta property="og:locale" content="${lang.og}">
<meta name="theme-color" content="#08142A">
<link rel="icon" href="${base}images/logo.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${FONTS}" rel="stylesheet">
<link rel="stylesheet" href="${base}css/style.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script>`;
}

function chrome(lang, base, slug, u) {
  const L = lang.code, home = `${base}${L}/`;
  const langs = C.LANGS.map(l => `<li><a href="${base}${l.code}/${slug ? `products/${slug}/` : ''}" hreflang="${l.code}" lang="${l.code}"${l.code === L ? ' aria-current="true"' : ''}>${l.name}</a></li>`).join('');
  const cats = C.CATS.map(c => `<li><button type="button" class="catbtn" data-c="${c.id}" aria-expanded="false">${c.name[L]}</button></li>`).join('');
  const subs = C.CATS.map(c => `<ul data-c="${c.id}">${c.items.map(i => `<li><a href="${base}${L}/products/${i.id}/">${i.name[L]}</a></li>`).join('')}</ul>`).join('');
  const header = `<header>
  <div class="wrap bar">
    <a class="logo" href="${home}" aria-label="${esc(u.brand)}"><img src="${base}images/logo.svg" width="38" height="38" alt=""><span><span>${u.brand}</span><small>SALIM TEJARAT RAIKA</small></span></a>
    <nav id="nav"><ul>
      <li><a href="${home}#products">${u.nav_products}</a></li><li><a href="${home}#how">${u.nav_how}</a></li><li><a href="${home}#why">${u.nav_why}</a></li>
      <li><a href="${home}#inquiry">${u.nav_inquiry}</a></li><li><a href="#contact">${u.nav_contact}</a></li></ul></nav>
    <div class="tools"><details class="lang"><summary>${lang.name}</summary><ul>${langs}</ul></details><button class="menu-toggle" id="menuBtn" aria-label="menu">☰</button></div>
  </div>
  <div class="catbar"><div class="wrap"><ul id="catbar">${cats}</ul></div><div class="subbar" id="subbar"></div></div>
  <div id="subs" hidden>${subs}</div>
</header>`;
  const S = C.SETTINGS, wa = `https://wa.me/${S.whatsapp}`, tel = p => p.replace(/[^\d+]/g, '');
  const ext = (href, label) => `<a href="${href}" target="_blank" rel="noopener">${label}</a>`;
  const socials = [ext(wa, 'WhatsApp'), S.telegram && ext(`https://t.me/${S.telegram}`, 'Telegram'), S.instagram && ext(`https://instagram.com/${S.instagram}`, 'Instagram'), S.linkedin && ext(S.linkedin, 'LinkedIn')].filter(Boolean).join('');
  const footer = `<footer id="contact"><div class="wrap"><div class="fgrid">
  <div><h3>${u.brand}</h3><p>${u.foot_about}</p>${S.owner[L] ? `<p class="owner">${S.owner[L]}</p>` : ''}</div>
  <div><h3>${u.foot_contact}</h3>${S.phones.map(p => `<a href="tel:${tel(p)}" dir="ltr">${p}</a>`).join('')}${S.email ? `<a href="mailto:${S.email}">${S.email}</a>` : ''}${S.address[L] ? `<p>${S.address[L]}</p>` : ''}</div>
  <div><h3>${u.foot_social}</h3>${socials}</div>
  </div><p class="copy">© 2026 ${u.brand}</p></div></footer>
<div class="float" id="float"><a class="wa" href="${wa}" target="_blank" rel="noopener" aria-label="WhatsApp">WA</a><a class="tel" href="tel:${tel(S.phones[0])}" aria-label="Call">☎</a></div>`;
  return { header, footer };
}

function form(u, preset) {
  return `<section id="inquiry"><div class="wrap"><div class="form-box"><div><h2>${u.inq_h}</h2><p>${u.inq_p}</p></div>
<form id="inqForm" data-wa="${C.WHATSAPP}" data-ok="${esc(u.ok)}">
<div><label for="name">${u.l_name}</label><input id="name" required></div>
<div><label for="company">${u.l_company}</label><input id="company"></div>
<div><label for="country">${u.l_country}</label><input id="country" required></div>
<div><label for="phone">${u.l_phone}</label><input id="phone" required inputmode="tel" dir="ltr"></div>
<div class="full"><label for="product">${u.l_product}</label><input id="product" required value="${esc(preset || '')}"></div>
<div><label for="qty">${u.l_qty}</label><input id="qty"></div>
<div><label for="inco">Incoterms</label><select id="inco"><option>FOB</option><option>CIF</option><option>CFR</option><option>EXW</option><option>DAP</option></select></div>
<div class="full"><label for="msg">${u.l_msg}</label><textarea id="msg"></textarea></div>
<div class="full"><button class="btn btn-gold" type="submit">${u.send}</button><p class="note">${u.note}</p><p id="formMsg" role="status"></p></div>
</form></div></div></section>`;
}

const page = (lang, base, hd, body, ch) => `<!DOCTYPE html>
<html lang="${lang.code}" dir="${lang.dir}">
<head>
${hd}
</head>
<body>
${ch.header}
<main id="top">
${body}
</main>
${ch.footer}
<script src="${base}js/site.js"></script>
</body>
</html>
`;

function home(lang) {
  const L = lang.code, u = C.UI[L], base = '../', ch = chrome(lang, base, '', u);
  const num = n => n.toLocaleString(lang.loc);
  const st = n => `<b data-n="${n}" data-loc="${lang.loc}">${num(n)}</b>`;
  const cards = allItems.map(({ c, i }) => `<a class="pc" data-c="${c.id}" href="${base}${L}/products/${i.id}/"><span class="pc-tag">${c.name[L]}</span><h3>${i.name[L]}</h3><p>${i.intro[L]}</p><span class="pc-go">${u.view}</span></a>`).join('');
  const chips = `<button type="button" class="chip on" data-f="all">${u.all}</button>` + C.CATS.map(c => `<button type="button" class="chip" data-f="${c.id}">${c.name[L]}</button>`).join('');
  const names = allItems.map(({ i }) => `<span>${i.name[L]}</span>`).join('');
  const body = `<div id="home">
<section class="hero"><div class="wrap"><h1>${u.h1}</h1><p>${u.hero_p}</p>
<div class="actions"><a class="btn btn-gold" href="#inquiry">${u.cta_inquiry}</a><a class="btn btn-line" href="https://wa.me/${C.WHATSAPP}" target="_blank" rel="noopener">${u.cta_wa}</a></div></div></section>
<div class="stats"><div class="wrap"><div class="stat">${st(C.CATS.length)}<span>${u.st1}</span></div><div class="stat">${st(allItems.length)}<span>${u.st2}</span></div><div class="stat">${st(C.LANGS.length)}<span>${u.st5}</span></div></div></div>
<div class="marquee" aria-hidden="true"><div class="track">${names}${names}</div></div>
<section id="products"><div class="wrap"><h2>${u.prod_h}</h2><div class="filters">${chips}</div><div class="cats">${cards}</div></div></section>
<section class="why" id="why"><div class="wrap"><h2>${u.why_h}</h2><p class="lead">${u.about}</p>
<div class="grid3"><div><h3>${u.w1h}</h3></div><div><h3>${u.w2h}</h3></div><div><h3>${u.w3h}</h3></div><div><h3>${u.w4h}</h3></div></div></div></section>
<section id="how"><div class="wrap"><h2>${u.how_h}</h2><ol class="steps"><li><h3>${u.s1h}</h3></li><li><h3>${u.s2h}</h3></li><li><h3>${u.s3h}</h3></li><li><h3>${u.s4h}</h3></li></ol></div></section>
${form(u)}
</div>`;
  const ld = { '@context': 'https://schema.org', '@type': 'Organization', name: u.brand, url: C.SITE_URL + urlOf(L), areaServed: ['Iraq', 'Afghanistan', 'Turkey'], telephone: C.SETTINGS.phones[0], ...(C.SETTINGS.email ? { email: C.SETTINGS.email } : {}) };
  write(`${L}/index.html`, page(lang, base, head(lang, base, u.home_title, u.home_meta, '', ld), body, ch));
}

function product(lang, { c, i }) {
  const L = lang.code, u = C.UI[L], base = '../../../', ch = chrome(lang, base, i.id, u);
  const n = i.name[L], docs = ['fa', 'en'].includes(L) ? c.docs[L] : u.docs, pack = ['fa', 'en'].includes(L) ? i.pack[L] : u.pack_gen;
  const others = c.items.filter(x => x.id !== i.id).map(x => `<a href="${base}${L}/products/${x.id}/">${x.name[L]}</a>`).join('');
  const body = `<section class="pp-hero"><div class="wrap">
<p class="crumb"><a href="${base}${L}/">${u.nav_products}</a> / ${c.name[L]} / ${n}</p><h1>${fill(u.h1p, n)}</h1><p class="lead">${i.intro[L]}</p></div></section>
<div class="wrap pp"><p class="lead">${fill(u.markets, n)}</p>
<h2>${u.how_h}</h2><ol class="steps"><li><h3>${u.s1h}</h3></li><li><h3>${u.s2h}</h3></li><li><h3>${u.s3h}</h3></li><li><h3>${u.s4h}</h3></li></ol>
<div class="two"><div><h2>${u.pp_pack}</h2><p>${pack}</p></div><div><h2>${u.pp_docs}</h2><ul class="docs">${docs.map(d => `<li>${d}</li>`).join('')}</ul></div></div>
<p class="note2">${u.pp_note}</p>
<h2>${u.pp_more}</h2><p class="others">${others}</p></div>
${form(u, n)}`;
  const ld = [
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: u.brand, item: C.SITE_URL + urlOf(L) },
      { '@type': 'ListItem', position: 2, name: c.name[L] },
      { '@type': 'ListItem', position: 3, name: n, item: C.SITE_URL + urlOf(L, i.id) }] },
    { '@context': 'https://schema.org', '@type': 'Service', name: fill(u.h1p, n), description: i.intro[L], serviceType: n, areaServed: ['Iraq', 'Afghanistan', 'Turkey'], provider: { '@type': 'Organization', name: u.brand, url: C.SITE_URL + urlOf(L) } }];
  write(`${L}/products/${i.id}/index.html`, page(lang, base, head(lang, base, fill(u.t_title, n), fill(u.t_meta, n), i.id, ld), body, ch));
}

C.LANGS.forEach(l => { home(l); allItems.forEach(x => product(l, x)); });

/* sitemap.xml و robots.txt و صفحه ریشه */
const loc = slug => C.LANGS.map(l => `<xhtml:link rel="alternate" hreflang="${l.code}" href="${C.SITE_URL}${urlOf(l.code, slug)}"/>`).join('') + `<xhtml:link rel="alternate" hreflang="x-default" href="${C.SITE_URL}${urlOf('en', slug)}"/>`;
const slugs = ['', ...allItems.map(x => x.i.id)];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
  slugs.flatMap(s => C.LANGS.map(l => `<url><loc>${C.SITE_URL}${urlOf(l.code, s)}</loc>${loc(s)}</url>`)).join('\n') + '\n</urlset>\n');
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${C.SITE_URL}/sitemap.xml\n`);
write('index.html', `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Salim Tejarat Raika</title><meta name="robots" content="noindex,follow"><link rel="canonical" href="${C.SITE_URL}/en/">
<script>var m={fa:'fa',ar:'ar',tr:'tr',ku:'ckb',ckb:'ckb'},c=(navigator.language||'en').slice(0,2);location.replace('en/'.replace('en',m[c]||'en')+'');</script>
<noscript><meta http-equiv="refresh" content="0;url=en/"></noscript></head>
<body>${C.LANGS.map(l => `<a href="${l.code}/">${l.name}</a>`).join(' ')}</body></html>
`);
console.log('pages:', C.LANGS.length * (1 + allItems.length));
