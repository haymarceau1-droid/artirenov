// Données globales du site : identité, arborescence, coordonnées.
// Tout ce qui est marqué « à valider » doit être confirmé par Artirenov avant la mise en ligne.

export const SITE = {
  name: 'Artirenov',
  url: 'https://www.artirenov.com', // à valider : domaine définitif
  phone: '02 41 77 32 57',
  phoneHref: 'tel:+33241773257',
  email: 'contact@artirenov.com', // à valider
  address: { street: '50 rue des Perreyeux', zip: '49800', city: 'Trélazé' },
  founded: 2007,
  hours: 'Du lundi au vendredi', // à valider
  credit: { label: 'Oswald Solutions', url: 'https://oswald-solutions.fr' },
};

export const SERVICES = {
  particuliers: {
    url: '/particuliers/',
    title: 'Particuliers',
    children: [
      { slug: 'renovation-maison', title: 'Rénovation de maison' },
      { slug: 'appartements-immeubles-lofts', title: 'Appartements, immeubles & lofts' },
      { slug: 'renovation-cle-en-main', title: 'Rénovation clé en main' },
    ],
  },
  professionnels: {
    url: '/professionnels/',
    title: 'Professionnels',
    children: [
      { slug: 'bureaux-locaux', title: 'Bureaux & locaux d’entreprise' },
      { slug: 'normes-incendie-pmr', title: 'Normes incendie & PMR' },
      { slug: 'commerces-bars-restaurants', title: 'Commerces, bars & restaurants' },
      { slug: 'restructuration-batiments', title: 'Restructuration de bâtiments' },
    ],
  },
};

// Zones d'intervention : liste suggérée dans l'arborescence, à valider avec Artirenov.
export const ZONES = ['Angers', 'Trélazé', 'Avrillé', 'Les Ponts-de-Cé'];

export const LEGAL_LINKS = [
  { url: '/zones-d-intervention/', title: 'Zones d’intervention' },
  { url: '/mentions-legales/', title: 'Mentions légales' },
  { url: '/politique-de-confidentialite/', title: 'Politique de confidentialité' },
  { url: '/accessibilite/', title: 'Accessibilité : non conforme (audit à venir)' },
  { url: '/plan-du-site/', title: 'Plan du site' },
];
