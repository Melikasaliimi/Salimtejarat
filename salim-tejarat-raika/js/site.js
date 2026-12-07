/* رفتار سایت: منو، زیرمنو، فیلتر، انیمیشن‌ها و فرم (متن‌ها از HTML می‌آیند) */
(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const header = $('header'), sub = $('#subbar');
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;

  $('#menuBtn').addEventListener('click', () => $('#nav').classList.toggle('open'));

  /* زیرمنوی دسته‌ها: باز و بسته شدن نرم، با کمی تأخیر تا با حرکت سریع موس چشمک نزند */
  let open = null, tOpen, tClose, tClear;
  const setOpen = id => {
    clearTimeout(tClear); open = id;
    $$('.catbtn').forEach(b => b.setAttribute('aria-expanded', String(b.dataset.c === id)));
    if (id) {
      sub.innerHTML = `<div class="sub-in"><div class="wrap">${$(`#subs ul[data-c="${id}"]`).outerHTML}</div></div>`;
      sub.querySelectorAll('li').forEach((li, i) => li.style.setProperty('--i', i));
      sub.classList.add('open');
    } else {
      sub.classList.remove('open');
      tClear = setTimeout(() => { if (!open) sub.innerHTML = ''; }, 800);
    }
  };
  const hover = matchMedia('(hover:hover)').matches;
  $('#catbar').addEventListener('click', e => { const b = e.target.closest('.catbtn'); if (b) setOpen(open === b.dataset.c && !hover ? null : b.dataset.c); });
  if (hover) {
    $('#catbar').addEventListener('mouseover', e => {
      const b = e.target.closest('.catbtn'); if (!b || open === b.dataset.c) return;
      clearTimeout(tClose); clearTimeout(tOpen);
      tOpen = setTimeout(() => setOpen(b.dataset.c), open ? 0 : 130);
    });
    header.addEventListener('mouseenter', () => clearTimeout(tClose));
    header.addEventListener('mouseleave', () => { clearTimeout(tOpen); tClose = setTimeout(() => setOpen(null), 280); });
  }
  document.addEventListener('click', e => { if (!e.target.closest('header')) setOpen(null); const d = $('.lang'); if (d && !e.target.closest('.lang')) d.open = false; });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(null); });

  /* فیلتر محصولات با ظاهر شدن نرم کارت‌ها */
  const filters = $('.filters');
  if (filters) filters.addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    $$('.chip').forEach(c => c.classList.toggle('on', c === b));
    let k = 0;
    $$('.pc').forEach(c => {
      c.classList.remove('rv', 'in', 'pop');
      c.hidden = b.dataset.f !== 'all' && c.dataset.c !== b.dataset.f;
      if (!c.hidden) { void c.offsetWidth; c.style.setProperty('--i', k++); c.classList.add('pop'); }
    });
  });

  /* نور ملایم طلایی که روی کارت دنبال موس حرکت می‌کند */
  $$('.pc').forEach(c => c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px'); }));

  /* هدر کوچک‌شونده و دکمه‌های شناور */
  const onScroll = () => { header.classList.toggle('scrolled', scrollY > 30); const f = $('#float'); if (f) f.classList.toggle('show', scrollY > 260); };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ظاهر شدن بخش‌ها هنگام اسکرول */
  const watch = (els, fn, th) => {
    if (!('IntersectionObserver' in window) || reduce) return els.forEach(e => fn(e, true));
    const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { fn(e.target); o.unobserve(e.target); } }), { threshold: th });
    els.forEach(e => o.observe(e));
  };
  const els = $$('section .wrap>h2,section .wrap>.lead,.filters,.grid3,.steps,.form-box,.pp>*');
  els.forEach(e => e.classList.add('reveal'));
  watch(els, (e, now) => e.classList.add('in'), .1);

  const cards = $$('.pc');
  if (!reduce) cards.forEach(c => c.classList.add('rv'));
  watch(cards, (c, now) => {
    const i = cards.indexOf(c);
    c.style.transitionDelay = (i % 4) * 90 + 'ms'; c.classList.add('in');
    setTimeout(() => { c.classList.remove('rv', 'in'); c.style.transitionDelay = ''; }, 1300);
  }, .12);

  /* شمارش نرم اعداد آمار */
  watch($$('.stat b'), (el, now) => {
    if (now) return;
    const n = +el.dataset.n, t0 = performance.now();
    const step = t => { const p = Math.min((t - t0) / 1400, 1); el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))).toLocaleString(el.dataset.loc); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }, .6);

  /* فرم استعلام: پیام آماده را در واتساپ باز می‌کند */
  const form = $('#inqForm');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    const v = id => document.getElementById(id).value.trim();
    const text = `Export inquiry: ${v('product')} [${document.documentElement.lang}]\nName: ${v('name')}\nCompany: ${v('company')}\nCountry: ${v('country')}\nPhone: ${v('phone')}\nQuantity: ${v('qty')}\nIncoterms: ${v('inco')}\nDetails: ${v('msg')}\nPage: ${location.href}`;
    window.open(`https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(text)}`, '_blank');
    $('#formMsg').textContent = form.dataset.ok;
  });
})();
