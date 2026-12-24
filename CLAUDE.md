# Portfolio d'Elora Fouilleul : contexte et enjeux

> **État au 24/12/2026 :** maquette B4 validée, première version du site intégrée, pas encore publiée.
> Suivi : [docs/SUIVI.md](docs/SUIVI.md). Design : [docs/DESIGN.md](docs/DESIGN.md). Commandes et modification du contenu : [README.md](README.md).
> Lire SUIVI.md au début de chaque session et le mettre à jour à la fin.

## Mission
M'aider à construire et faire évoluer mon **site web personnel (portfolio)**, demandé par l'IUT pour ma 3e année de BUT Informatique.

Ce n'est **pas** un simple catalogue de projets. Le site doit me présenter (aspirations, objectifs professionnels, personnalité) et montrer comment mes expériences, à l'IUT et en dehors, **construisent mon identité professionnelle**.

**Différence avec la 2e année :** il faut maintenant relier explicitement chaque projet à mon souhait de devenir professionnelle. Une description technique seule ne suffit pas.

## Contraintes obligatoires
- Hébergement sur **GitHub**. Technologies libres.
- Partir de préférence du portfolio de l'année dernière (il n'en existe pas : confirmé par Elora).
- Site **évolutif** : mis à jour toute l'année (nouveaux projets, perspectives de carrière, poursuite d'études, réflexions). Le contenu doit donc être facile à modifier.

## Critères d'évaluation

### 1. Ergonomie
- Affordance (ce qui est cliquable se voit comme tel)
- Orthographe irréprochable
- Lisibilité des éléments
- Cohérence de l'ensemble

### 2. Qualité technique
- Site **responsive**
- Évalué avec [PageSpeed Insights](https://pagespeed.web.dev/) sur : **performances, accessibilité, référencement (SEO)**
- Objectif que je me fixe : au moins 90 sur chacun, en mobile et en desktop (ce seuil ne vient pas des consignes)

### 3. Projets (au moins 3)
Obligatoires : **Níðhöggr** et **mon projet T3**.

Chaque projet doit avoir :
- [ ] une description claire et succincte
- [ ] une illustration
- [ ] les techniques, connaissances et compétences employées
- [ ] un lien vers le dépôt de code
- [ ] une URL de production, si possible
- [ ] ce que le projet m'a apporté par rapport à mon projet professionnel

### 4. Présentation et identité professionnelle
- Me présenter
- Montrer comment les projets choisis **et** mes expériences hors IUT participent à mon identité professionnelle

## Qui je suis
- Elora Fouilleul, 3e année de BUT Informatique, IUT Robert Schuman (Illkirch)
- Alternance chez Siemens Haguenau depuis août 2026 (lundi à mercredi en entreprise, jeudi et vendredi à l'IUT), après un stage chez Siemens de mi-avril à fin juin 2026, sur une application interne en C#/.NET, ASP.NET et Blazor (ne pas publier le nom de l'application)
- Projet : intégrer la maîtrise en informatique de l'UQAC (Canada) en janvier 2028
- Objectif professionnel : l'informatique, plus précisément le développement logiciel et le développement d'applications, sans se fermer à un secteur ou à un type d'application
- Hors IUT : poésie (en lit et en écrit), Formule 1, théâtre

## Projets
| Projet | Statut | À compléter |
|---|---|---|
| Níðhöggr | obligatoire, **reporté : à traiter ensemble** | description, technos, mon rôle, dépôt |
| Audit Royal (le T3) | obligatoire, intégré au site | relecture du texte et du rôle |
| PitWall (tableau de bord F1, React/TypeScript, projet personnel solo) | 3e projet, intégré au site | relecture du texte |

## À compléter par moi
Liste tenue à jour dans [docs/SUIVI.md](docs/SUIVI.md).

## Technique en bref
- Astro (site statique), TypeScript, CSS sans framework, aucune bibliothèque côté navigateur.
- Contenu séparé du code : `src/content/projets/*.md` et `src/data/*.ts`. Ne pas écrire de contenu en dur dans les composants quand il peut évoluer.
- Noms de fichiers, variables et commentaires en français.
- Liens internes toujours via `lien()` ([src/lib/liens.ts](src/lib/liens.ts)) : le site vit sous `/portfolio/`.
- Information manquante : `<ACompleter>`, visible avec `npm run dev`, absente du site en ligne.
- Avant de conclure un changement : `npm run check`, `npm test`, `npm run build`, `npm run liens`, contrôle à 320, 390, 820 et 1440 px, puis `npm run lighthouse`.

## Branches et pipeline
- Travail sur `develop`. Fusionner dans `main` met le site en ligne : jamais sans demande d'Elora.
- [pipeline.yml](.github/workflows/pipeline.yml), à chaque envoi sur toutes les branches : audit, types, tests, build, liens, Lighthouse (90 minimum partout). Mise en ligne depuis `main` seulement, si tout réussit.
- [dependabot.yml](.github/dependabot.yml) : mises à jour chaque lundi, en pull requests vers `develop`. Actif une fois sur `main`.

À faire par Claude, sans qu'Elora ait à le demander :
- **Nouvelle page ou nouvelle fiche de projet publiée** (`provisoire` retiré, Níðhöggr compris) : ajouter son adresse dans [lighthouserc.mobile.cjs](lighthouserc.mobile.cjs). La configuration « ordinateur » reprend la même liste.
- **Page supprimée ou renommée** : corriger cette même liste.
- **Nouvelle logique dans `src/lib/` ou nouvelles données dans `src/data/`** : ajouter ou adapter les tests dans `tests/`.
- **Commits ou semaines d'Audit Royal modifiés** : changer à la fois `audit-royal.md` et `rythme` dans `src/data/site.ts`, un test les compare.
- **Lien externe ajouté** : la page doit être publique. Un dépôt privé répond 404 et bloque la pipeline.
- **Audit en échec** : `npm audit fix`, jamais `--force`. Si le correctif existe mais n'est pas demandé par le paquet parent, utiliser `overrides` dans `package.json`, et retirer ceux devenus inutiles.
- **Pipeline modifiée** : mettre à jour cette section, le README et SUIVI.md.

## Consignes de travail pour Claude
- Me répondre en français, de façon concise et directe.
- **Ne rien inventer** : expérience, compétence, résultat, motivation ou trait de personnalité. Si une information manque, me la demander.
- Pour chaque texte de présentation, faire le lien : expérience → ce que j'ai appris → en quoi cela sert mon projet professionnel.
- Siemens (accord d'Elora, 24/12/2026) : on peut citer Siemens et Siemens Haguenau, les technologies du stage et les compétences développées. Toujours interdit : code, captures, nom de l'application et informations internes.
- Avancer sans demander de validation pour chaque détail de conception ; Elora fait ses retours ensuite, au cas par cas.
- Ne jamais supprimer ni modifier les maquettes archivées dans Figma. Commits et publication : seulement à sa demande.
- Design : fidèle à B4 (univers F1, circuit, animations), bien dosé, des éléments visuels plutôt que des blocs de texte.
- Après chaque changement important, vérifier le responsive, l'accessibilité, le SEO, les performances et l'orthographe.
