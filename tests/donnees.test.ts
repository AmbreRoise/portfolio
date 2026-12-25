import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { colonnes, technos } from '../src/data/competences';
import { axe, relais } from '../src/data/parcours';
import { objectif, pages, rythme } from '../src/data/site';

const dossierProjets = 'src/content/projets/';
const fiche = (id: string) => readFileSync(`${dossierProjets}${id}.md`, 'utf8');

/** Vrai si l'adresse interne correspond à un onglet ou à une fiche de projet publiée. */
function pageExiste(chemin: string) {
  const id = chemin.match(/^projets\/([^/]+)\/$/)?.[1];
  if (id) return existsSync(`${dossierProjets}${id}.md`) && !/^provisoire: true/m.test(fiche(id));
  return pages.some((p) => p.chemin === chemin);
}

describe('compétences', () => {
  it('n’utilise que des technologies présentes dans la grille', () => {
    const inconnues = colonnes.flatMap((c) => Object.keys(c.technos)).filter((t) => !technos.includes(t));
    expect(inconnues).toEqual([]);
  });

  it('relie chaque technologie de la grille à au moins un projet', () => {
    expect(technos.filter((t) => !colonnes.some((c) => t in c.technos))).toEqual([]);
  });
});

describe('liens internes des données', () => {
  const chemins = [...colonnes.flatMap((c) => c.chemin ?? []), ...objectif.etapes.map((e) => e.chemin)];

  it.each([...new Set(chemins)])('%s mène à une page publiée', (chemin) => {
    expect(pageExiste(chemin)).toBe(true);
  });
});

describe('parcours', () => {
  it.each(relais)('$titre : dates valides, dans l’ordre et dans la frise', ({ debut, fin }) => {
    for (const date of [debut, fin, axe.debut, axe.fin]) {
      // Une date impossible (31 février) serait décalée ou refusée par Date.
      expect(new Date(`${date}T00:00:00Z`).toJSON()?.slice(0, 10)).toBe(date);
    }
    expect(debut < fin).toBe(true);
    expect(debut >= axe.debut && fin <= axe.fin).toBe(true);
  });
});

describe('Audit Royal', () => {
  it('affiche les mêmes chiffres dans la fiche et dans le graphique', () => {
    const commits = rythme.reduce((total, n) => total + n, 0);
    expect(fiche('audit-royal')).toContain(`{ valeur: "${commits}", legende: commits }`);
    expect(fiche('audit-royal')).toContain(`{ valeur: "${rythme.length}", legende: semaines }`);
  });
});
