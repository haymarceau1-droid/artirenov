// Réalisations. Seuls les faits connus sont renseignés.
// Champs optionnels à compléter avec Artirenov (affichés automatiquement s'ils existent) :
//   hd: grande photo (1920 px), gallery: [photos], surface, duree, travaux: [..], intro (texte libre), avant: 'fichier.jpg', apres: 'fichier.jpg'

export const PROJECTS = [
  { n: '01', slug: 'restaurant-joe-carpa', title: 'Restaurant Joe Carpa', place: 'Angers', kind: 'Restaurant', cats: ['professionnels'], ph: 1, alt: 'Restaurant Joe Carpa, Angers', hd: 'joe-carpa-hd.jpg', gallery: ['joe-carpa.jpg', 'joe-carpa-2.jpg'] },
  { n: '02', slug: 'bar-de-nuit-la-chapelle', title: 'Bar de nuit La Chapelle', place: 'Angers', kind: 'Bar', cats: ['professionnels'], ph: 2, alt: 'Bar de nuit La Chapelle, Angers', hd: 'la-chapelle-hd.jpg', gallery: ['la-chapelle.jpg', 'la-chapelle-2.jpg'] },
  { n: '03', slug: 'immeuble-centre-ville', title: 'Immeuble centre-ville', place: 'Angers', kind: '1 commerce, 3 T2', cats: ['particuliers'], ph: 3, alt: 'Immeuble du centre-ville d’Angers', hd: 'immeuble-centre-ville-hd.jpg', gallery: ['immeuble-centre-ville.jpg', 'immeuble-centre-ville-2.jpg', 'immeuble-centre-ville-3.jpg'] },
  { n: '04', slug: 'maison-d-habitation', title: 'Maison d’habitation', place: 'Angers', kind: 'Rénovation complète', cats: ['particuliers', 'avant-apres'], ph: 4, alt: 'Maison d’habitation rénovée', hd: 'maison-habitation-hd.jpg', gallery: ['maison-habitation.jpg', 'maison-habitation-2.jpg', 'maison-habitation-3.jpg'] },
  { n: '05', slug: 'bureaux-et-ateliers-signature', title: 'Bureaux et ateliers Signature', place: 'Saint-Barthélemy-d’Anjou', kind: 'Bureaux et ateliers', surface: '1 200 m²', cats: ['professionnels'], ph: 5, alt: 'Bureaux et ateliers Signature', gallery: ['signature-bureaux.jpg', 'signature-bureaux-2.jpg'] },
  { n: '06', slug: 'appartement-triplex', title: 'Appartement triplex', place: 'Angers', kind: 'Appartement', cats: ['particuliers'], ph: 6, alt: 'Appartement triplex', hd: 'appartement-triplex-hd.jpg', gallery: ['appartement-triplex.jpg', 'appartement-triplex-2.jpg', 'appartement-triplex-3.jpg'] },
  { n: '07', slug: 'espace-detente-bureaux-signature', title: 'Espace détente, bureaux Signature', place: 'Saint-Barthélemy-d’Anjou', kind: 'Bureaux', cats: ['professionnels'], ph: 7, alt: 'Espace détente des bureaux Signature', hd: 'signature-detente-hd.jpg', gallery: ['signature-detente.jpg', 'signature-detente-2.jpg', 'signature-detente-3.jpg'] },
];

export const CAT_LABEL = { particuliers: 'Particuliers', professionnels: 'Professionnels', 'avant-apres': 'Avant / Après' };
export const projectUrl = (p) => `/realisations/${p.slug}/`;
export const subtitle = (p) => `${p.place} · ${p.kind}${p.surface && !p.kind.includes(p.surface) ? ` · ${p.surface}` : ''}`;
