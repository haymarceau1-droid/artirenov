// Équipe Artirenov : noms et fonctions relevés sur le site actuel (page « Notre équipe »).
// À valider avec Artirenov avant mise en ligne : liste à jour, accord de chaque personne, portraits (champ `photo` à ajouter).
export const DIRECTION = [
  { name: 'Alexandre Sion', role: 'Président fondateur', note: 'Fonde Artirenov en 2007.' },
  { name: 'Thibault Pinon', role: 'Associé', note: 'Associé depuis 2019.' },
  { name: 'Thomas Bourgeois-République', role: 'Directeur général', note: '' },
];

export const POLES = [
  { id: 'administratif', title: 'Administratif', members: [
    ['Jean-François', 'Responsable administratif et financier'], ['Amandine', 'Assistante de direction'], ['Linda', 'Assistante administrative'],
    ['Caroline', 'Assistante gestion et accueil'], ['Perrine', 'Alternante comptable'] ] },
  { id: 'bet', title: 'Support technique et bureau d’études', members: [
    ['Simon', 'Responsable travaux'], ['Adrien', 'Chargé d’affaires'], ['Etienne', 'Économiste'], ['Flavie', 'Aide métreur'],
    ['Marine', 'Architecte d’intérieur'], ['Léa', 'Architecte d’intérieur'], ['Marine Villechien', 'Architecte d’intérieur'],
    ['Salomé', 'Apprentie décoratrice'], ['Lilian', 'Apprenti métreur'] ] },
  { id: 'carrelage', title: 'Carrelage et sanitaire', members: [['Florian', 'Responsable carrelage et sanitaire']] },
  { id: 'electricite', title: 'Électricité', members: [
    ['Genséric', 'Chef d’équipe'], ['Matthieu', 'Chef d’équipe'], ['Simon-Pierre', 'Chef d’équipe'],
    ['Mathieu', 'Électricien'], ['Luca', 'Électricien'], ['Baptiste', 'Électricien'] ] },
  { id: 'plomberie', title: 'Plomberie et chauffage', members: [
    ['Malory', 'Plombier'], ['Louis Antoine', 'Plombier chauffagiste'], ['Mickaël', 'Plombier chauffagiste'],
    ['Julien', 'Climaticien'], ['Florian', 'Ouvrier polyvalent'] ] },
  { id: 'platrerie', title: 'Plâtrerie', members: [
    ['Julien', 'Chef d’équipe'], ['Yvonnick', 'Chef d’équipe'], ['Mathieu', 'Plaquiste'], ['Dylan', 'Ouvrier polyvalent'] ] },
  { id: 'peinture', title: 'Peinture', members: [
    ['Nicolas', 'Chef d’équipe'], ['Justine', 'Peintre'], ['Laurence', 'Peintre'], ['Elise', 'Peintre'], ['Antoine', 'Apprenti peintre'] ] },
  { id: 'maconnerie', title: 'Maçonnerie', members: [['Théo', 'Maçon'], ['Teddy', 'Maçon'], ['Vincent', 'Maçon et ouvrier polyvalent']] },
  { id: 'menuiserie', title: 'Menuiserie, charpente et couverture', members: [
    ['Régis', 'Responsable menuiserie'], ['Sébastien', 'Chef d’équipe'], ['Yoann', 'Chef d’équipe'], ['Erwan', 'Responsable études et atelier'],
    ['Jérôme', 'Charpentier'], ['Marius', 'Charpentier'], ['Romain', 'Charpentier'], ['Antoine', 'Couvreur'],
    ['Rudy', 'Menuisier'], ['Arnaud', 'Menuisier'], ['Arnaud', 'Menuisier'], ['Marc-Antoine', 'Menuisier'], ['Nicolas', 'Menuisier'],
    ['Valentin', 'Menuisier'], ['Nathan', 'Menuisier'], ['Pierre-Antoine', 'Menuisier et ouvrier polyvalent'] ] },
  { id: 'depot', title: 'Dépôt', members: [['Kader', 'Chef d’équipe plâtrerie'], ['Vincent', 'Ouvrier polyvalent'], ['Julien', 'Ouvrier polyvalent']] },
];

export const EXPERTISES = [
  { title: 'Gros œuvre et structure', items: ['Maçonnerie traditionnelle', 'Couverture et charpente', 'Métallerie et serrurerie', 'Espaces paysagers'] },
  { title: 'Cloisons, sols et finitions', items: ['Plâtrerie, cloisons sèches et isolation', 'Carrelage et faïence', 'Revêtements de sols', 'Peintures', 'Décoration'] },
  { title: 'Menuiserie et agencement', items: ['Menuiserie', 'Cuisines et agencements', 'Huisseries aluminium, bois et acier'] },
  { title: 'Énergie et confort', items: ['Électricité et domotique', 'Plomberie et sanitaire', 'Climatisation', 'Chauffage, plancher chauffant et pompe à chaleur'] },
];
