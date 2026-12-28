import { afterEach, describe, expect, it, vi } from 'vitest';
import { externe, lien } from '../src/lib/liens';

describe('lien', () => {
  afterEach(() => vi.unstubAllEnvs());

  it.each(['/portfolio', '/portfolio/'])('ajoute le préfixe %s avec une seule barre', (base) => {
    vi.stubEnv('BASE_URL', base);
    expect(lien()).toBe('/portfolio/');
    expect(lien('projets/')).toBe('/portfolio/projets/');
  });
});

describe('externe', () => {
  it('ouvre un nouvel onglet sans donner accès à la page d’origine', () => {
    expect(externe.target).toBe('_blank');
    expect(externe.rel).toContain('noopener');
  });
});
