import { SITE } from '../site.mjs';
import { PROJECTS, CAT_LABEL, projectUrl, subtitle } from '../data/projects.mjs';
import { icon, btn, esc, pageHero, ctaBand, projectCard } from '../layout.mjs';

const sizes = ['g--l', 'g--m', 'g--s', 'g--s', 'g--s', 'g--s2', 'g--l2'];
const pages = [];

pages.push({
  url: '/realisations/',
  title: 'Réalisations',
  desc: 'Réalisations d’Artirenov à Angers et dans le Grand Ouest : restaurants, bars, bureaux, immeubles, maisons et appartements transformés, livrés clés en main.',
  hero: 'page',
  trail: [{ title: 'Réalisations', url: '/realisations/' }],
  render() {
    return `
${pageHero({ trail: this.trail, eyebrow: 'Réalisations', title: 'Des lieux transformés,<br>livrés clés en main.', lead: 'Restaurants, bars, bureaux, immeubles, maisons et appartements : une sélection de chantiers réalisés à Angers et dans le Grand Ouest.' })}
<section class="section section--dark section--tight">
  <div class="wrap gal-bar">
    <ul class="filters" role="group" aria-label="Filtrer les réalisations">
      <li><button type="button" class="is-active" data-filter="tous" aria-pressed="true">Tous</button></li>
      <li><button type="button" data-filter="particuliers" aria-pressed="false">Particuliers</button></li>
      <li><button type="button" data-filter="professionnels" aria-pressed="false">Professionnels</button></li>
      <li><button type="button" data-filter="avant-apres" aria-pressed="false">Avant / Après</button></li>
    </ul>
    <a class="btn btn--outline-light" href="/realisations/avant-apres/">Voir les avant / après <span class="btn__dot">${icon('images')}</span></a>
  </div>
  <p class="wrap sr-only" id="gal-count" role="status" aria-live="polite"></p>
  <div class="wrap gallery" id="gallery">${PROJECTS.map((p, i) => projectCard(p, sizes[i])).join('\n')}</div>
  <p class="wrap gal-empty" id="gal-empty" hidden>Aucune réalisation dans cette catégorie pour le moment.</p>
</section>
${ctaBand()}`;
  },
});

pages.push({
  url: '/realisations/avant-apres/',
  title: 'Avant / Après',
  desc: 'Avant / après : l’évolution des chantiers rénovés par Artirenov à Angers.',
  hero: 'page',
  trail: [{ title: 'Réalisations', url: '/realisations/' }, { title: 'Avant / Après', url: '/realisations/avant-apres/' }],
  render() {
    const list = PROJECTS.filter((p) => p.cats.includes('avant-apres'));
    return `
${pageHero({ trail: this.trail, eyebrow: 'Réalisations', title: 'Avant / Après.', lead: 'Voir un chantier avant et après les travaux est la meilleure façon de mesurer une rénovation.' })}
<section class="section section--tight">
  <div class="wrap ba-list">
    ${list.map((p) => `
    <article class="ba">
      ${p.avant && p.apres ? `
      <div class="compare" style="--pos:50%">
        <img src="/assets/img/${p.apres}" alt="${esc(p.title)} après les travaux" loading="lazy">
        <div class="compare__before"><img src="/assets/img/${p.avant}" alt="${esc(p.title)} avant les travaux" loading="lazy"></div>
        <span class="compare__tag compare__tag--l">Avant</span><span class="compare__tag compare__tag--r">Après</span>
        <span class="compare__handle" aria-hidden="true">${icon('arrow-left')}${icon('arrow-right')}</span>
        <input class="compare__range" type="range" min="0" max="100" value="50" aria-label="Comparer avant et après : faites glisser">
      </div>` : `
      <figure class="ba__solo"><img src="/assets/img/${p.hd || p.apres}" alt="${esc(p.alt)}, après les travaux" loading="lazy"><figcaption>Après travaux</figcaption></figure>`}
      <div class="ba__txt"><h2 class="h3"><a href="${projectUrl(p)}">${esc(p.title)}</a></h2><p class="muted">${esc(subtitle(p))}</p>${btn('Voir la fiche projet', projectUrl(p), 'arrow-right', 'outline')}</div>
    </article>`).join('')}
  </div>
</section>
${ctaBand()}`;
  },
});

PROJECTS.forEach((p, i) => {
  const prev = PROJECTS[(i + PROJECTS.length - 1) % PROJECTS.length];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const url = projectUrl(p);
  pages.push({
    url,
    title: `${p.title} — ${p.place}`,
    desc: `${p.title} à ${p.place} (${p.kind}) : une réalisation Artirenov, rénovation et aménagement livrés clés en main.`,
    hero: 'page',
    og: p.hd ? `/assets/img/og/${p.hd}` : undefined,
    trail: [{ title: 'Réalisations', url: '/realisations/' }, { title: p.title, url }],
    render() {
      const facts = [['Lieu', p.place], ['Type de projet', p.kind], p.surface && ['Surface', p.surface], p.duree && ['Durée du chantier', p.duree], ['Catégorie', p.cats.filter((c) => c !== 'avant-apres').map((c) => CAT_LABEL[c]).join(', ')]].filter(Boolean);
      return `
${pageHero({ trail: this.trail, eyebrow: `Réalisation ${p.n}`, title: esc(p.title), lead: p.intro || `${esc(p.kind)} à ${esc(p.place)}, réalisé par Artirenov.` })}
<section class="project">
  <div class="wrap">${p.hd ? `<img class="project__img" src="/assets/img/${p.hd}" alt="${esc(p.alt)}" width="1920" height="900" fetchpriority="high">` : `<div class="ph ph--${p.ph} project__img" role="img" aria-label="${esc(p.alt)}"></div>`}</div>
</section>
<section class="section section--tight">
  <div class="wrap grid-2 grid-2--top">
    <dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
    <div class="prose">
      ${p.travaux ? `<h2 class="h3">Travaux réalisés</h2><ul class="does does--1">${p.travaux.map((t) => `<li>${icon('check', 'ico--sm')}<span>${esc(t)}</span></li>`).join('')}</ul>` : ''}
      <p class="statement statement--sm">${p.cats.includes('professionnels') ? 'Des espaces aux normes, conçus pour l’activité et l’image de leur propriétaire.' : 'Un projet clé en main, pensé pour durer et respectueux de l’existant.'}</p>
      <div class="page-hero__cta">${btn('Un projet similaire ? Demander un devis', '/contact/', 'file-text', 'primary')}</div>
    </div>
  </div>
</section>
${p.gallery && p.gallery.length ? `<section class="section section--tight">
  <div class="wrap">
    <h2 class="h3 gal__title">En images</h2>
    <ul class="gal gal--${p.gallery.length}">${p.gallery.map((f, k) => `<li><a class="gal__a" href="/assets/img/${f}" data-lightbox aria-label="Agrandir la photo ${k + 1}"><img src="/assets/img/${f}" alt="${esc(p.title)}, photo ${k + 1}" loading="lazy" width="800" height="600"></a></li>`).join('')}</ul>
  </div>
</section>` : ''}
<section class="section section--dark section--tight">
  <div class="wrap pn">
    <a class="pn__a" href="${projectUrl(prev)}" rel="prev"><span class="eyebrow">Projet précédent</span><strong>${icon('arrow-left')} ${esc(prev.title)}</strong></a>
    <a class="pn__a pn__a--r" href="${projectUrl(next)}" rel="next"><span class="eyebrow">Projet suivant</span><strong>${esc(next.title)} ${icon('arrow-right')}</strong></a>
  </div>
</section>`;
    },
  });
});

export default pages;
