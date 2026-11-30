# Contenu à valider avec Artirenov avant la mise en ligne

Les textes ont été écrits à partir des seules informations connues (site actuel, annuaires, avis Google, arborescence).
Les éléments ci-dessous n'ont pas pu être confirmés. Les passages surlignés en jaune sur le site (`.todo`) sont à compléter.

## Faits à confirmer
- Domaine définitif (`src/site.mjs` → `SITE.url`, utilisé pour canonical, sitemap, robots).
- E-mail `contact@artirenov.com` (relevé dans un annuaire) et horaires « Du lundi au vendredi ».
- « +50 artisans et collaborateurs » (les annuaires indiquent entre 55 et 63).
- Communes de la zone d'intervention : Angers, Trélazé, Avrillé, Les Ponts-de-Cé (liste suggérée).
- Note « 5/5 » Google : non affichée, non confirmée par l'avis collé.
- Durée de conservation des données du formulaire : 3 ans après le dernier échange.

## Pages juridiques (champs `[À compléter]`)
- Mentions légales : forme juridique, capital, SIRET/RCS, TVA, directeur de la publication, hébergeur.
- Politique de confidentialité : sous-traitants et lieu d'hébergement, outil de mesure d'audience éventuel.
- Déclaration d'accessibilité : résultats de l'audit RGAA (aujourd'hui « non conforme, audit à venir »), date.

## Contenus rédigés de façon générique (à relire)
- Pages `particuliers/*` et `professionnels/*` : descriptions de prestations, sans chiffres ni certifications.
  Vérifier notamment « Normes incendie & PMR », « Restructuration de bâtiments » et les réponses de FAQ.
- Pages `entreprise/*` : manière de travailler, recrutement (aucune offre publiée, candidature spontanée par e-mail).

## Pages entreprise et équipe (relevées sur le site actuel)
- Noms et fonctions des ~60 personnes (`src/data/equipe.mjs`) : liste à mettre à jour, accord de chacun pour la publication.
- Portraits : non récupérés (initiales affichées à la place) ; à fournir, avec accord des personnes (droit à l’image).
- Thibault Pinon (associé depuis 2019) figure dans le texte du site actuel mais pas dans ses listes : rôle exact à confirmer.
- 16 expertises regroupées en 4 familles : regroupement proposé, à valider.

## À enrichir
- Fiches projet (`src/data/projects.mjs`) : ajouter `intro`, `surface`, `duree`, `travaux: [...]`, et pour l'avant/après
  `avant: 'fichier.jpg'`, `apres: 'fichier.jpg'`. Les blocs s'affichent automatiquement dès que le champ existe.
- Photos : voir le README (dossier `assets/img/`).
- Actualités : page optionnelle de l'arborescence, non développée.
