(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---- Header : clair quand on dépasse le hero ---- */
  const header = $('#header');
  const hero = $('#top');
  const solid = header.hasAttribute('data-solid');
  const onScroll = () => {
    if (solid) return;
    const limit = hero ? hero.offsetHeight - 120 : 80;
    header.classList.toggle('is-light', window.scrollY > limit && window.innerWidth > 900);
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  /* ---- Méga menu ---- */
  const trigger = $('#mega-trigger');
  const mega = $('#mega');
  const menu = $('#menu-mobile');
  const burger = $('.burger');
  const setMega = (open) => {
    mega.hidden = !open;
    trigger.setAttribute('aria-expanded', String(open));
  };
  trigger.addEventListener('click', () => setMega(mega.hidden));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!mega.hidden) { setMega(false); trigger.focus(); }
      if (!menu.hidden) closeMenu();
    }
  });
  document.addEventListener('click', (e) => {
    if (!mega.hidden && !mega.contains(e.target) && !trigger.contains(e.target)) setMega(false);
  });
  $$('a', mega).forEach((a) => a.addEventListener('click', () => setMega(false)));

  /* ---- Menu mobile ---- */
  const closeMenu = () => {
    menu.hidden = true;
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Ouvrir le menu');
    document.body.classList.remove('is-locked');
  };
  burger.addEventListener('click', () => {
    const open = menu.hidden;
    menu.hidden = !open;
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    document.body.classList.toggle('is-locked', open);
  });
  $$('a', menu).forEach((a) => a.addEventListener('click', closeMenu));
  $$('.acc__btn', menu).forEach((btn) => {
    btn.addEventListener('click', () => {
      const panel = btn.nextElementSibling;
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      panel.hidden = !open;
      $('use', btn).setAttribute('href', `/assets/icons.svg#i-${open ? 'minus' : 'plus'}`);
    });
  });

  /* ---- Filtres de la galerie ---- */
  const buttons = $$('[data-filter]');
  const items = $$('.g');
  const empty = $('#gal-empty');
  const applyFilter = (f) => {
    let shown = 0;
    items.forEach((it) => {
      const ok = f === 'tous' || it.dataset.cat.split(' ').includes(f);
      it.hidden = !ok;
      if (ok) shown++;
    });
    buttons.forEach((b) => {
      const on = b.dataset.filter === f;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    empty.hidden = shown > 0;
  };
  buttons.forEach((b) => b.addEventListener('click', () => applyFilter(b.dataset.filter)));
  $$('[data-filter-link]').forEach((a) =>
    a.addEventListener('click', () => applyFilter(a.dataset.filterLink)));
  if (buttons.length) {
    const wanted = new URLSearchParams(location.search).get('filtre');
    if (wanted && buttons.some((b) => b.dataset.filter === wanted)) applyFilter(wanted);
  }

  /* ---- Formulaire : validation accessible (RGAA) ---- */
  const form = $('#form');
  const status = $('#form-status');
  if (form) {
  const rules = {
    nom: (v) => v.trim().length > 1,
    tel: (v) => /^(?:\+33|0033|0)\s?[1-9](?:[\s.-]?\d{2}){4}$/.test(v.trim()),
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
    type: (v) => v !== '',
    projet: (v) => v.trim().length > 5,
  };
  const check = (name) => {
    const el = form.elements[name];
    const ok = rules[name](el.value);
    const err = $(`#err-${name}`);
    el.setAttribute('aria-invalid', String(!ok));
    err.hidden = ok;
    return ok;
  };
  Object.keys(rules).forEach((n) =>
    form.elements[n].addEventListener('blur', () => check(n)));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const bad = Object.keys(rules).filter((n) => !check(n));
    status.hidden = false;
    if (bad.length) {
      status.textContent = `${bad.length} champ${bad.length > 1 ? 's' : ''} à corriger avant l'envoi.`;
      form.elements[bad[0]].focus();
      return;
    }
    // TODO : brancher l'envoi (endpoint serveur ou service de formulaires hébergé dans l'UE).
    status.textContent = "Merci, votre demande est prête à être envoyée. L'envoi sera relié au serveur lors de la mise en ligne.";
    form.reset();
  });
  }

  /* ---- Cookies : refus aussi visible que l'acceptation, choix mémorisé ---- */
  const cookies = $('#cookies');
  const KEY = 'artirenov-cookies';
  const read = () => { try { return localStorage.getItem(KEY); } catch (_) { return null; } };
  const label = { accept: 'tout accepté', refuse: 'tout refusé' };
  const showState = () => { const el = $('#cookie-state'); if (el) el.textContent = label[read()] || 'aucun'; };
  const save = (v) => {
    try { localStorage.setItem(KEY, v); } catch (_) {}
    showState();
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { cookies.hidden = true; return; }
    cookies.classList.add('is-out');
    setTimeout(() => { cookies.hidden = true; cookies.classList.remove('is-out'); }, 380);
  };
  cookies.hidden = !!read() || location.pathname.startsWith('/gestion-des-cookies');
  $$('[data-cookie]', cookies).forEach((b) => b.addEventListener('click', () => save(b.dataset.cookie)));
  $$('[data-cookie-set]').forEach((b) => b.addEventListener('click', () => save(b.dataset.cookieSet)));
  $$('[data-open-cookies]').forEach((b) =>
    b.addEventListener('click', () => { cookies.hidden = false; $('button', cookies).focus(); }));
  showState();
})();

/* =====================================================
   ANIMATIONS
   ===================================================== */
(() => {
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  /* Éléments à révéler au scroll (sélecteurs → classe + décalage) */
  const targets = [
    ['.entreprise .eyebrow, .entreprise .statement, .entreprise .btn', 0.08],
    ['.figures > div', 0.1],
    ['.section .h2, .section > .wrap > .eyebrow, .grid-2 > .eyebrow', 0.06],
    ['.duo__card', 0.15],
    ['.gal-bar', 0],
    ['.method__intro > *', 0.1],
    ['.steps li', 0.12],
    ['.avis__inner > *', 0.14],
    ['.contact__intro > *', 0.08],
    ['.form .field, .form .radios, .form__foot', 0.04],
    ['.footer__top > *, .footer__legal', 0.1],
    ['.page-hero .wrap > *', 0.07],
    ['.pillar, .svc-cards li, .does li, .faq details, .facts > div, .pn__a, .ba', 0.07],
    ['.m-step, .cta-band__inner > *, .doc > *', 0.06],
  ];
  targets.forEach(([sel, step]) =>
    $$(sel).forEach((el, i) => {
      el.classList.add('reveal');
      el.style.setProperty('--d', `${Math.min(i * step, 0.6)}s`);
    }));
  $$('.figures').forEach((el) => el.classList.add('rule'));
  $$('.steps').forEach((el) => el.classList.add('rule'));
  $$('.duo__img, .g .ph, .project__img').forEach((el, i) => {
    el.classList.add('reveal-img');
    el.style.setProperty('--d', `${(i % 3) * 0.12}s`);
  });
  /* Titres découpés en mots (le texte reste lisible par les lecteurs d'écran) */
  const splitWords = (el) => {
    let n = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((ch) => {
        if (ch.nodeType === 3) {
          const frag = document.createDocumentFragment();
          ch.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const w = document.createElement('span'); w.className = 'w';
            const inner = document.createElement('span'); inner.textContent = part; inner.style.setProperty('--i', n++);
            w.appendChild(inner); frag.appendChild(w);
          });
          ch.replaceWith(frag);
        } else if (ch.nodeType === 1 && ch.tagName !== 'BR' && !ch.classList.contains('w')) walk(ch);
      });
    };
    walk(el);
    el.classList.remove('reveal'); el.classList.add('split');
  };
  $$('.section .h2, .page-hero h1, .entreprise .statement, .footer__slogan, .cta-band h2').forEach(splitWords);
  $$('.footer__end').forEach((el) => el.classList.add('reveal-end'));

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      if (e.target._revealImg) e.target._revealImg.classList.add('is-in');
      if (e.target.classList.contains('figures')) countUp(e.target);
      io.unobserve(e.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
  $$('.reveal, .split, .rule, .steps li, .footer__end').forEach((el) => io.observe(el));
  // Une image masquée par clip-path n'est jamais « visible » pour l'IntersectionObserver :
  // on observe donc son parent, puis on révèle l'image.
  $$('.reveal-img').forEach((el) => { const host = el.parentElement; host._revealImg = el; io.observe(host); });

  /* Compteurs : +50 et 4 (2007 et 1 restent fixes) */
  function countUp(list) {
    $$('dt', list).forEach((dt) => {
      const m = dt.textContent.trim().match(/^(\+?)(\d+)$/);
      if (!m || Number(m[2]) > 100 || Number(m[2]) < 4) return;
      const end = Number(m[2]);
      const t0 = performance.now();
      const tick = (t) => {
        const k = Math.min((t - t0) / 1400, 1);
        dt.textContent = `${m[1]}${Math.round(end * (1 - Math.pow(1 - k, 3)))}`;
        if (k < 1) requestAnimationFrame(tick);
      };
      dt.textContent = `${m[1]}0`;
      requestAnimationFrame(tick);
    });
  }

  /* Diaporama du hero : changement toutes les 5 s, pause au survol clavier/bouton, onglet masqué ou mouvement réduit */
  (() => {
    const box = document.querySelector('[data-hero-slides]');
    if (!box) return;
    const slides = [...box.querySelectorAll('.hero__slide')];
    const btn = document.querySelector('[data-hero-pause]');
    if (slides.length < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let i = 0, timer = 0, paused = false;
    const show = (n) => { slides[i].classList.remove('is-active'); i = n % slides.length; slides[i].classList.add('is-active'); };
    const preload = (n) => { const im = slides[n % slides.length]; if (im.loading === 'lazy') im.loading = 'eager'; };
    const tick = () => { preload(i + 2); show(i + 1); };
    const start = () => { stop(); if (!paused && !document.hidden) timer = setInterval(tick, 5000); };
    const stop = () => { clearInterval(timer); timer = 0; };
    preload(1);
    document.addEventListener('visibilitychange', start);
    if (btn) btn.addEventListener('click', () => {
      paused = !paused;
      btn.setAttribute('aria-pressed', String(paused));
      btn.setAttribute('aria-label', paused ? 'Relancer le diaporama' : 'Mettre en pause le diaporama');
      start();
    });
    setTimeout(start, 2600); // après l'entrée du hero
  })();

  /* Parallaxe douce : hero et bandeau plein écran */
  const hero = document.querySelector('.hero__media');
  const band = document.querySelector('.band .ph');
  let raf = 0;
  const par = () => {
    raf = 0;
    const y = window.scrollY;
    if (hero && y < innerHeight * 1.2) {
      hero.classList.add('is-par');
      hero.style.setProperty('--py', `${y * 0.18}px`);
    }
    if (band) {
      const r = band.parentElement.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) band.style.setProperty('--py', `${(r.top + r.height / 2 - innerHeight / 2) * -0.12}px`);
    }
  };
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(par); }, { passive: true });
  setTimeout(par, 2600); // après l'entrée du hero
})();

/* ----- Visionneuse photo (galeries des fiches projet) ----- */
(() => {
  const links = [...document.querySelectorAll('[data-lightbox]')];
  if (!links.length) return;
  const svg = (n) => `<svg class="ico" aria-hidden="true"><use href="/assets/icons.svg#i-${n}"/></svg>`;
  const lb = document.createElement('div');
  lb.className = 'lb'; lb.hidden = true;
  lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Photo agrandie');
  lb.innerHTML = `<img alt="" hidden><button type="button" class="lb__close" aria-label="Fermer">${svg('close')}</button>` +
    (links.length > 1 ? `<button type="button" class="lb__nav lb__nav--p" aria-label="Photo précédente">${svg('arrow-left')}</button><button type="button" class="lb__nav lb__nav--n" aria-label="Photo suivante">${svg('arrow-right')}</button>` : '');
  document.body.appendChild(lb);
  const img = lb.querySelector('img');
  let i = 0, opener = null;
  const show = (k) => { i = (k + links.length) % links.length; img.src = links[i].href; img.hidden = false; img.alt = links[i].querySelector('img').alt; };
  const close = () => { lb.hidden = true; document.body.style.overflow = ''; opener && opener.focus(); };
  links.forEach((a, k) => a.addEventListener('click', (e) => { e.preventDefault(); opener = a; show(k); lb.hidden = false; document.body.style.overflow = 'hidden'; lb.querySelector('.lb__close').focus(); }));
  lb.addEventListener('click', (e) => {
    if (e.target === lb || e.target.closest('.lb__close')) close();
    else if (e.target.closest('.lb__nav--p')) show(i - 1);
    else if (e.target.closest('.lb__nav--n')) show(i + 1);
  });
  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(i - 1);
    else if (e.key === 'ArrowRight') show(i + 1);
    else if (e.key === 'Tab') { const f = [...lb.querySelectorAll('button')]; const a = f.indexOf(document.activeElement); if (e.shiftKey && a <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && a === f.length - 1) { e.preventDefault(); f[0].focus(); } }
  });
})();

/* ----- Progression de lecture, en-tête escamotable, haut de page ----- */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.getElementById('header');
  const bar = document.createElement('div');
  bar.className = 'progress'; bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  let ticking = false;
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.setProperty('--p', max > 0 ? Math.min(scrollY / max, 1) : 0);
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();

  document.querySelectorAll('[data-totop]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    const first = document.querySelector('.skip, a, button'); first && first.focus({ preventScroll: true });
  }));

  // Pastille des boutons : une seconde flèche pour l'effet de glissement
  document.querySelectorAll('.btn__dot').forEach((d) => {
    const ico = d.querySelector('svg'); if (!ico || reduce) return;
    const c = ico.cloneNode(true); c.classList.add('ico--clone'); d.appendChild(c);
  });
})();

/* ----- Barre d'action mobile : visible après le haut de page, masquée sur le footer et le formulaire ----- */
(() => {
  const bar = document.querySelector('.mbar');
  if (!bar) return;
  const blockers = [...document.querySelectorAll('.footer, .form, .cta-band')];
  const seen = new Set();
  const io = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target))); upd(); });
  blockers.forEach((b) => io.observe(b));
  const cookies = document.getElementById('cookies');
  const upd = () => bar.classList.toggle('is-on', scrollY > innerHeight * 0.6 && !seen.size && (!cookies || cookies.hidden));
  addEventListener('scroll', upd, { passive: true });
  upd();
})();

/* ----- Comparateur avant / après ----- */
document.querySelectorAll('.compare').forEach((c) => {
  const r = c.querySelector('.compare__range');
  const set = () => c.style.setProperty('--pos', `${r.value}%`);
  r.addEventListener('input', set); set();
});
