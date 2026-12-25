import { describe, expect, it } from 'vitest';
import { position } from '../src/lib/circuit';
import { pages } from '../src/data/site';

describe('position sur le circuit', () => {
  it('part de la ligne de départ', () => {
    expect(position(0)).toEqual([150, 250]);
  });

  it('revient à la ligne de départ après un tour complet', () => {
    expect(position(1)).toEqual([150, 250]);
  });

  it('avance le long de la première ligne droite', () => {
    const [x, y] = position(0.05);
    expect(x).toBeGreaterThan(150);
    expect(x).toBeLessThan(300);
    expect(y).toBe(250);
  });

  it('place chaque page à un endroit différent', () => {
    const points = pages.map((p) => position(p.tour).join());
    expect(new Set(points).size).toBe(pages.length);
  });
});
