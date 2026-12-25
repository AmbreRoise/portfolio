// Vérifie tous les liens du site construit (lancer « npm run build » avant).
// Bloquant : lien interne cassé, ou page externe qui n'existe pas (404, 410).
// Simple avertissement : site externe en panne ou qui refuse les robots.
import { preview } from 'astro';
import { LinkChecker } from 'linkinator';

const serveur = await preview({ logLevel: 'error' });
const origine = `http://localhost:${serveur.port}`;
const enLigne = 'https://ambreroise.github.io/portfolio/';

const verificateur = new LinkChecker();
const { links } = await verificateur.check({
  path: `${origine}/portfolio/`,
  recurse: true,
  checkFragments: true,
  // projets/#pitwall n'est pas une ancre : choix.ts s'en sert pour ouvrir le bon projet.
  fragmentsToSkip: async (_ancre, url) => url.includes('/portfolio/projets/#'),
  retryErrors: true,
  retryErrorsCount: 2,
  timeout: 15_000,
  // Adresse publique du site lui-même : elle n'existe qu'après la première mise en ligne.
  linksToSkip: [`^${enLigne}`],
});
await serveur.stop();

const casses = links.filter((l) => l.state === 'BROKEN');
const bloquant = (l) => l.url.startsWith(origine) || [404, 410].includes(l.status);
for (const l of casses) {
  console.log(`${bloquant(l) ? 'CASSÉ' : 'À vérifier'} [${l.status}] ${l.url} (depuis ${l.parent})`);
}

const verifies = links.filter((l) => l.state !== 'SKIPPED').length;
const erreurs = casses.filter(bloquant).length;
console.log(`${verifies} liens vérifiés, ${erreurs} cassés.`);
process.exit(erreurs || !verifies ? 1 : 0);
