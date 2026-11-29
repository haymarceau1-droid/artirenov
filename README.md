# artirenov

Refonte du site d'Artirenov (rénovation et aménagement, Angers · Trélazé, depuis 2007).
Page d'accueil intégrée d'après la maquette Figma « artirenov » (proposition V3), en HTML / CSS / JS sans dépendance.

## Lancer en local

```bash
python3 -m http.server 8080   # puis http://localhost:8080
```

Les icônes sont chargées depuis `assets/icons.svg` : le site doit être servi en HTTP (pas en `file://`).

## Photos à ajouter dans `assets/img/`

Les photos ne sont pas dans le dépôt (non récupérables automatiquement). Sans elles, des dégradés de repli s'affichent.
Déposer les fichiers suivants (JPEG, idéalement ≥ 1600 px de large, < 300 Ko après compression) :

| Fichier | Utilisation |
|---|---|
| `joe-carpa-hd.jpg` | Hero |
| `joe-carpa.jpg` | Galerie 01, méga menu |
| `la-chapelle.jpg` | Galerie 02 |
| `immeuble-centre-ville.jpg` | Galerie 03 |
| `maison-habitation.jpg` | Bandeau plein écran, galerie 04 |
| `signature-bureaux.jpg` | Galerie 05 |
| `appartement-triplex.jpg` | Galerie 06, carte Particuliers |
| `signature-detente.jpg` | Galerie 07, carte Professionnels, méga menu |

Le logo (`assets/img/logo-artirenov.png`) n'est pas encore branché : le header utilise le mot-symbole « ARTIRENOV ».

## Conformité

- RGAA 4.1 : liens d'évitement, focus visible, cibles ≥ 44 px, champs obligatoires signalés, erreurs liées aux champs (`aria-describedby`), menus au clavier (Échap).
- RGPD : bandeau cookies avec « Tout refuser » aussi visible que « Tout accepter », aucun traceur déposé avant consentement, DM Sans auto-hébergée, aucune carte ou vidéo tierce.
- Texte légal à valider avec Artirenov : durée de conservation (3 ans), mentions légales, politique de confidentialité, déclaration d'accessibilité.

## À valider / à brancher

- Envoi du formulaire (`js/main.js`, `TODO`) : endpoint serveur ou service hébergé dans l'UE.
- Chiffres et libellés à confirmer par le client : « +50 artisans et collaborateurs », e-mail `contact@artirenov.com`, horaires.
- Pages secondaires (Réalisations, fiches projet, mentions légales…) : liens `#` pour l'instant.

## Crédits

- Police : DM Sans (SIL OFL 1.1).
- Icônes : Solar par 480 Design (CC BY 4.0) — https://creativecommons.org/licenses/by/4.0/
- Site designé et réalisé par Oswald Solutions.
