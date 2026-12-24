# Suivi du projet

À lire en début de session, à mettre à jour à la fin. Dernière mise à jour : 24/12/2026.

## Validé par Elora
- Maquette **B4** comme base du site (B1 + frise de B2 + colonne de 280 px).
- Dates : stage de mi-avril à fin juin 2026, alternance depuis août 2026, maîtrise à l'UQAC visée pour janvier 2028.
- Citer Siemens, Siemens Haguenau, C#/.NET, ASP.NET et Blazor.
- Objectif professionnel : développement logiciel et d'applications, tous secteurs.

## Fait
- Site complet : accueil, projets (liste et fiches), compétences, parcours, hors du code, contact, page 404.
- Pipeline GitHub Actions (`pipeline.yml`) : audit, types, tests, build, liens et Lighthouse (90 minimum) sur toutes les branches ; mise en ligne depuis `main` seulement. Travail sur `develop`. Pas encore exécutée sur GitHub. Dependabot configuré, actif une fois sur `main`.
- Lighthouse en local, build du 24/12/2026 : performances 95 à 100, accessibilité, bonnes pratiques et SEO à 100, en mobile et sur ordinateur. À refaire avec PageSpeed une fois en ligne.

## Provisoire, à relire par Elora
| Quoi | Où |
|---|---|
| « Ce que cela m'apporte » d'Audit Royal et de PitWall (rédigé par Claude à partir des faits) | `src/content/projets/`, retirer `aRelire` une fois validé |
| « Mon cap » sur l'accueil | `src/data/site.ts` |
| Rôle dans Audit Royal et 81 commits, déduits de l'historique Git | `audit-royal.md`, `site.ts` |
| Début du BUT (sept. 2024) et fins de BUT et d'alternance (juillet 2027), déduits | `src/data/parcours.ts` |
| Niveaux « au cœur du projet » et « aussi utilisé » | `src/data/competences.ts` |

## À faire ensemble
- [ ] Níðhöggr : description, technologies, rôle, dépôt, image. Ne rien inventer ; `provisoire: true` tant que la fiche n'est pas prête.
- [ ] Stage et alternance : missions racontables, apprentissages, un exemple concret.
- [ ] Théâtre : sa pratique et ce qu'elle lui apporte (le titre s'affiche seul en attendant).
- [ ] Traits de personnalité, avec un exemple chacun ; emplois, associations.
- [ ] LinkedIn et CV en PDF (`src/data/site.ts` ; liens masqués tant qu'ils sont vides).
- [ ] Publication : voir le README. Demander à Elora avant.

## Points d'attention
- Le dépôt GitHub semble privé. GitHub Pages gratuit exige un dépôt public. L'historique Git contient une ancienne version de `CLAUDE.md` avec le nom de l'application interne de Siemens : à traiter **avant** de rendre le dépôt public.
- `package.json` impose à svgo des versions corrigées de css-select et css-what (`overrides`), car svgo 4.1.0 demande des versions vulnérables. Même chose pour glob dans linkinator. À retirer quand svgo et linkinator seront à jour. Ne pas lancer `npm audit fix --force`, qui peut faire régresser Astro.
