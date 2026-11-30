import { SITE } from '../site.mjs';
import { icon, btn, pageHero, ctaBand, heroImg, esc } from '../layout.mjs';
import { DIRECTION, POLES, EXPERTISES } from '../data/equipe.mjs';

const initials = (n) => n.split(/[\s-]+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
const count = POLES.reduce((n, p) => n + p.members.length, 0);

const T = [{ title: 'L’entreprise', url: '/entreprise/' }];
const figures = `
<dl class="figures figures--page">
  <div><dt>2007</dt><dd>Création de l’entreprise à Angers</dd></div>
  <div><dt>+50</dt><dd>Artisans et collaborateurs</dd></div>
  <div><dt>4</dt><dd>Expertises, de l’étude au clé en main</dd></div>
  <div><dt>1</dt><dd>Interlocuteur unique, du devis à la livraison</dd></div>
</dl>`;

export default [
  {
    url: '/entreprise/',
    title: 'L’entreprise',
    desc: 'Artirenov, entreprise de rénovation et d’aménagement à Angers depuis 2007 : une équipe d’artisans, un interlocuteur unique, tous corps d’état.',
    hero: 'page',
    trail: T,
    render() {
      return `
${pageHero({ trail: this.trail, eyebrow: 'Confiance & recrutement', title: 'L’artisanat au service<br>de la rénovation.', lead: `Depuis ${SITE.founded}, Artirenov rénove et aménage maisons, appartements, bureaux et commerces à Angers et dans le Grand Ouest.` })}
${heroImg('signature-detente-hd.jpg', 'Espace détente des bureaux Signature, aménagé par Artirenov')}
<section class="section section--tight">
  <div class="wrap grid-2 grid-2--top">
    <p class="eyebrow">Histoire</p>
    <div>
      <p class="statement">Depuis ${SITE.founded}, Artirenov rénove et aménage maisons, appartements, bureaux et commerces. <span class="muted">Nous coordonnons tous les corps d’état, dans le respect de l’existant : moulures, parquets, pierre, boiseries.</span></p>
    </div>
  </div>
  <div class="wrap">${figures}</div>
</section>
<section class="section section--tight">
  <div class="wrap grid-2 grid-2--top">
    <h2 class="h2">Une histoire<br>qui continue.</h2>
    <ol class="timeline">
      <li><span class="timeline__y">${SITE.founded}</span><div><h3>Création d’Artirenov</h3><p>Alexandre Sion fonde Artirenov : une entreprise de rénovation et d’aménagement, avec un interlocuteur unique pour chaque projet.</p></div></li>
      <li><span class="timeline__y">2019</span><div><h3>Thibault Pinon devient associé</h3><p>Il rejoint Alexandre Sion à la direction de l’entreprise.</p></div></li>
      <li><span class="timeline__y">Aujourd’hui</span><div><h3>Plus de 50 artisans et collaborateurs</h3><p>Bureau d’études, architectes d’intérieur, ateliers de menuiserie et équipes de chantier travaillent ensemble depuis Trélazé.</p></div></li>
    </ol>
  </div>
</section>
<section class="section section--sand section--tight">
  <div class="wrap grid-2 grid-2--top">
    <div>
      <p class="eyebrow">Patrimoine & confort</p>
      <h2 class="h2" style="margin-top:12px">L’ancien et le neuf,<br>dans le même chantier.</h2>
    </div>
    <div class="prose">
      <p class="statement statement--sm">Pierres apparentes, menuiseries traditionnelles, parquet massif en point de Hongrie : nous préservons ce qui fait le caractère d’un lieu. <span class="muted">Et nous y intégrons le confort d’aujourd’hui : domotique, éclairage, chauffage, et même ascenseur.</span></p>
      <p>Les travaux se font dans l’ancien comme dans le neuf, de la maison de famille au plateau de bureaux.</p>
    </div>
  </div>
</section>
<section class="section section--tight" id="expertises">
  <div class="wrap">
    <div class="grid-2 grid-2--top">
      <h2 class="h2">16 savoir-faire,<br>une seule entreprise.</h2>
      <p class="lead">Chaque métier a sa propre équipe. Nous les coordonnons pour que le chantier avance sans temps mort.</p>
    </div>
    <div class="expertises">
      ${EXPERTISES.map((g, gi) => `<section class="expertise" aria-labelledby="ex-${gi}"><h3 id="ex-${gi}">${esc(g.title)}</h3><ul>${g.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></section>`).join('')}
    </div>
  </div>
</section>
<section class="section section--sand section--tight">
  <div class="wrap grid-2 grid-2--top">
    <h2 class="h2">Notre manière de travailler</h2>
    <div class="pillars pillars--col">
      <article class="pillar"><span class="round-ico">${icon('home')}</span><h3>Respect de l’existant</h3><p>Nous rénovons sans dénaturer : moulures, parquets, pierre et boiseries sont préservés.</p></article>
      <article class="pillar"><span class="round-ico">${icon('users')}</span><h3>Un seul interlocuteur</h3><p>Du devis à la livraison, Artirenov coordonne l’ensemble des corps d’état.</p></article>
      <article class="pillar"><span class="round-ico">${icon('compass')}</span><h3>Une méthode en quatre temps</h3><p>Étude et conception, conseil, travaux et coordination, livraison et suivi.</p></article>
    </div>
  </div>
</section>
<section class="section section--tight">
  <div class="wrap grid-2 grid-2--top">
    <h2 class="h2">Notre siège</h2>
    <div>
      <address class="addr">${SITE.address.street}<br>${SITE.address.zip} ${SITE.address.city}</address>
      <p class="lead" style="margin-top:16px">${SITE.hours}.</p>
      <div class="page-hero__cta">${btn('Nous contacter', '/contact/', 'chat', 'outline')}${btn('Notre équipe', '/entreprise/equipe/', 'users', 'outline')}${btn('Notre méthode', '/notre-methode/', 'arrow-right', 'outline')}</div>
    </div>
  </div>
</section>
${ctaBand()}`;
    },
  },
  {
    url: '/entreprise/equipe/',
    title: 'Notre équipe',
    desc: 'L’équipe Artirenov : direction, bureau d’études, électriciens, plombiers, menuisiers, peintres, maçons… plus de 50 artisans et collaborateurs à Angers.',
    hero: 'page',
    trail: [...T, { title: 'Notre équipe', url: '/entreprise/equipe/' }],
    render() {
      return `
${pageHero({ trail: this.trail, eyebrow: 'L’entreprise', title: 'Des artisans<br>et des collaborateurs.', lead: 'Plus de 50 artisans et collaborateurs travaillent chaque jour sur vos chantiers, coordonnés par un interlocuteur unique.' })}
${heroImg('immeuble-centre-ville-hd.jpg', 'Plateau rénové dans un immeuble du centre-ville d’Angers')}
<section class="section section--tight">
  <div class="wrap grid-2 grid-2--top">
    <p class="eyebrow">Savoir-faire</p>
    <div class="prose">
      <p class="statement statement--sm">Chaque chantier réunit plusieurs métiers. Artirenov les coordonne pour que vous n’ayez qu’une seule personne à qui parler, de la première visite à la remise des clés.</p>
      <div class="page-hero__cta">${btn('Rejoindre l’équipe', '/entreprise/recrutement/', 'users', 'primary')}${btn('Notre méthode', '/notre-methode/', 'arrow-right', 'outline')}</div>
    </div>
  </div>
</section>
<section class="section section--sand section--tight">
  <div class="wrap">
    <div class="grid-2 grid-2--top">
      <h2 class="h2">Votre équipe<br>de rénovation.</h2>
      <p class="lead">Alexandre Sion, fondateur, et son équipe de direction restent vos interlocuteurs tout au long du projet.</p>
    </div>
    <ul class="leaders">
      ${DIRECTION.map((d) => `<li class="leader"><span class="avatar avatar--lg" aria-hidden="true">${initials(d.name)}</span><h3>${esc(d.name)}</h3><p class="leader__role">${esc(d.role)}</p>${d.note ? `<p class="muted">${esc(d.note)}</p>` : ''}</li>`).join('')}
    </ul>
  </div>
</section>
<section class="section section--tight" id="poles">
  <div class="wrap">
    <div class="grid-2 grid-2--top">
      <h2 class="h2">Une équipe,<br>dix pôles.</h2>
      <p class="lead">Du bureau d’études aux ateliers, chaque pôle réunit des professionnels qui travaillent main dans la main. Ouvrez un pôle pour découvrir ses membres.</p>
    </div>
    <div class="poles">
      ${POLES.map((p, i) => `<details class="pole"${i === 0 ? ' open' : ''}><summary><span class="pole__t">${esc(p.title)}</span><span class="pole__n">${p.members.length} ${p.members.length > 1 ? 'personnes' : 'personne'}</span><span class="pole__i" aria-hidden="true">${icon('plus')}</span></summary><ul class="pole__list">${p.members.map(([n, r]) => `<li><span class="avatar" aria-hidden="true">${initials(n)}</span><span><strong>${esc(n)}</strong><br><span class="muted">${esc(r)}</span></span></li>`).join('')}</ul></details>`).join('')}
    </div>
  </div>
</section>
<section class="section section--sand section--tight">
  <div class="wrap grid-2 grid-2--top">
    <h2 class="h2">Travaillons<br>ensemble.</h2>
    <div class="prose">
      <p class="statement statement--sm">Un interlocuteur unique prend en charge l’ensemble des prestations, de l’étude à la livraison. <span class="muted">Parlez-nous de votre projet : nous revenons vers vous pour organiser une première visite.</span></p>
      <div class="page-hero__cta">${btn('Prendre rendez-vous', '/contact/', 'chat', 'primary')}${btn('Voir nos réalisations', '/realisations/', 'images', 'outline')}</div>
    </div>
  </div>
</section>
${ctaBand()}`;
    },
  },
  {
    url: '/entreprise/recrutement/',
    title: 'Recrutement',
    desc: 'Rejoindre Artirenov : offres d’emploi et candidatures spontanées pour les métiers de la rénovation à Angers.',
    hero: 'page',
    trail: [...T, { title: 'Recrutement', url: '/entreprise/recrutement/' }],
    render() {
      return `
${pageHero({ trail: this.trail, eyebrow: 'Recrutement', title: 'Rejoignez<br>Artirenov.', lead: 'Artisans et collaborateurs : nous sommes toujours attentifs aux profils qui partagent notre exigence du travail bien fait.' })}
${heroImg('appartement-triplex-hd.jpg', 'Cuisine d’un appartement triplex rénové par Artirenov')}
<section class="section section--tight" id="offres">
  <div class="wrap grid-2 grid-2--top">
    <h2 class="h2">Offres d’emploi</h2>
    <div class="prose">
      <p class="statement statement--sm">Les offres en cours seront publiées sur cette page. En attendant, vous pouvez nous écrire pour une candidature spontanée.</p>
      <ul class="infos infos--plain">
        <li><span>${icon('mail', 'ico--sm')} E-mail</span><a href="mailto:${SITE.email}?subject=Candidature%20spontan%C3%A9e">${SITE.email}</a></li>
        <li><span>${icon('phone', 'ico--sm')} Téléphone</span><a href="${SITE.phoneHref}">${SITE.phone}</a></li>
        <li><span>${icon('pin', 'ico--sm')} Adresse</span>${SITE.address.street}, ${SITE.address.zip} ${SITE.address.city}</li>
      </ul>
      <p class="muted small">Les données de votre candidature sont utilisées uniquement pour le traitement de celle-ci. <a href="/politique-de-confidentialite/">En savoir plus</a>.</p>
    </div>
  </div>
</section>`;
    },
  },
];
