// Réalisations. Seuls les faits connus sont renseignés.
// Champs optionnels à compléter avec Artirenov (affichés automatiquement s'ils existent) :
//   surface, duree, travaux: [..], intro (texte libre), avant: 'fichier.jpg', apres: 'fichier.jpg'

export const PROJECTS = [
  { n: '01', slug: 'restaurant-joe-carpa', title: 'Restaurant Joe Carpa', place: 'Angers', kind: 'Restaurant', cats: ['professionnels'], ph: 1, alt: 'Restaurant Joe Carpa, Angers' },
  { n: '02', slug: 'bar-de-nuit-la-chapelle', title: 'Bar de nuit La Chapelle', place: 'Angers', kind: 'Bar', cats: ['professionnels'], ph: 2, alt: 'Bar de nuit La Chapelle, Angers' },
  { n: '03', slug: 'immeuble-centre-ville', title: 'Immeuble centre-ville', place: 'Angers', kind: '1 commerce, 3 T2', cats: ['particuliers'], ph: 3, alt: 'Immeuble du centre-ville d’Angers' },
  { n: '04', slug: 'maison-d-habitation', title: 'Maison d’habitation', place: 'Angers', kind: 'Rénovation complète', cats: ['particuliers', 'avant-apres'], ph: 4, alt: 'Maison d’habitation rénovée' },
  { n: '05', slug: 'bureaux-et-ateliers-signature', title: 'Bureaux et ateliers Signature', place: 'Saint-Barthélemy-d’Anjou', kind: 'Bureaux et ateliers', surface: '1 200 m²', cats: ['professionnels'], ph: 5, alt: 'Bureaux et ateliers Signature' },
  { n: '06', slug: 'appartement-triplex', title: 'Appartement triplex', place: 'Angers', kind: 'Appartement', cats: ['particuliers'], ph: 6, alt: 'Appartement triplex' },
  { n: '07', slug: 'espace-detente-bureaux-signature', title: 'Espace détente, bureaux Signature', place: 'Saint-Barthélemy-d’Anjou', kind: 'Bureaux', cats: ['professionnels'], ph: 7, alt: 'Espace détente des bureaux Signature' },
];

export const CAT_LABEL = { particuliers: 'Particuliers', professionnels: 'Professionnels', 'avant-apres': 'Avant / Après' };
export const projectUrl = (p) => `/realisations/${p.slug}/`;
export const subtitle = (p) => `${p.place} · ${p.kind}${p.surface && !p.kind.includes(p.surface) ? ` · ${p.surface}` : ''}`;
