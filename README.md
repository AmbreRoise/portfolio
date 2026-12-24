# Portfolio d'Elora Fouilleul

Site personnel réalisé avec [Astro](https://astro.build). Il faut Node 22.12 ou plus récent.

```bash
npm install      # une seule fois
npm run dev      # http://localhost:4321/portfolio/, avec les notes « À compléter »
npm run check    # vérifie les types et le contenu
npm test         # lance les tests unitaires
npm run audit    # cherche les failles connues dans les dépendances
npm run build    # construit le site dans dist/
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
src/components/   circuit, colonne, frise, semaine, rythme
src/content/      projets, en Markdown
src/data/         le reste du contenu
src/lib/          tracé du circuit, liens internes
src/styles/       couleurs, typographie, transitions
tests/            tests unitaires (Vitest)
docs/             suivi du projet et choix de design
```

## Publier

Le travail se fait sur `develop`. Fusionner `develop` dans `main` met le site en ligne.

À chaque envoi, sur toutes les branches, `.github/workflows/pipeline.yml` lance quatre contrôles : audit des dépendances, types et contenu, tests unitaires, build. Sur `main`, le site est publié seulement si les quatre réussissent.

```bash
git switch main
git merge develop
git push             # contrôles, puis mise en ligne
git switch develop
```

L'audit bloque à partir du niveau « high ». Il peut donc échouer sans changement de code, quand une nouvelle faille est annoncée : lancer `npm audit` pour la voir, puis `npm audit fix` (sans `--force`).

À activer une fois : dépôt GitHub, *Settings*, *Pages*, *Source : GitHub Actions*. Adresse prévue : https://ambreroise.github.io/portfolio/
