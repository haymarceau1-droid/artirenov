// Contenu des pages Particuliers / Professionnels.
// Textes descriptifs et prudents : aucun chiffre, aucune certification, aucune garantie inventés.
// À relire avec Artirenov (voir CONTENU-A-VALIDER.md).

export const HUBS = {
  particuliers: {
    eyebrow: 'Parcours habitat',
    title: 'Rénover votre maison,<br>votre appartement, votre loft.',
    lead: 'Rénovation de maisons, d’appartements et de lofts. Cuisines, salles de bains, combles : un projet clé en main, pensé pour durer.',
    pillars: [
      { ico: 'home', t: 'Respect de l’existant', d: 'Moulures, parquets, pierre, boiseries : nous rénovons sans effacer ce qui fait le caractère de votre bien.' },
      { ico: 'users', t: 'Un seul interlocuteur', d: 'Tous corps d’état coordonnés par Artirenov, du devis à la livraison.' },
      { ico: 'compass', t: 'Un projet clair', d: 'Budget, planning et choix techniques définis ensemble avant le démarrage des travaux.' },
    ],
    cat: 'particuliers',
    cards: {
      'renovation-maison': 'Rénover une maison dans sa globalité ou pièce par pièce, en préservant son caractère.',
      'appartements-immeubles-lofts': 'Appartements, immeubles et lofts : des chantiers en milieu urbain, coordonnés de bout en bout.',
      'renovation-cle-en-main': 'Un seul interlocuteur et tous les corps d’état, de l’étude à la remise des clés.',
    },
    ph: { 'renovation-maison': 4, 'appartements-immeubles-lofts': 3, 'renovation-cle-en-main': 6 },
  },
  professionnels: {
    eyebrow: 'Parcours entreprises',
    title: 'Des espaces aux normes,<br>pensés pour votre activité.',
    lead: 'Bureaux, commerces, bars et restaurants. Des espaces aux normes, conçus pour votre activité et votre image.',
    pillars: [
      { ico: 'shield', t: 'Espaces aux normes', d: 'Sécurité incendie et accessibilité PMR intégrées dès l’étude du projet.' },
      { ico: 'buildings', t: 'Votre image, votre activité', d: 'Des aménagements conçus pour la façon dont vous recevez, travaillez et accueillez.' },
      { ico: 'users', t: 'Un seul interlocuteur', d: 'Tous corps d’état coordonnés par Artirenov, du devis à la livraison.' },
    ],
    cat: 'professionnels',
    cards: {
      'bureaux-locaux': 'Bureaux et locaux d’entreprise : aménager, restructurer, mettre aux normes.',
      'normes-incendie-pmr': 'Sécurité incendie et accessibilité PMR : des espaces conformes dès la conception.',
      'commerces-bars-restaurants': 'Commerces, bars et restaurants : des lieux pensés pour accueillir.',
      'restructuration-batiments': 'Restructuration de bâtiments : redonner un usage à des volumes existants.',
    },
    ph: { 'bureaux-locaux': 5, 'normes-incendie-pmr': 7, 'commerces-bars-restaurants': 1, 'restructuration-batiments': 3 },
  },
};

export const SUBPAGES = {
  'particuliers/renovation-maison': {
    hub: 'particuliers', ico: 'home',
    title: 'Rénovation de maison',
    h1: 'Rénover votre maison<br>sans la dénaturer.',
    desc: 'Rénovation de maison à Angers et dans le Grand Ouest : complète ou pièce par pièce, cuisines, salles de bains, combles. Un seul interlocuteur, tous corps d’état.',
    lead: 'Rénover une maison, c’est la rendre plus confortable sans effacer ce qui fait son caractère. Nous conduisons le chantier de l’étude à la remise des clés.',
    body: 'Chaque maison a son histoire et ses contraintes. Nous commençons par une visite et des relevés, puis nous définissons avec vous le projet, le budget et le planning. Les travaux sont ensuite coordonnés par Artirenov, avec un seul interlocuteur pour l’ensemble des corps d’état.',
    does: ['Rénovation complète ou par pièces', 'Cuisines et salles de bains', 'Combles et aménagement', 'Préservation des moulures, parquets, pierre et boiseries', 'Coordination de tous les corps d’état', 'Suivi de chantier et réception des travaux'],
    projects: ['maison-d-habitation', 'appartement-triplex'],
    faq: [
      ['Peut-on rénover une maison pièce par pièce ?', 'Oui, selon votre projet. Lors de la première visite, nous définissons ensemble les travaux à mener et leur ordre d’intervention.'],
      ['Comment le devis est-il établi ?', 'Après une première visite et des relevés. Nous définissons ensemble le projet, le budget et le planning avant d’établir le devis.'],
      ['Qui coordonne les différents corps d’état ?', 'Artirenov. Vous n’avez qu’un seul interlocuteur, du devis à la livraison.'],
    ],
  },
  'particuliers/appartements-immeubles-lofts': {
    hub: 'particuliers', ico: 'buildings',
    title: 'Appartements, immeubles & lofts',
    h1: 'Appartements, immeubles<br>et lofts.',
    desc: 'Rénovation d’appartements, d’immeubles et de lofts à Angers : chantiers en milieu urbain coordonnés de bout en bout par Artirenov.',
    lead: 'Rénover un appartement, un immeuble ou un loft demande de composer avec un bâti existant et un environnement urbain. Nous coordonnons le chantier de bout en bout.',
    body: 'De l’appartement triplex à l’immeuble de centre-ville, en passant par les volumes de loft, chaque projet est étudié sur place. Nous vous accompagnons dans le choix des matériaux et des finitions, puis nous organisons l’intervention des corps d’état.',
    does: ['Appartements, jusqu’au triplex', 'Immeubles : parties communes et logements', 'Lofts et grands volumes', 'Cuisines et salles de bains', 'Coordination des corps d’état et du calendrier', 'Réception et levée des réserves'],
    projects: ['immeuble-centre-ville', 'appartement-triplex'],
    faq: [
      ['Intervenez-vous sur des immeubles entiers ?', 'Oui, nous avons réalisé la rénovation d’un immeuble de centre-ville comprenant un commerce et trois T2 à Angers.'],
      ['Comment démarre un projet ?', 'Par une visite sur place et des relevés, puis la définition du projet, du budget et du planning.'],
    ],
  },
  'particuliers/renovation-cle-en-main': {
    hub: 'particuliers', ico: 'key',
    title: 'Rénovation clé en main',
    h1: 'Un seul interlocuteur,<br>tous corps d’état.',
    desc: 'Rénovation clé en main à Angers : Artirenov coordonne tous les corps d’état, de l’étude à la remise des clés, avec un interlocuteur unique.',
    lead: 'Un projet clé en main, c’est un seul interlocuteur du devis à la livraison. Artirenov coordonne l’ensemble des corps d’état et assure le suivi du chantier.',
    body: 'Vous n’avez pas à chercher, à relancer et à coordonner plusieurs entreprises. Nous prenons en charge l’étude, le conseil, les travaux et la livraison, en quatre temps clairement identifiés.',
    does: ['Étude et conception du projet', 'Conseil sur les matériaux et les finitions', 'Coordination de l’ensemble des corps d’état', 'Suivi de chantier', 'Réception des travaux et levée des réserves', 'Suivi après la livraison'],
    projects: ['maison-d-habitation', 'immeuble-centre-ville'],
    faq: [
      ['Que comprend une rénovation clé en main ?', 'L’étude et la conception, le conseil, la coordination des travaux et la livraison, avec Artirenov comme interlocuteur unique.'],
      ['Y a-t-il un suivi après la livraison ?', 'Oui : la méthode d’Artirenov prévoit la réception des travaux, la levée des réserves et un suivi après la livraison.'],
    ],
  },
  'professionnels/bureaux-locaux': {
    hub: 'professionnels', ico: 'case',
    title: 'Bureaux & locaux d’entreprise',
    h1: 'Bureaux et locaux<br>d’entreprise.',
    desc: 'Aménagement et rénovation de bureaux et de locaux d’entreprise à Angers : espaces aux normes, conçus pour votre activité.',
    lead: 'Des bureaux et des ateliers conçus pour votre activité et votre image, aux normes, livrés clés en main.',
    body: 'Nous avons notamment réalisé les bureaux et ateliers Signature à Saint-Barthélemy-d’Anjou, sur 1 200 m², ainsi qu’un espace détente. Chaque projet est étudié avec vous : usages, circulation, contraintes réglementaires, budget et planning.',
    does: ['Bureaux et ateliers', 'Espaces de détente et de réception', 'Mise aux normes incendie et PMR', 'Restructuration de plateaux', 'Coordination de tous les corps d’état', 'Planning adapté à la poursuite de votre activité'],
    projects: ['bureaux-et-ateliers-signature', 'espace-detente-bureaux-signature'],
    faq: [
      ['Intervenez-vous sur de grandes surfaces ?', 'Oui, par exemple 1 200 m² pour les bureaux et ateliers Signature à Saint-Barthélemy-d’Anjou.'],
      ['Comment organisez-vous les travaux pendant l’activité ?', 'Le planning est défini ensemble lors de l’étude, en fonction de vos contraintes d’exploitation.'],
    ],
  },
  'professionnels/normes-incendie-pmr': {
    hub: 'professionnels', ico: 'shield',
    title: 'Normes incendie & PMR',
    h1: 'Des espaces conformes,<br>dès la conception.',
    desc: 'Mise aux normes incendie et accessibilité PMR pour bureaux, commerces, bars et restaurants à Angers : prise en compte dès l’étude du projet.',
    lead: 'La sécurité incendie et l’accessibilité des personnes à mobilité réduite ne s’ajoutent pas à la fin : nous les intégrons dès l’étude de votre projet.',
    body: 'Les exigences applicables dépendent du type d’établissement et de son usage. Nous les identifions avec vous au moment de la visite et de la conception, puis nous coordonnons les travaux nécessaires avec le reste du chantier.',
    does: ['Prise en compte de la sécurité incendie dans la conception', 'Accessibilité PMR : cheminements, sanitaires, accès', 'Coordination des travaux de mise aux normes', 'Intégration au projet global d’aménagement'],
    projects: ['restaurant-joe-carpa', 'bar-de-nuit-la-chapelle'],
    faq: [
      ['Les normes dépendent-elles de mon activité ?', 'Oui. Les règles varient selon le type d’établissement et sa configuration. Nous faisons le point avec vous dès la phase d’étude.'],
      ['La mise aux normes peut-elle être combinée à une rénovation ?', 'Oui, c’est le plus efficace : elle est intégrée au projet et coordonnée avec les autres corps d’état.'],
    ],
  },
  'professionnels/commerces-bars-restaurants': {
    hub: 'professionnels', ico: 'store',
    title: 'Commerces, bars & restaurants',
    h1: 'Des lieux pensés<br>pour accueillir.',
    desc: 'Rénovation et aménagement de commerces, bars et restaurants à Angers : Joe Carpa, La Chapelle… des lieux transformés, livrés clés en main.',
    lead: 'Un restaurant, un bar ou un commerce se joue sur l’accueil et l’ambiance. Nous concevons et réalisons des lieux à votre image, de l’étude à la remise des clés.',
    body: 'Nous avons transformé le restaurant Joe Carpa et le bar de nuit La Chapelle à Angers. Un client témoigne : la rénovation complète de son restaurant a dépassé ses attentes, avec des finitions impeccables et le respect des délais.',
    does: ['Restaurants et cafés', 'Bars et lieux de nuit', 'Commerces et boutiques', 'Aménagements aux normes incendie et PMR', 'Coordination des corps d’état et du planning'],
    projects: ['restaurant-joe-carpa', 'bar-de-nuit-la-chapelle'],
    faq: [
      ['Faites-vous des rénovations complètes de restaurants ?', 'Oui. Un client, Numéro10 Livraison, a confié à Artirenov la rénovation complète de son restaurant.'],
      ['Comment limiter la durée de fermeture ?', 'Le planning est construit avec vous lors de l’étude, en fonction de vos contraintes d’ouverture.'],
    ],
  },
  'professionnels/restructuration-batiments': {
    hub: 'professionnels', ico: 'layers',
    title: 'Restructuration de bâtiments',
    h1: 'Redonner un usage<br>à des volumes existants.',
    desc: 'Restructuration de bâtiments à Angers : changement d’usage, redistribution des espaces, coordination de tous les corps d’état par Artirenov.',
    lead: 'Restructurer un bâtiment, c’est repenser la distribution de ses espaces pour un nouvel usage, en tirant parti de l’existant.',
    body: 'Chaque restructuration commence par une visite, des relevés et des plans. Nous définissons ensemble le programme, le budget et le planning, puis nous coordonnons l’ensemble des corps d’état jusqu’à la livraison.',
    does: ['Redistribution des espaces', 'Changement d’usage', 'Mise aux normes incendie et PMR', 'Coordination de tous les corps d’état', 'Suivi de chantier et réception'],
    projects: ['immeuble-centre-ville', 'bureaux-et-ateliers-signature'],
    faq: [
      ['Par où commence un projet de restructuration ?', 'Par une visite, des relevés et des plans, qui permettent de définir le programme, le budget et le planning.'],
    ],
  },
};
