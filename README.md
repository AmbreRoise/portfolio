# Portfolio d'Elora Fouilleul

Site personnel réalisé avec [Astro](https://astro.build). Il faut Node 22.12 ou plus récent.

```bash
npm install      # une seule fois
npm run dev      # http://localhost:4321/portfolio/, avec les notes « À compléter »
npm run check    # vérifie les types et le contenu
npm test         # lance les tests unitaires
npm run audit    # cherche les failles connues dans les dépendances
npm run build    # construit le site dans dist/
npm run liens    # vérifie les liens du site construit
npm run lighthouse  # mesure le site construit (plusieurs minutes, Chrome nécessaire)
npm run preview  # affiche le site construit
```

## Modifier le contenu

| Je veux changer | Fichier |
|---|---|
| Accroche, objectif, liens, CV | `src/data/site.ts` |
| Un projet | `src/content/projets/*.md` |
| La frise et ses dates | `src/data/parcours.ts` |
| La grille de compétences | `src/data/competences.ts` |
| Poésie, Formule 1, théâtre | `src/data/passions.ts` |

**Ajouter un projet :** copier `pitwall.md`, changer les champs et déposer l'image dans `src/assets/projets/`. La liste et la fiche se créent seules. Avec `provisoire: true`, le projet apparaît sans fiche.

## Structure

```
src/pages/        une page par onglet
src/components/   circuit, colonne, frise, semaine
src/content/      projets, en Markdown
src/data/         le reste du contenu
src/lib/          tracé du circuit, liens internes
src/styles/       couleurs, typographie, transitions
tests/            tests unitaires (Vitest)
```

## Publier

Une branche par ticket, créée depuis `main`, puis une pull request vers `main`. La fusionner met le site en ligne.

À chaque envoi, sur toutes les branches, `.github/workflows/pipeline.yml` lance ces contrôles :

- audit des dépendances ;
- types et contenu ;
- tests unitaires ;
- build ;
- liens cassés, internes et externes ;
- Lighthouse, sur mobile et sur ordinateur : au moins 90 dans chaque catégorie. Les rapports se téléchargent depuis la page de l'exécution, dans GitHub.

Sur `main`, le site est publié seulement si tous réussissent. Une nouvelle page s'ajoute à la liste de `lighthouserc.mobile.cjs`.

```bash
git fetch origin
git switch -c 14-nom-du-ticket origin/main   # numéro et nom du ticket
# modifications et commits
git push -u origin HEAD                      # contrôles, puis pull request vers main
```

L'audit bloque à partir du niveau « high ». Il peut donc échouer sans changement de code, quand une nouvelle faille est annoncée : lancer `npm audit` pour la voir, puis `npm audit fix` (sans `--force`).

Chaque lundi, Dependabot propose les mises à jour des dépendances sous forme de pull requests vers `main` (`.github/dependabot.yml`), chacune sur sa propre branche. Si la pipeline est verte, on peut fusionner : cela met le site en ligne. La configuration prise en compte est celle présente sur `main`.

À activer une fois : dépôt GitHub, *Settings*, *Pages*, *Source : GitHub Actions*. Adresse prévue : https://ambreroise.github.io/portfolio/
