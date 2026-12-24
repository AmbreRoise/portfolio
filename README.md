# Portfolio d'Elora Fouilleul

Site personnel réalisé avec [Astro](https://astro.build). Il faut Node 22.12 ou plus récent.

```bash
npm install      # une seule fois
npm run dev      # http://localhost:4321/portfolio/, avec les notes « À compléter »
npm run check    # vérifie les types et le contenu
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
docs/             suivi du projet et choix de design
```

## Publier

`.github/workflows/deploy.yml` publie le site à chaque envoi sur `main`. À activer une fois : dépôt GitHub, *Settings*, *Pages*, *Source : GitHub Actions*. Adresse prévue : https://ambreroise.github.io/portfolio/
