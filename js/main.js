(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---- Header : clair quand on dépasse le hero ---- */
  const header = $('#header');
  const hero = $('#top');
  const onScroll = () => {
    const limit = hero ? hero.offsetHeight - 120 : 80;
    header.classList.toggle('is-light', window.scrollY > limit && window.innerWidth > 900);
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  /* ---- Méga menu ---- */
  const trigger = $('#mega-trigger');
  const mega = $('#mega');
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
  const burger = $('.burger');
  const menu = $('#menu-mobile');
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
      $('use', btn).setAttribute('href', `assets/icons.svg#i-${open ? 'minus' : 'plus'}`);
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

  /* ---- Formulaire : validation accessible (RGAA) ---- */
  const form = $('#form');
  const status = $('#form-status');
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

  /* ---- Cookies : refus aussi visible que l'acceptation, choix mémorisé ---- */
  const cookies = $('#cookies');
  const KEY = 'artirenov-cookies';
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (_) {}
  cookies.hidden = !!saved;
  $$('[data-cookie]', cookies).forEach((b) =>
    b.addEventListener('click', () => {
      try { localStorage.setItem(KEY, b.dataset.cookie); } catch (_) {}
      cookies.hidden = true;
    }));
  $$('[data-open-cookies]').forEach((b) =>
    b.addEventListener('click', () => { cookies.hidden = false; $('button', cookies).focus(); }));
})();
