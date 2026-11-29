import { SERVICES, SITE } from '../site.mjs';
import { PROJECTS, projectUrl } from '../data/projects.mjs';
import { HUBS, SUBPAGES } from '../data/services.mjs';
import { icon, btn, esc, pageHero, ctaBand, projectCard } from '../layout.mjs';

const byslug = Object.fromEntries(PROJECTS.map((p) => [p.slug, p]));

const pillars = (items) => `
<section class="section section--tight">
  <div class="wrap pillars">${items.map((p) => `<article class="pillar"><span class="round-ico">${icon(p.ico)}</span><h3>${p.t}</h3><p>${p.d}</p></article>`).join('')}</div>
</section>`;

const projectsBlock = (list, title = 'Réalisations') => `
<section class="section section--dark section--tight">
  <div class="wrap section-head"><h2 class="h2">${title}</h2>${btn('Toutes les réalisations', '/realisations/', 'images', 'outline-light')}</div>
  <div class="wrap gallery gallery--rel">${list.map((p, i) => projectCard(p, i === 0 ? 'g--l' : 'g--m')).join('')}</div>
</section>`;

const faq = (items) => `
<section class="section section--tight">
  <div class="wrap grid-2 grid-2--top">
    <h2 class="h2">Questions fréquentes</h2>
    <div class="faq">${items.map(([q, a]) => `<details><summary>${esc(q)}${icon('plus', 'faq__ico')}</summary><p>${esc(a)}</p></details>`).join('')}</div>
  </div>
</section>`;

const steps4 = `
<section class="section section--sand section--tight">
  <div class="wrap grid-2 grid-2--top">
    <div><p class="eyebrow">Notre méthode</p><h2 class="h2">Un chantier maîtrisé, en quatre temps.</h2><p class="lead" style="margin-top:20px">${btn('Voir la méthode', '/notre-methode/', 'arrow-right', 'outline')}</p></div>
    <ol class="mini-steps"><li><span>01</span>Étude &amp; conception</li><li><span>02</span>Conseil &amp; accompagnement</li><li><span>03</span>Travaux &amp; coordination</li><li><span>04</span>Livraison &amp; suivi</li></ol>
  </div>
</section>`;

const pages = [];

for (const [key, hub] of Object.entries(HUBS)) {
  const svc = SERVICES[key];
  const rel = PROJECTS.filter((p) => p.cats.includes(hub.cat)).slice(0, 3);
  pages.push({
    url: svc.url,
    title: `${svc.title} — rénovation à Angers`,
    desc: hub.lead,
    hero: 'page',
    trail: [{ title: svc.title, url: svc.url }],
    render() {
      return `
${pageHero({ trail: this.trail, eyebrow: hub.eyebrow, title: hub.title, lead: hub.lead, ctas: btn('Demander un devis', '/contact/', 'file-text', 'primary') + btn('Voir les réalisations', `/realisations/?filtre=${hub.cat}`, 'images', 'outline') })}
<section class="project"><div class="wrap">${hub.cat === 'particuliers'
  ? `<img class="project__img" src="/assets/img/maison-habitation-hd.jpg" alt="Maison d’habitation rénovée par Artirenov à Angers" width="1920" height="900" fetchpriority="high">`
  : `<img class="project__img" src="/assets/img/la-chapelle-hd.jpg" alt="Bar de nuit La Chapelle, aménagé par Artirenov à Angers" width="1920" height="900" fetchpriority="high">`}</div></section>
${pillars(hub.pillars)}
<section class="section section--tight">
  <div class="wrap">
    <div class="section-head"><h2 class="h2">Nos savoir-faire</h2></div>
    <ul class="svc-cards">
      ${svc.children.map((c) => `<li><a class="svc-card" href="${svc.url}${c.slug}/"><span class="ph ph--${hub.ph[c.slug]}" role="presentation"></span><span class="svc-card__body"><strong>${c.title}</strong><span>${hub.cards[c.slug]}</span></span><span class="btn__dot">${icon('arrow-right')}</span></a></li>`).join('')}
    </ul>
  </div>
</section>
${projectsBlock(rel)}
${ctaBand()}`;
    },
  });
}

for (const [path, s] of Object.entries(SUBPAGES)) {
  const svc = SERVICES[s.hub];
  pages.push({
    url: `/${path}/`,
    title: s.title,
    desc: s.desc,
    hero: 'page',
    trail: [{ title: svc.title, url: svc.url }, { title: s.title, url: `/${path}/` }],
    render() {
      const rel = s.projects.map((sl) => byslug[sl]);
      return `
${pageHero({ trail: this.trail, eyebrow: svc.title, title: s.h1, lead: s.lead, ctas: btn('Demander un devis', '/contact/', 'file-text', 'primary') + btn(SITE.phone, SITE.phoneHref, 'phone', 'outline') })}
<section class="section section--tight">
  <div class="wrap grid-2 grid-2--top">
    <div><span class="round-ico round-ico--lg">${icon(s.ico)}</span></div>
    <div class="prose"><p class="statement statement--sm">${esc(s.body)}</p></div>
  </div>
  <div class="wrap">
    <h2 class="h3" style="margin-top:56px">Ce que nous faisons</h2>
    <ul class="does">${s.does.map((d) => `<li>${icon('check', 'ico--sm')}<span>${esc(d)}</span></li>`).join('')}</ul>
  </div>
</section>
${steps4}
${projectsBlock(rel, 'Réalisations similaires')}
${faq(s.faq)}
${ctaBand()}`;
    },
  });
}

export default pages;
