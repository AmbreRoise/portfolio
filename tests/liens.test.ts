import { afterEach, describe, expect, it, vi } from 'vitest';
import { lien } from '../src/lib/liens';

describe('lien', () => {
  afterEach(() => vi.unstubAllEnvs());

  it.each(['/portfolio', '/portfolio/'])('ajoute le préfixe %s avec une seule barre', (base) => {
    vi.stubEnv('BASE_URL', base);
    expect(lien()).toBe('/portfolio/');
    expect(lien('projets/')).toBe('/portfolio/projets/');
  });
});
