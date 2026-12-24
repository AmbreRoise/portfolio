/** Géométrie du circuit : un seul tracé, la ligne de départ à 0, un tour complet à 1. */
export const TRACE =
  'M150 250H300C340 250 350 215 320 200L270 176C245 163 252 130 282 130H420C470 130 490 95 465 62C445 36 400 38 380 60L352 88C336 104 312 104 296 90L250 50C215 20 165 22 140 55L42 188C22 216 30 250 60 250H150';

type Point = [number, number];

function echantillons(trace: string, n = 60): Point[] {
  const jetons = trace.match(/[MHVLC]|-?[\d.]+/g) ?? [];
  const points: Point[] = [];
  let i = 0, x = 0, y = 0, commande = '';
  const nombre = () => Number(jetons[i++]);
  while (i < jetons.length) {
    if (/[MHVLC]/.test(jetons[i])) commande = jetons[i++];
    const [x0, y0] = [x, y];
    if (commande === 'M') {
      [x, y] = [nombre(), nombre()];
      points.push([x, y]);
    } else if (commande === 'C') {
      const [x1, y1, x2, y2, x3, y3] = Array.from({ length: 6 }, nombre);
      for (let k = 1; k <= n; k++) {
        const u = k / n, v = 1 - u;
        points.push([
          v ** 3 * x0 + 3 * v * v * u * x1 + 3 * v * u * u * x2 + u ** 3 * x3,
          v ** 3 * y0 + 3 * v * v * u * y1 + 3 * v * u * u * y2 + u ** 3 * y3,
        ]);
      }
      [x, y] = [x3, y3];
    } else {
      if (commande === 'H') x = nombre();
      else if (commande === 'V') y = nombre();
      else [x, y] = [nombre(), nombre()];
      for (let k = 1; k <= n; k++) points.push([x0 + ((x - x0) * k) / n, y0 + ((y - y0) * k) / n]);
    }
  }
  return points;
}

const points = echantillons(TRACE);
const cumul = points.reduce<number[]>((s, p, i) => {
  s.push(i ? s[i - 1] + Math.hypot(p[0] - points[i - 1][0], p[1] - points[i - 1][1]) : 0);
  return s;
}, []);

/** Coordonnées du point situé à la fraction `tour` du circuit. */
export function position(tour: number): Point {
  const cible = tour * cumul[cumul.length - 1];
  const i = Math.max(0, cumul.findIndex((l) => l >= cible));
  return [Math.round(points[i][0]), Math.round(points[i][1])];
}
