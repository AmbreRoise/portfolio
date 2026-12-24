import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projets = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projets' }),
  schema: ({ image }) =>
    z.object({
      titre: z.string(),
      ordre: z.number(),
      resume: z.string(),
      /** Ligne courte sous le titre, dans la liste */
      contexte: z.string(),
      image: image().optional(),
      imageAlt: z.string().optional(),
      /** Zone à garder visible quand l'image est recadrée */
      cadrage: z.string().default('50% 50%'),
      reperes: z.array(z.object({ valeur: z.string(), legende: z.string() })).default([]),
      realise: z.array(z.string()).default([]),
      mobilise: z.array(z.string()).default([]),
      depot: z.url().optional(),
      site: z.url().optional(),
      /** true : visible dans la liste, mais sans fiche publiée */
      provisoire: z.boolean().default(false),
      /** true : pastille « à relire » en développement, invisible en ligne */
      aRelire: z.boolean().default(false),
    }),
});

export const collections = { projets };
