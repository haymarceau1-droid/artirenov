// Gabarit partagé : header, méga menu, menu mobile, footer, cookies, enveloppe HTML.
import { readFileSync } from 'node:fs';
import { SITE, SERVICES, LEGAL_LINKS, ZONES } from './site.mjs';
import { PROJECTS, projectUrl, subtitle } from './data/projects.mjs';

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const icon = (name, cls = '') =>
  `<svg class="ico${cls ? ' ' + cls : ''}" aria-hidden="true"><use href="/assets/icons.svg#i-${name}"/></svg>`;

/** Bouton pilule avec pastille ronde. variant : primary | outline | outline-light */
export const btn = (label, href, ico = 'arrow-right', variant = 'primary', extra = '') =>
  `<a class="btn btn--${variant}${extra ? ' ' + extra : ''}" href="${href}">${label} <span class="btn__dot">${icon(ico)}</span></a>`;

const cur = (page, url) => (page.url === url ? ' aria-current="page"' : '');

/* ---------------- Header + méga menu ---------------- */
function header(page) {
  const solid = page.hero !== 'photo';
  const p = SERVICES.particuliers, pro = SERVICES.professionnels;
  const feat = [PROJECTS[0], PROJECTS[6]];
  return `
<header class="header${solid ? ' is-light' : ''}" id="header"${solid ? ' data-solid' : ''}>
  <div class="header__blur" aria-hidden="true"></div>
  <div class="header__bar">
    <nav class="nav nav--left" aria-label="Navigation principale">
      <ul>
        <li><a href="${p.url}"${cur(page, p.url)}>Particuliers</a></li>
        <li><a href="${pro.url}"${cur(page, pro.url)}>Professionnels</a></li>
        <li><button class="nav__trigger" type="button" aria-expanded="false" aria-controls="mega" id="mega-trigger">Réalisations ${icon('chevron-down', 'ico--sm')}</button></li>
        <li><a href="/notre-methode/"${cur(page, '/notre-methode/')}>Méthode</a></li>
      </ul>
    </nav>
    <a class="brand" href="/" aria-label="Artirenov — accueil"><img class="brand__logo" src="/assets/img/logo-artirenov-mark.png" alt="Artirenov" width="47" height="45"></a>
    <div class="header__right">
      <a class="link-quiet" href="/entreprise/"${cur(page, '/entreprise/')}>L’entreprise</a>
      <a class="link-quiet link-phone" href="${SITE.phoneHref}">${SITE.phone}</a>
      ${btn('Demander un devis', '/contact/', 'file-text', 'outline-light', 'btn--header')}
    </div>
    <div class="header__mobile">
      <a class="round-btn" href="${SITE.phoneHref}" aria-label="Appeler Artirenov">${icon('phone')}</a>
      <button class="round-btn burger" type="button" aria-expanded="false" aria-controls="menu-mobile" aria-label="Ouvrir le menu"><span></span><span></span></button>
    </div>
  </div>
  <div class="mega" id="mega" hidden>
    <div class="mega__inner">
      <div class="mega__col mega__main">
        <p class="eyebrow">Réalisations</p>
        <ul class="mega__big">
          <li><a href="/realisations/">Toutes les réalisations</a></li>
          <li><a href="/realisations/?filtre=particuliers">Particuliers</a></li>
          <li><a href="/realisations/?filtre=professionnels">Professionnels ${icon('arrow-right')}</a></li>
          <li><a href="/realisations/avant-apres/">Avant / Après</a></li>
        </ul>
      </div>
      <div class="mega__col mega__sub">
        <div><p class="eyebrow">Particuliers</p><ul>${p.children.map((c) => `<li><a href="${p.url}${c.slug}/">${c.title}</a></li>`).join('')}</ul></div>
        <div><p class="eyebrow">Professionnels</p><ul>${pro.children.map((c) => `<li><a href="${pro.url}${c.slug}/">${c.title}</a></li>`).join('')}</ul></div>
      </div>
      <div class="mega__col mega__feature">
        <p class="eyebrow">À la une</p>
        <div class="mega__cards">
          ${feat.map((f) => `<a class="mega__card" href="${projectUrl(f)}"><span class="ph ph--${f.ph}"></span><span class="mega__cap"><strong>${esc(f.title)}</strong><small>${esc(subtitle(f))}</small></span></a>`).join('')}
        </div>
      </div>
    </div>
    <div class="mega__foot">
      <p>Une sélection de chantiers livrés à Angers et dans le Grand Ouest depuis ${SITE.founded}</p>
      <a href="/contact/">Un projet similaire ? Demander un devis ${icon('arrow-right', 'ico--sm')}</a>
    </div>
  </div>
</header>

<div class="menu-mobile" id="menu-mobile" hidden>
  <nav aria-label="Menu mobile">
    <ul class="acc">
      <li><button type="button" class="acc__btn" aria-expanded="false">Particuliers${icon('plus')}</button>
        <div class="acc__panel" hidden><a href="${p.url}">Tous les travaux pour particuliers</a>${p.children.map((c) => `<a href="${p.url}${c.slug}/">${c.title}</a>`).join('')}</div></li>
      <li><button type="button" class="acc__btn" aria-expanded="false">Professionnels${icon('plus')}</button>
        <div class="acc__panel" hidden><a href="${pro.url}">Tous les travaux pour professionnels</a>${pro.children.map((c) => `<a href="${pro.url}${c.slug}/">${c.title}</a>`).join('')}</div></li>
      <li><button type="button" class="acc__btn" aria-expanded="false">Réalisations${icon('plus')}</button>
        <div class="acc__panel" hidden>
          <div class="chips"><a href="/realisations/">Toutes</a><a href="/realisations/?filtre=particuliers">Particuliers</a><a href="/realisations/?filtre=professionnels">Professionnels</a><a href="/realisations/avant-apres/">Avant / Après</a></div>
          <div class="mm-cards">${feat.map((f) => `<a href="${projectUrl(f)}"><span class="ph ph--${f.ph}"></span><span>${esc(f.title)}</span></a>`).join('')}</div>
        </div></li>
      <li><a class="acc__link" href="/notre-methode/">Méthode</a></li>
      <li><a class="acc__link" href="/entreprise/">L’entreprise</a></li>
    </ul>
  </nav>
  ${btn('Demander un devis', '/contact/', 'file-text', 'primary', 'btn--block')}
  <p class="menu-mobile__tel">${icon('phone', 'ico--sm')} <a href="${SITE.phoneHref}">${SITE.phone}</a></p>
</div>`;
}

/* ---------------- Footer ---------------- */
function footer(page = {}) {
  const p = SERVICES.particuliers, pro = SERVICES.professionnels;
  return `
<footer class="footer">
  <div class="wrap footer__top">
    <div class="footer__cta">
      <p class="footer__slogan">Rénover sans<br>dénaturer.</p>
      <p class="muted-l">Une question ? Un projet ?</p>
      <a class="footer__big" href="${SITE.phoneHref}">${SITE.phone}</a>
      <a class="footer__big footer__big--sm" href="mailto:${SITE.email}">${SITE.email}</a>
    </div>
    <div class="footer__about">
      <p class="footer__tag">L’artisanat au service de la rénovation</p>
      <p class="muted-l">Rénovation et aménagement pour les particuliers, les commerces et les entreprises, à Angers et dans le Grand Ouest depuis ${SITE.founded}.</p>
    </div>
    <nav class="footer__cols" aria-label="Pied de page">
      <div><h2>Particuliers</h2><ul>${p.children.map((c) => `<li><a href="${p.url}${c.slug}/">${c.title}</a></li>`).join('')}</ul></div>
      <div><h2>Professionnels</h2><ul>${pro.children.map((c) => `<li><a href="${pro.url}${c.slug}/">${c.title}</a></li>`).join('')}</ul></div>
      <div><h2>Artirenov</h2><ul>
        <li><a href="/notre-methode/">Notre méthode</a></li><li><a href="/realisations/">Réalisations</a></li><li><a href="/realisations/avant-apres/">Avant / Après</a></li>
        <li><a href="/entreprise/equipe/">Notre équipe</a></li><li><a href="/entreprise/recrutement/">Recrutement</a></li><li><a href="/contact/">Contact &amp; devis</a></li></ul></div>
    </nav>
  </div>
  <div class="wrap footer__legal">
    <p>© 2026 Artirenov</p>
    <ul>
      ${LEGAL_LINKS.slice(0, 3).map((l) => `<li><a href="${l.url}">${l.title}</a></li>`).join('')}
      <li><a href="${LEGAL_LINKS[3].url}">${LEGAL_LINKS[3].title}</a></li>
      <li><button type="button" class="linklike" data-open-cookies>Gestion des cookies</button></li>
      <li><a href="${LEGAL_LINKS[4].url}">${LEGAL_LINKS[4].title}</a></li>
    </ul>
  </div>
  <div class="wrap footer__end">
    <a class="footer__mark" href="/" aria-label="Artirenov — accueil">
      <img src="/assets/img/logo-artirenov-mark.png" alt="" width="52" height="49" loading="lazy">
      <span><strong>ARTIRENOV</strong><small>Rénovation &amp; aménagement · Angers · depuis ${SITE.founded}</small></span>
    </a>
    <a class="totop" href="#top-of-page" data-totop><span>Haut de page</span><span class="totop__dot">${icon('arrow-up-right')}</span></a>
  </div>
  <div class="credit">
    <div class="wrap credit__in">
      <p class="credit__txt">Site designé et réalisé par</p>
      <a class="credit__pill" href="${SITE.credit.url}" target="_blank" rel="noopener" aria-label="${SITE.credit.label} (nouvel onglet)">
        <span class="credit__name">${SITE.credit.label}</span>
        <span class="credit__dot">${icon('arrow-up-right')}</span>
      </a>
    </div>
  </div>
</footer>

${page.url === '/contact/' ? '' : `<nav class="mbar" aria-label="Actions rapides"><a class="mbar__tel" href="${SITE.phoneHref}">${icon('phone')}Appeler</a><a class="mbar__devis" href="/contact/">${icon('file-text')}Demander un devis</a></nav>`}

<div class="cookies" id="cookies" role="dialog" aria-modal="false" aria-labelledby="ck-title" hidden>
  <svg class="cookies__wall" viewBox="0 0 728 60" preserveAspectRatio="xMinYMax slice" aria-hidden="true" focusable="false"><rect style="--i:0" x="0" y="40" width="56.6" height="20.6"/><rect style="--i:1" x="56" y="40" width="56.6" height="20.6"/><rect style="--i:2" x="112" y="40" width="56.6" height="20.6"/><rect style="--i:3" x="168" y="40" width="56.6" height="20.6"/><rect style="--i:4" x="224" y="40" width="56.6" height="20.6"/><rect style="--i:5" x="280" y="40" width="56.6" height="20.6"/><rect style="--i:6" x="336" y="40" width="56.6" height="20.6"/><rect style="--i:7" x="392" y="40" width="56.6" height="20.6"/><rect style="--i:8" x="448" y="40" width="56.6" height="20.6"/><rect style="--i:9" x="504" y="40" width="56.6" height="20.6"/><rect style="--i:10" x="560" y="40" width="56.6" height="20.6"/><rect style="--i:11" x="616" y="40" width="56.6" height="20.6"/><rect style="--i:12" x="672" y="40" width="56.6" height="20.6"/><rect style="--i:13" x="-28" y="20" width="56.6" height="20.6"/><rect style="--i:14" x="28" y="20" width="56.6" height="20.6"/><rect style="--i:15" x="84" y="20" width="56.6" height="20.6"/><rect style="--i:16" x="140" y="20" width="56.6" height="20.6"/><rect style="--i:17" x="196" y="20" width="56.6" height="20.6"/><rect style="--i:18" x="252" y="20" width="56.6" height="20.6"/><rect style="--i:19" x="308" y="20" width="56.6" height="20.6"/><rect style="--i:20" x="420" y="20" width="56.6" height="20.6"/><rect style="--i:21" x="476" y="20" width="56.6" height="20.6"/><rect style="--i:22" x="588" y="20" width="56.6" height="20.6"/><rect style="--i:23" x="644" y="20" width="56.6" height="20.6"/><rect style="--i:24" x="700" y="20" width="56.6" height="20.6"/><rect style="--i:25" x="0" y="0" width="56.6" height="20.6"/><rect style="--i:26" x="56" y="0" width="56.6" height="20.6"/><rect style="--i:27" x="168" y="0" width="56.6" height="20.6"/><rect style="--i:28" x="224" y="0" width="56.6" height="20.6"/><rect style="--i:29" x="448" y="0" width="56.6" height="20.6"/></svg>
  <h2 id="ck-title">Vos choix sur les cookies</h2>
  <p>Aucun cookie publicitaire. La mesure d’audience n’est activée qu’avec votre accord. <a href="/politique-de-confidentialite/#cookies-traceurs">En savoir plus</a></p>
  <div class="cookies__actions">
    <button class="btn btn--outline" type="button" data-cookie="refuse">Tout refuser <span class="btn__dot">${icon('close')}</span></button>
    <button class="btn btn--primary" type="button" data-cookie="accept">Tout accepter <span class="btn__dot">${icon('check')}</span></button>
  </div>
</div>`;
}

/* ---------------- Enveloppe HTML ---------------- */
const SCENE = readFileSync(new URL('./partials/scene-chantier.svg', import.meta.url), 'utf8');

export function layout(page, body, breadcrumb = []) {
  const url = SITE.url + page.url;
  const title = page.url === '/' ? page.title : `${page.title} — Artirenov`;
  const ld = [];
  const ogImg = SITE.url + (page.og || '/assets/img/og-default.jpg');
  if (page.url === '/') {
    ld.push({
      '@context': 'https://schema.org', '@type': 'HomeAndConstructionBusiness', '@id': SITE.url + '/#entreprise',
      name: SITE.name, url: SITE.url, image: ogImg, logo: SITE.url + '/assets/icons/icon-512.png',
      description: page.desc, telephone: '+33241773257', foundingDate: String(SITE.founded), priceRange: '€€',
      address: { '@type': 'PostalAddress', streetAddress: SITE.address.street, postalCode: SITE.address.zip, addressLocality: SITE.address.city, addressRegion: 'Pays de la Loire', addressCountry: 'FR' },
      areaServed: ZONES.map((z) => ({ '@type': 'City', name: z })),
      openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] }],
    });
    ld.push({ '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.name, url: SITE.url, inLanguage: 'fr-FR', publisher: { '@id': SITE.url + '/#entreprise' } });
  }
  if (breadcrumb.length) {
    ld.push({
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: breadcrumb.map((b, i) => ({ '@type': 'ListItem', position: i + 1, name: b.title, item: SITE.url + b.url })),
    });
  }
  return `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(page.desc)}">
  <meta name="theme-color" content="#191919">
  <meta name="color-scheme" content="light">
  <meta name="format-detection" content="telephone=no">
  <meta name="application-name" content="Artirenov"><meta name="apple-mobile-web-app-title" content="Artirenov">
  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="icon" href="/assets/icons/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="/assets/icons/favicon-32.png" type="image/png" sizes="32x32">
  <link rel="apple-touch-icon" href="/assets/icons/apple-touch-icon.png">
  <link rel="mask-icon" href="/assets/icons/safari-pinned-tab.svg" color="#BA541A">
  <link rel="manifest" href="/site.webmanifest">
  ${page.noindex ? '<meta name="robots" content="noindex, follow">' : `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1"><link rel="canonical" href="${url}">`}
  <meta property="og:type" content="website"><meta property="og:locale" content="fr_FR">
  <meta property="og:site_name" content="Artirenov"><meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(page.desc)}"><meta property="og:url" content="${url}">
  <meta property="og:image" content="${ogImg}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Artirenov, rénovation à Angers et Trélazé">
  <meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(page.desc)}"><meta name="twitter:image" content="${ogImg}">
  <link rel="preload" href="/assets/fonts/dm-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
  <script>document.documentElement.classList.add("js")</script>
  <link rel="stylesheet" href="/css/style.css">
  ${ld.map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n  ')}
</head>
<body id="top-of-page"${page.bodyClass ? ` class="${page.bodyClass}"` : ''}>
<a class="skip" href="#contenu">Aller au contenu</a>
${header(page)}
<main id="contenu">
${body}
</main>
<div class="scene${body.includes('class="cta-band"') ? ' scene--sand' : ''}" aria-hidden="true">${SCENE}</div>
${footer(page)}
<script src="/js/main.js" defer></script>
</body>
</html>
`;
}

/* ---------------- Blocs réutilisables ---------------- */
export function crumbs(trail) {
  // trail : [{title,url}] sans l'accueil ; le dernier élément est la page courante
  const items = [{ title: 'Accueil', url: '/' }, ...trail];
  return `<nav class="crumbs" aria-label="Fil d’Ariane"><ol>${items
    .map((c, i) => (i === items.length - 1 ? `<li aria-current="page">${esc(c.title)}</li>` : `<li><a href="${c.url}">${esc(c.title)}</a></li>`))
    .join('')}</ol></nav>`;
}

export const heroImg = (file, alt) => `<section class="project"><div class="wrap"><img class="project__img" src="/assets/img/${file}" alt="${esc(alt)}" width="1920" height="900" fetchpriority="high"></div></section>`;

export function pageHero({ trail, eyebrow, title, lead, ctas = '' }) {
  return `
<section class="page-hero">
  <div class="wrap">
    ${crumbs(trail)}
    <p class="eyebrow">${esc(eyebrow)}</p>
    <h1 class="page-hero__title">${title}</h1>
    ${lead ? `<p class="page-hero__lead">${lead}</p>` : ''}
    ${ctas ? `<div class="page-hero__cta">${ctas}</div>` : ''}
  </div>
</section>`;
}

export const ctaBand = (title = 'Un projet de rénovation ?', text = 'Décrivez-nous vos travaux : nous revenons vers vous pour organiser une première visite et établir votre devis.') => `
<section class="cta-band">
  <div class="wrap cta-band__inner">
    <div><h2 class="h2">${title}</h2><p class="lead">${text}</p></div>
    <div class="cta-band__actions">${btn('Demander un devis', '/contact/', 'file-text', 'primary')}${btn(SITE.phone, SITE.phoneHref, 'phone', 'outline')}</div>
  </div>
</section>`;

export function projectCard(p, cls = '') {
  return `<figure class="g ${cls}" data-cat="${p.cats.join(' ')}"><a class="g__link" href="${projectUrl(p)}" aria-label="${esc(p.title)}, ${esc(subtitle(p))}"><div class="ph ph--${p.ph}" role="img" aria-label="${esc(p.alt)}"></div></a><figcaption><span class="n">${p.n}</span><strong><a href="${projectUrl(p)}">${esc(p.title)}</a></strong><small>${esc(subtitle(p))}</small></figcaption></figure>`;
}

export function formHtml(idPrefix = '') {
  const id = (s) => `${idPrefix}${s}`;
  return `
<form class="form" id="form" action="#" method="post" novalidate>
  <fieldset class="radios">
    <legend>Vous êtes <span class="req" aria-hidden="true">*</span></legend>
    <label><input type="radio" name="profil" value="particulier" checked required><span>Un particulier</span></label>
    <label><input type="radio" name="profil" value="professionnel"><span>Un professionnel</span></label>
  </fieldset>
  <p class="form__note" id="form-note">Les champs marqués d’un astérisque (*) sont obligatoires.</p>
  <div class="form__grid">
    <div class="field"><label for="${id('nom')}">Nom et prénom <span class="req" aria-hidden="true">*</span></label><input id="${id('nom')}" name="nom" type="text" autocomplete="name" placeholder="Jean Dupont" required aria-describedby="err-nom"><p class="field__err" id="err-nom" hidden>Indiquez votre nom et prénom.</p></div>
    <div class="field"><label for="${id('tel')}">Téléphone <span class="req" aria-hidden="true">*</span></label><input id="${id('tel')}" name="tel" type="tel" autocomplete="tel" inputmode="tel" placeholder="06 00 00 00 00" required aria-describedby="err-tel"><p class="field__err" id="err-tel" hidden>Indiquez un numéro de téléphone valide.</p></div>
    <div class="field"><label for="${id('email')}">E-mail <span class="req" aria-hidden="true">*</span></label><input id="${id('email')}" name="email" type="email" autocomplete="email" placeholder="vous@exemple.fr" required aria-describedby="err-email"><p class="field__err" id="err-email" hidden>Indiquez une adresse e-mail valide, par exemple vous@exemple.fr.</p></div>
    <div class="field"><label for="${id('type')}">Type de travaux <span class="req" aria-hidden="true">*</span></label>
      <div class="select"><select id="${id('type')}" name="type" required aria-describedby="err-type"><option value="">Sélectionnez</option><option>Maison</option><option>Appartement ou loft</option><option>Cuisine ou salle de bains</option><option>Bureaux ou locaux</option><option>Commerce, café ou restaurant</option><option>Autre</option></select>${icon('chevron-down', 'ico--sm')}</div><p class="field__err" id="err-type" hidden>Choisissez un type de travaux.</p></div>
    <div class="field"><label for="${id('ville')}">Ville du chantier <span class="opt">(facultatif)</span></label><input id="${id('ville')}" name="ville" type="text" autocomplete="address-level2" placeholder="Angers"></div>
    <div class="field"><label for="${id('budget')}">Budget estimé <span class="opt">(facultatif)</span></label>
      <div class="select"><select id="${id('budget')}" name="budget"><option value="">Sélectionnez</option><option>Moins de 20 000 €</option><option>20 000 € à 50 000 €</option><option>50 000 € à 100 000 €</option><option>Plus de 100 000 €</option></select>${icon('chevron-down', 'ico--sm')}</div></div>
    <div class="field field--full"><label for="${id('projet')}">Votre projet <span class="req" aria-hidden="true">*</span></label><textarea id="${id('projet')}" name="projet" rows="4" placeholder="Surface, état actuel, travaux souhaités, délais…" required aria-describedby="err-projet"></textarea><p class="field__err" id="err-projet" hidden>Décrivez brièvement votre projet.</p></div>
  </div>
  <div class="form__foot">
    <button class="btn btn--primary" type="submit">Envoyer ma demande <span class="btn__dot">${icon('send')}</span></button>
    <p class="rgpd">Vos données sont traitées par Artirenov uniquement pour répondre à votre demande. Conservées 3 ans après notre dernier échange. Accès, rectification, suppression : <a href="mailto:${SITE.email}">${SITE.email}</a>. En savoir plus : <a href="/politique-de-confidentialite/">politique de confidentialité</a>.</p>
  </div>
  <p class="form__status" id="form-status" role="status" aria-live="polite" hidden></p>
</form>`;
}
