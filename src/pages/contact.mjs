import { SITE } from '../site.mjs';
import { icon, pageHero, formHtml } from '../layout.mjs';

const osm = `https://www.openstreetmap.org/search?query=${encodeURIComponent(`${SITE.address.street} ${SITE.address.zip} ${SITE.address.city}`)}`;

export default [{
  url: '/contact/',
  title: 'Contact & devis',
  desc: 'Demandez votre devis à Artirenov : décrivez vos travaux, nous revenons vers vous pour organiser une première visite. Siège à Trélazé, près d’Angers.',
  hero: 'page',
  trail: [{ title: 'Contact & devis', url: '/contact/' }],
  render() {
    return `
${pageHero({ trail: this.trail, eyebrow: 'Conversion', title: 'Parlons de<br>votre projet.', lead: 'Décrivez-nous vos travaux : nous revenons vers vous pour organiser une première visite et établir votre devis.' })}
<section class="section section--tight">
  <div class="wrap contact grid-2 grid-2--top">
    <div class="contact__intro">
      <h2 class="h3">Coordonnées</h2>
      <dl class="infos">
        <div><dt>Téléphone</dt><dd><a href="${SITE.phoneHref}">${SITE.phone}</a></dd></div>
        <div><dt>E-mail</dt><dd><a href="mailto:${SITE.email}">${SITE.email}</a></dd></div>
        <div><dt>Adresse</dt><dd>${SITE.address.street}, ${SITE.address.zip} ${SITE.address.city}</dd></div>
        <div><dt>Horaires</dt><dd>${SITE.hours}</dd></div>
      </dl>
      <p class="small muted">Siège à Trélazé. <a href="${osm}" rel="noopener" target="_blank">Voir sur OpenStreetMap<span class="sr-only"> (s’ouvre dans un nouvel onglet)</span> ${icon('arrow-up-right', 'ico--sm')}</a></p>
    </div>
    ${formHtml()}
  </div>
</section>`;
  },
}];
