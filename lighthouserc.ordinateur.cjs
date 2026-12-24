// Mêmes pages et mêmes seuils que sur mobile, avec le réglage « ordinateur ».
// Port différent, pour ne pas mesurer par erreur le serveur de l’autre série.
const { ci } = require('./lighthouserc.mobile.cjs');

module.exports = {
  ci: {
    ...ci,
    collect: {
      ...ci.collect,
      startServerCommand: 'npm run preview -- --port 4322',
      url: ci.collect.url.map((url) => url.replace(':4321', ':4322')),
      settings: { preset: 'desktop' },
    },
    upload: { ...ci.upload, outputDir: 'rapports-lighthouse/ordinateur' },
  },
};
