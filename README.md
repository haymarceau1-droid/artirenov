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

## Photos à ajouter dans `assets/img/`

Les photos ne sont pas dans le dépôt : elles ne sont pas récupérables depuis l'environnement de développement (Figma et artirenov.com y sont inaccessibles). Sans elles, des dégradés de repli s'affichent. Les noms ci-dessous sont déjà branchés dans `css/style.css` ; il suffit de déposer les fichiers (JPEG, ≤ 300 Ko après compression, ≥ 1920 px de large pour les `-hd`).

Source : page « Assets & composants » du fichier Figma, calques à exporter en JPEG.

| Fichier | Calque Figma | Utilisation |
|---|---|---|
| `joe-carpa-hd.jpg` | `hd-joecarpa-1` | Hero |
| `joe-carpa.jpg` | `hd-joecarpa-2` | Galerie 01, méga menu |
| `la-chapelle.jpg` | `g-k9-03` | Galerie 02 |
| `immeuble-centre-ville.jpg` | `real-jeroboam` | Galerie 03 |
| `maison-habitation.jpg` | `g-louboutin-03` | Galerie 04 |
| `maison-habitation-hd.jpg` | `hd-louboutin-bandeau` | Bandeau plein écran |
| `signature-bureaux.jpg` | `real-signature` | Galerie 05 |
| `appartement-triplex.jpg` | `g-triplex-01` | Galerie 06 |
| `appartement-triplex-hd.jpg` | `hd-triplex-bandeau` | Carte « Particuliers » |
| `signature-detente.jpg` | `hd-signature-bandeau` | Galerie 07, carte « Professionnels », méga menu |

Le logo (`logo-artirenov`) n'est pas encore branché : le header utilise le mot-symbole « ARTIRENOV ».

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
