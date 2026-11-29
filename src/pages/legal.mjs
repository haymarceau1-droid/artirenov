import { readFileSync } from 'node:fs';
import { SITE, SERVICES, ZONES, LEGAL_LINKS } from '../site.mjs';
import { PROJECTS, projectUrl } from '../data/projects.mjs';
import { icon, btn, esc, pageHero, ctaBand } from '../layout.mjs';

const TODO = (t) => `<mark class="todo">[À compléter : ${t}]</mark>`;
const doc = (inner) => `<section class="section section--tight"><div class="wrap doc">${inner}</div></section>`;
const hero = (page, eyebrow, title, lead) => pageHero({ trail: page.trail, eyebrow, title, lead });
const a = SITE.address;

export default [
  {
    url: '/zones-d-intervention/',
    title: 'Zones d’intervention',
    desc: 'Artirenov intervient à Angers, Trélazé, Avrillé, Les Ponts-de-Cé et dans le Grand Ouest pour vos travaux de rénovation et d’aménagement.',
    hero: 'page',
    trail: [{ title: 'Zones d’intervention', url: '/zones-d-intervention/' }],
    render() {
      const carte = readFileSync(new URL('../partials/carte-pays-de-la-loire.svg', import.meta.url), 'utf8');
      const zoom = readFileSync(new URL('../partials/carte-angers.svg', import.meta.url), 'utf8');
      const detail = { 'Angers': 'Préfecture du Maine-et-Loire', 'Trélazé': 'Siège d’Artirenov', 'Avrillé': 'Agglomération d’Angers', 'Les Ponts-de-Cé': 'Agglomération d’Angers' };
      return `
${hero(this, 'Zone d’intervention', 'Au cœur des<br>Pays de la Loire.', 'Artirenov, dont le siège est à Trélazé, rénove et aménage à Angers et dans le Grand Ouest depuis ' + SITE.founded + '.')}
<section class="section section--tight">
  <div class="wrap">
    <div class="maps">
      <figure class="map reveal">
        ${carte}
        <figcaption><span><strong>Région Pays de la Loire</strong> · 5 départements</span><ul class="legend"><li><i class="legend--on"></i>Maine-et-Loire, siège à Trélazé</li></ul></figcaption>
      </figure>
      <figure class="map reveal" style="--d:.12s">
        ${zoom}
        <figcaption><span><strong>Autour d’Angers</strong> · communes d’intervention</span><ul class="legend"><li><i class="legend--on"></i>Communes citées</li><li><i></i>Communes voisines</li></ul></figcaption>
      </figure>
    </div>
    <ul class="zones">${ZONES.map((z) => `<li class="reveal"><strong>${z}</strong><span>${detail[z] || ''}</span></li>`).join('')}<li class="reveal"><strong>Le Grand Ouest</strong><span>Sur demande, selon votre projet</span></li></ul>
  </div>
</section>
${doc(`
  <h2 class="h3">Votre commune n’est pas citée ?</h2>
  <p>Contactez-nous : nous étudions chaque demande, quelle que soit la commune.</p>
  <p class="todo-note">${TODO('liste définitive des communes à valider avec Artirenov')}</p>
  <div class="page-hero__cta">${btn('Demander un devis', '/contact/', 'file-text', 'primary')}</div>`)}`;
    },
  },
  {
    url: '/mentions-legales/',
    title: 'Mentions légales',
    desc: 'Mentions légales du site Artirenov : éditeur, hébergeur, conception, propriété intellectuelle.',
    hero: 'page',
    trail: [{ title: 'Mentions légales', url: '/mentions-legales/' }],
    render() {
      return `
${hero(this, 'Pied de page', 'Mentions légales.', 'Informations légales relatives au site artirenov.com.')}
${doc(`
  <h2 class="h3">Éditeur du site</h2>
  <p><strong>Artirenov</strong><br>${a.street}, ${a.zip} ${a.city}<br>Téléphone : <a href="${SITE.phoneHref}">${SITE.phone}</a><br>E-mail : <a href="mailto:${SITE.email}">${SITE.email}</a></p>
  <p>Forme juridique et capital : ${TODO('forme juridique, capital social')}<br>SIRET / RCS : ${TODO('numéro SIRET, ville du RCS')}<br>TVA intracommunautaire : ${TODO('numéro de TVA')}<br>Directeur de la publication : ${TODO('nom et fonction')}</p>
  <h2 class="h3">Hébergement</h2>
  <p>${TODO('nom, adresse et téléphone de l’hébergeur')}</p>
  <h2 class="h3">Conception et réalisation</h2>
  <p>Site designé et réalisé par <a href="${SITE.credit.url}" rel="noopener">${SITE.credit.label}</a>, Angers.</p>
  <h2 class="h3">Propriété intellectuelle</h2>
  <p>Les textes, photographies, logos et éléments graphiques de ce site sont la propriété d’Artirenov ou de leurs auteurs. Toute reproduction ou réutilisation sans autorisation préalable est interdite.</p>
  <h2 class="h3">Crédits</h2>
  <p>Police de caractères : DM Sans, licence SIL Open Font 1.1. Icônes : Solar, par 480 Design, licence <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener">CC BY 4.0</a>.<br>Fonds de carte : contours des départements et communes issus des données ouvertes d’Etalab (Licence Ouverte), via le dépôt france-geojson de Grégoire David.</p>
  <h2 class="h3">Données personnelles et cookies</h2>
  <p>Le traitement de vos données personnelles est décrit dans la <a href="/politique-de-confidentialite/">politique de confidentialité</a>.</p>`)}`;
    },
  },
  {
    url: '/politique-de-confidentialite/',
    title: 'Politique de confidentialité',
    desc: 'Politique de confidentialité d’Artirenov : données collectées via le formulaire de devis, finalités, durée de conservation, vos droits et cookies.',
    hero: 'page',
    trail: [{ title: 'Politique de confidentialité', url: '/politique-de-confidentialite/' }],
    render() {
      return `
${hero(this, 'Pied de page', 'Politique de confidentialité.', 'Comment Artirenov traite vos données personnelles, et comment exercer vos droits.')}
${doc(`
  <h2 class="h3">Responsable du traitement</h2>
  <p>Artirenov, ${a.street}, ${a.zip} ${a.city}. Contact : <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
  <h2 class="h3">Données collectées</h2>
  <p>Lorsque vous utilisez le formulaire de devis, nous collectons : votre profil (particulier ou professionnel), vos nom et prénom, votre téléphone, votre e-mail, le type de travaux, la description de votre projet, et, si vous le souhaitez, la ville du chantier et votre budget estimé.</p>
  <h2 class="h3">Finalités et base légale</h2>
  <p>Ces données servent uniquement à répondre à votre demande, organiser une première visite et établir un devis. Elles sont traitées au titre des mesures précontractuelles prises à votre demande (article 6.1.b du RGPD).</p>
  <h2 class="h3">Durée de conservation</h2>
  <p>Vos données sont conservées 3 ans après notre dernier échange, puis supprimées. ${TODO('durée à valider avec Artirenov')}</p>
  <h2 class="h3">Destinataires</h2>
  <p>Vos données sont destinées aux équipes d’Artirenov. Elles ne sont ni vendues ni cédées à des tiers à des fins commerciales. Prestataires techniques intervenant dans l’hébergement du site ou l’envoi des messages : ${TODO('liste des sous-traitants, lieu d’hébergement des données')}</p>
  <h2 class="h3">Vos droits</h2>
  <p>Vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation, d’opposition et de portabilité de vos données. Pour les exercer, écrivez à <a href="mailto:${SITE.email}">${SITE.email}</a>. Si vous estimez, après nous avoir contactés, que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la CNIL (<a href="https://www.cnil.fr" rel="noopener">cnil.fr</a>).</p>
  <h2 class="h3" id="cookies-traceurs">Cookies et traceurs</h2>
  <p>Ce site n’utilise aucun cookie publicitaire et n’intègre ni carte, ni vidéo, ni réseau social tiers. Les polices sont hébergées sur le site lui-même. Les éventuels cookies de mesure d’audience ne sont déposés qu’avec votre accord, que vous pouvez modifier à tout moment depuis la <a href="/gestion-des-cookies/">gestion des cookies</a>. ${TODO('outil de mesure d’audience utilisé, le cas échéant')}</p>`)}`;
    },
  },
  {
    url: '/gestion-des-cookies/',
    title: 'Gestion des cookies',
    desc: 'Gérez vos choix sur les cookies du site Artirenov : accepter ou refuser la mesure d’audience, à tout moment.',
    hero: 'page',
    trail: [{ title: 'Gestion des cookies', url: '/gestion-des-cookies/' }],
    render() {
      return `
${hero(this, 'Pied de page', 'Gestion des cookies.', 'Vos choix s’appliquent à ce site et peuvent être modifiés à tout moment.')}
${doc(`
  <h2 class="h3">Ce que nous utilisons</h2>
  <p><strong>Cookies strictement nécessaires :</strong> le site mémorise uniquement votre choix sur les cookies, sans traçage.</p>
  <p><strong>Mesure d’audience :</strong> déposée uniquement si vous l’acceptez.</p>
  <p><strong>Publicité :</strong> aucun cookie publicitaire.</p>
  <h2 class="h3">Votre choix actuel</h2>
  <p>Choix enregistré : <strong id="cookie-state">aucun</strong>.</p>
  <div class="page-hero__cta">
    <button class="btn btn--outline" type="button" data-cookie-set="refuse">Tout refuser <span class="btn__dot">${icon('close')}</span></button>
    <button class="btn btn--primary" type="button" data-cookie-set="accept">Tout accepter <span class="btn__dot">${icon('check')}</span></button>
  </div>
  <p class="muted small">Pour en savoir plus : <a href="/politique-de-confidentialite/#cookies-traceurs">politique de confidentialité</a>.</p>`)}`;
    },
  },
  {
    url: '/accessibilite/',
    title: 'Déclaration d’accessibilité',
    desc: 'Déclaration d’accessibilité du site Artirenov : état de conformité au RGAA, contenus concernés, voies de recours.',
    hero: 'page',
    trail: [{ title: 'Déclaration d’accessibilité', url: '/accessibilite/' }],
    render() {
      return `
${hero(this, 'Pied de page', 'Déclaration d’accessibilité.', 'Artirenov s’engage à rendre son site internet accessible, conformément à l’article 47 de la loi n° 2005-102 du 11 février 2005.')}
${doc(`
  <h2 class="h3">État de conformité</h2>
  <p>Le site artirenov.com est <strong>non conforme</strong> au référentiel général d’amélioration de l’accessibilité (RGAA, version 4.1) : un audit de conformité n’a pas encore été réalisé et aucun taux de conformité n’est donc annoncé. ${TODO('résultats de l’audit, une fois réalisé')}</p>
  <h2 class="h3">Mesures prises dès la conception</h2>
  <ul>
    <li>Lien d’évitement vers le contenu principal, structure en titres hiérarchisés et repères de navigation.</li>
    <li>Navigation et menus utilisables au clavier, focus visible, fermeture des menus avec la touche Échap.</li>
    <li>Contrastes de couleurs choisis pour respecter le niveau AA.</li>
    <li>Formulaire : champs obligatoires signalés, messages d’erreur associés aux champs, aide à la saisie.</li>
    <li>Zones cliquables d’au moins 44 px, animations désactivées pour les personnes qui le demandent dans leur système.</li>
    <li>Aucun contenu tiers (carte, vidéo, réseau social) intégré.</li>
  </ul>
  <h2 class="h3">Contenus non accessibles connus</h2>
  <p>Les photographies de réalisations disposent d’une description courte ; des descriptions plus détaillées pourront être ajoutées. ${TODO('contenus non accessibles identifiés par l’audit')}</p>
  <h2 class="h3">Retour d’information et contact</h2>
  <p>Si vous rencontrez un défaut d’accessibilité vous empêchant d’accéder à un contenu ou à une fonctionnalité, contactez-nous : <a href="mailto:${SITE.email}">${SITE.email}</a> ou <a href="${SITE.phoneHref}">${SITE.phone}</a>. Nous vous répondrons dans les meilleurs délais.</p>
  <h2 class="h3">Voies de recours</h2>
  <p>Si vous constatez un défaut d’accessibilité et que votre demande n’a pas reçu de réponse satisfaisante, vous pouvez saisir le Défenseur des droits : <a href="https://formulaire.defenseurdesdroits.fr" rel="noopener">formulaire.defenseurdesdroits.fr</a>.</p>
  <p class="muted small">Déclaration établie le ${TODO('date')}.</p>`)}`;
    },
  },
  {
    url: '/plan-du-site/',
    title: 'Plan du site',
    desc: 'Plan du site Artirenov : toutes les pages du site, des parcours particuliers et professionnels aux réalisations.',
    hero: 'page',
    trail: [{ title: 'Plan du site', url: '/plan-du-site/' }],
    render() {
      const P = SERVICES.particuliers, PR = SERVICES.professionnels;
      const li = (u, t) => `<li><a href="${u}">${t}</a></li>`;
      return `
${hero(this, 'Pied de page', 'Plan du site.', 'Toutes les pages du site Artirenov.')}
${doc(`
  <ul class="sitemap">
    ${li('/', 'Accueil')}
    <li><a href="${P.url}">${P.title}</a><ul>${P.children.map((c) => li(`${P.url}${c.slug}/`, c.title)).join('')}</ul></li>
    <li><a href="${PR.url}">${PR.title}</a><ul>${PR.children.map((c) => li(`${PR.url}${c.slug}/`, c.title)).join('')}</ul></li>
    ${li('/notre-methode/', 'Notre méthode')}
    <li><a href="/realisations/">Réalisations</a><ul>${li('/realisations/avant-apres/', 'Avant / Après')}${PROJECTS.map((p) => li(projectUrl(p), esc(p.title))).join('')}</ul></li>
    <li><a href="/entreprise/">L’entreprise</a><ul>${li('/entreprise/equipe/', 'Notre équipe')}${li('/entreprise/recrutement/', 'Recrutement')}</ul></li>
    ${li('/contact/', 'Contact &amp; devis')}
    <li>Informations légales<ul>${LEGAL_LINKS.filter((l) => l.url !== '/plan-du-site/').map((l) => li(l.url, l.title)).join('')}${li('/gestion-des-cookies/', 'Gestion des cookies')}</ul></li>
  </ul>`)}`;
    },
  },
  {
    url: '/404.html',
    file: '404.html',
    title: 'Page introuvable',
    desc: 'Cette page n’existe pas ou a été déplacée.',
    hero: 'page',
    noindex: true,
    trail: [],
    sitemap: false,
    render() {
      return `
<section class="page-hero"><div class="wrap">
  <p class="eyebrow">Erreur 404</p>
  <h1 class="page-hero__title">Cette page<br>est introuvable.</h1>
  <p class="page-hero__lead">Elle a peut-être été déplacée. Retrouvez votre chemin depuis l’accueil, ou contactez-nous.</p>
  <div class="page-hero__cta">${btn('Retour à l’accueil', '/', 'home', 'primary')}${btn('Plan du site', '/plan-du-site/', 'arrow-right', 'outline')}</div>
</div></section>`;
    },
  },
];
