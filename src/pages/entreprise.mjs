import { SITE } from '../site.mjs';
import { icon, btn, pageHero, ctaBand, heroImg } from '../layout.mjs';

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
      <div class="page-hero__cta">${btn('Nous contacter', '/contact/', 'chat', 'outline')}${btn('Notre équipe', '/entreprise/equipe/', 'users', 'outline')}</div>
    </div>
  </div>
</section>
${ctaBand()}`;
    },
  },
  {
    url: '/entreprise/equipe/',
    title: 'Notre équipe',
    desc: 'L’équipe Artirenov : plus de 50 artisans et collaborateurs au service de vos projets de rénovation à Angers.',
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
