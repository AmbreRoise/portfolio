import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Site publié sur GitHub Pages : https://ambreroise.github.io/portfolio/
export default defineConfig({
  site: 'https://ambreroise.github.io',
  base: '/portfolio',
  trailingSlash: 'always',
  integrations: [sitemap()],
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'always' },
});
