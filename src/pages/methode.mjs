import { icon, btn, pageHero, ctaBand, heroImg } from '../layout.mjs';

const STEPS = [
  { n: '01', ico: 'compass', t: 'Étude & conception', d: 'Visite, relevés et plans. Nous définissons ensemble le projet, le budget et le planning.', list: ['Visite sur place et relevés', 'Plans et définition du projet', 'Budget et planning'] },
  { n: '02', ico: 'chat', t: 'Conseil & accompagnement', d: 'Choix des matériaux, des finitions et des solutions techniques adaptées à votre bien.', list: ['Matériaux et finitions', 'Solutions techniques adaptées', 'Réponses à vos questions'] },
  { n: '03', ico: 'users', t: 'Travaux & coordination', d: 'Artirenov coordonne l’ensemble des corps d’état et assure le suivi du chantier.', list: ['Un seul interlocuteur', 'Coordination de tous les corps d’état', 'Suivi du chantier'] },
  { n: '04', ico: 'key', t: 'Livraison & suivi', d: 'Réception des travaux, levée des réserves et suivi après la livraison.', list: ['Réception des travaux', 'Levée des réserves', 'Suivi après la livraison'] },
];

export default [{
  url: '/notre-methode/',
  title: 'Notre méthode',
  desc: 'La méthode Artirenov : un chantier maîtrisé en quatre temps — étude et conception, conseil, travaux et coordination, livraison et suivi.',
  hero: 'page',
  trail: [{ title: 'Notre méthode', url: '/notre-methode/' }],
  render() {
    return `
${pageHero({ trail: this.trail, eyebrow: 'Notre méthode', title: 'Un chantier maîtrisé,<br>en quatre temps.', lead: 'De la première visite à la remise des clés, Artirenov vous accompagne avec un seul interlocuteur et une méthode claire.', ctas: btn('Demander un devis', '/contact/', 'file-text', 'primary') })}
${heroImg('maison-habitation-hd.jpg', 'Maison d’habitation rénovée par Artirenov à Angers')}
<section class="section section--tight">
  <ol class="wrap m-steps">
    ${STEPS.map((s) => `
    <li class="m-step" id="etape-${s.n}">
      <div class="m-step__n">${s.n}</div>
      <div class="m-step__main"><span class="round-ico">${icon(s.ico)}</span><h2 class="h2">${s.t}</h2><p class="lead">${s.d}</p></div>
      <ul class="m-step__list">${s.list.map((l) => `<li>${icon('check', 'ico--sm')}${l}</li>`).join('')}</ul>
    </li>`).join('')}
  </ol>
</section>
${ctaBand('Prêt à démarrer ?', 'La première étape : une visite pour comprendre votre projet. Nous revenons vers vous pour en convenir.')}`;
  },
}];
