# artirenov

Refonte du site d'Artirenov (rénovation et aménagement, Angers · Trélazé, depuis 2007).
Page d'accueil intégrée d'après la maquette Figma « artirenov » (proposition V3), en HTML / CSS / JS sans dépendance.

## Structure

Site statique généré sans dépendance (Node ≥ 18) :

```bash
node build.mjs                 # régénère toutes les pages HTML, sitemap.xml et robots.txt
python3 -m http.server 8080    # puis http://localhost:8080
```

- `src/site.mjs` : identité, coordonnées, arborescence des services.
- `src/data/projects.mjs`, `src/data/services.mjs` : contenu des réalisations et des pages de services.
- `src/layout.mjs` : header, méga menu, menu mobile, footer, cookies, formulaire.
- `src/pages/*.mjs` : une fonction de rendu par page. Les fichiers `.html` à la racine et dans les dossiers sont **générés** : modifier les sources puis relancer `node build.mjs`.
- Les URLs sont absolues depuis la racine (`/contact/`) : le site doit être servi à la racine d'un domaine, en HTTP (pas en `file://`).

Pages (31) : accueil, Particuliers (+3), Professionnels (+4), Notre méthode, Réalisations (+ Avant/Après + 7 fiches projet), L'entreprise (+ Équipe, Recrutement), Contact & devis, Zones d'intervention, Mentions légales, Politique de confidentialité, Gestion des cookies, Déclaration d'accessibilité, Plan du site, 404.

## Photos (`assets/img/`)

Photos d'origine extraites du Figma « artirenov » (page Assets & composants) à leur pleine résolution, plus celles fournies par le client. JPEG qualité 90.

| Fichier | Taille | Utilisation |
|---|---|---|
| `joe-carpa-hd.jpg` | 1440×815 | Hero accueil, fiche Joe Carpa |
| `joe-carpa.jpg`, `joe-carpa-2.jpg` | 960×720, 1280×640 | Carte 01, galerie Joe Carpa |
| `la-chapelle-hd.jpg` | 1920×900 | Fiche La Chapelle, page Professionnels |
| `la-chapelle.jpg`, `la-chapelle-2.jpg` | 800×600 | Carte 02, galerie |
| `immeuble-centre-ville-hd.jpg` (+ `-2`, `-3`) | 1920×900 / 800×600 | Fiche immeuble, galerie |
| `maison-habitation-hd.jpg` (+ `-2`, `-3`) | 1920×900 / 800×600 | Bandeau accueil, page Particuliers, fiche maison |
| `signature-bureaux.jpg`, `-2` | 800×600 | Carte 05, galerie |
| `appartement-triplex-hd.jpg` (+ `-2`, `-3`) | 1920×900 / 800×600 | Bloc Particuliers accueil, fiche triplex |
| `signature-detente-hd.jpg` (+ `-2`, `-3`) | 1920×900 / 800×600 | Bloc Professionnels accueil, fiche espace détente |
| `logo-artirenov-mark.png` | 225×214 | En-tête |

Ajouter une photo à un projet : la déposer ici, puis l'ajouter au champ `gallery` (ou `hd`) du projet dans `src/data/projects.mjs`, et relancer `node build.mjs`.

## Animations

Entrée du hero (zoom lent, titre révélé ligne à ligne), apparitions au scroll, révélation des photos, compteurs, parallaxe douce, méga menu en cascade, filtres de galerie. Tout est désactivé si l'utilisateur demande de réduire les animations (`prefers-reduced-motion`), et le contenu reste visible sans JavaScript.

## Conformité

- RGAA 4.1 : liens d'évitement, focus visible, cibles ≥ 44 px, champs obligatoires signalés, erreurs liées aux champs (`aria-describedby`), menus au clavier (Échap).
- RGPD : bandeau cookies avec « Tout refuser » aussi visible que « Tout accepter », aucun traceur déposé avant consentement, DM Sans auto-hébergée, aucune carte ou vidéo tierce.
- Texte légal à valider avec Artirenov : durée de conservation (3 ans), mentions légales, politique de confidentialité, déclaration d'accessibilité.

## À valider / à brancher

Voir aussi [`CONTENU-A-VALIDER.md`](CONTENU-A-VALIDER.md).

- Envoi du formulaire (`js/main.js`, `TODO`) : endpoint serveur ou service hébergé dans l'UE.
- Chiffres et libellés à confirmer par le client : « +50 artisans et collaborateurs », e-mail `contact@artirenov.com`, horaires.

## Crédits

- Police : DM Sans (SIL OFL 1.1).
- Icônes : Solar par 480 Design (CC BY 4.0) — https://creativecommons.org/licenses/by/4.0/
- Site designé et réalisé par Oswald Solutions.

## Cartes des zones d'intervention

Les deux cartes (région Pays de la Loire, zoom sur Angers) sont des SVG générés : `src/partials/carte-pays-de-la-loire.svg` et `carte-angers.svg`.
Pour les régénérer ou changer les communes mises en avant (`CENTRES` dans le script) :

```
python3 tools/make-map.py departements-pays-de-la-loire.geojson communes-pays-de-la-loire.geojson
node build.mjs
```

Données : https://github.com/gregoiredavid/france-geojson (Licence Ouverte Etalab).

## SEO & icônes

- Favicons (`favicon.ico`, `assets/icons/*`), `site.webmanifest`, image de partage par défaut `assets/img/og-default.jpg` (1200×630) et une image par réalisation dans `assets/img/og/`.
- `<head>` généré dans `src/layout.mjs` : title, description, canonical, robots, Open Graph, Twitter Card, JSON-LD (entreprise locale, WebSite, fil d’Ariane).
- `sitemap.xml` (avec `lastmod`) et `robots.txt` générés par `node build.mjs`.
- À valider : domaine définitif (`SITE.url` dans `src/site.mjs`), horaires, e-mail ; ajouter les profils sociaux dans `sameAs` quand ils existent.
