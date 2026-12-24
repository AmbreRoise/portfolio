# Design : ce qui fait l'identité de B4

Référence : [Figma, page « Référence, B4 »](https://www.figma.com/design/GioCISsg1RD5jBxAPrQJVA/Portfolio?node-id=39-2). Les pages « Archives » gardent toutes les anciennes propositions : ne pas y toucher.

## Principes
- **Le circuit est le fil conducteur** : chaque onglet est un virage, le repère jaune roule de la page précédente à la page actuelle.
- **Un seul élément fort par écran.** Références F1 cohérentes, sans accumulation.
- **Le contenu occupe toute la largeur** : pas de retour à la ligne précoce ni de bloc qui s'arrête avant la marge.
- Menu vertical à gauche sur ordinateur, jamais en haut. Sur mobile, le circuit passe en haut et la ligne d'onglets reste collée.
- À ne pas réintroduire (rejeté) : jour actuel souligné dans « Ma semaine », week-end de Grand Prix, vibreurs, damiers, chrono de visite, radio, minimalisme sage.

## Couleurs et typographie
Variables dans `src/styles/global.css`.

| Couleur | Sens |
|---|---|
| Rouge `#C8102E` | actif, cliquable, Siemens |
| Jaune `#FFC629` | position : repère du circuit, « Maintenant » |
| Anthracite `#1F2326` | colonne, texte, IUT |
| Papier `#F5F5F3` | fond |

Titres en Barlow Condensed 900 et 700, texte en Barlow. Angles droits, ni ombres ni cartes arrondies.

## Frise du parcours
Le titre de la page est « Parcours » (« Stratégie de course » écarté par Elora).

Barre pleine noire : IUT. Pleine rouge : alternance. Contour rouge : stage. Pointillés : projet. La ligne jaune suit la vraie date.

## Animations
| Où | Quoi |
|---|---|
| Circuit | le repère roule, 0,4 à 1,4 s selon la distance |
| Entre les pages | la colonne reste, le contenu glisse (View Transitions du navigateur) |
| Frise | la ligne jaune avance en 1,5 s et découvre chaque relais |
| Compétences | les points se posent, la colonne choisie passe en rouge |
| Projets, passions | l'image se dévoile de gauche à droite |

CSS en priorité. Tout s'arrête avec `prefers-reduced-motion`, et le contenu reste lisible sans JavaScript.

## Images
Les photos d'ambiance (`src/assets/photos/`) sont générées par IA, et c'est indiqué sur la page Contact. Aucune marque ni personne réelle. Les captures de projets sont réelles.
