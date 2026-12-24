// Lighthouse sur mobile (réglage par défaut). Lancer « npm run build » avant.
const pages = [
  '',
  'projets/',
  'projets/audit-royal/',
  'projets/pitwall/',
  'competences/',
  'parcours/',
  'hors-du-code/',
  'contact/',
];

// Objectif du portfolio : au moins 90 partout.
const minimum = ['error', { minScore: 0.9, aggregationMethod: 'median' }];

module.exports = {
  ci: {
    collect: {
      startServerCommand: 'npm run preview',
      startServerReadyPattern: 'localhost',
      url: pages.map((page) => `http://localhost:4321/portfolio/${page}`),
      // Les performances varient d'une mesure à l'autre : on garde la médiane de trois.
      numberOfRuns: 3,
    },
    assert: {
      assertions: {
        'categories:performance': minimum,
        'categories:accessibility': minimum,
        'categories:best-practices': minimum,
        'categories:seo': minimum,
      },
    },
    upload: { target: 'filesystem', outputDir: 'rapports-lighthouse/mobile' },
  },
};
