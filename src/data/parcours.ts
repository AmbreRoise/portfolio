/** Frise « Stratégie de course ». Dates au format AAAA-MM-JJ. */
export interface Relais {
  titre: string;
  debut: string;
  fin: string;
  /** Dates telles qu'elles sont affichées et lues */
  dates: string;
  /** iut : noir. siemens : rouge plein. stage : contour rouge. projet : pointillés. */
  style: 'iut' | 'siemens' | 'stage' | 'projet';
  /** Texte sous la frise ; absent : pas de colonne */
  detail?: { titre: string; texte: string; aCompleter?: string };
}

export const axe = { debut: '2024-09-01', fin: '2029-09-01' };

export const relais: Relais[] = [
  {
    titre: 'BUT Informatique',
    debut: '2024-09-01', // provisoire : déduit de l'année en cours, à confirmer
    fin: '2027-07-01',
    dates: 'De 2024 à 2027',
    style: 'iut',
  },
  {
    titre: 'Stage Siemens',
    debut: '2026-04-15',
    fin: '2026-06-30',
    dates: 'De mi-avril à fin juin 2026',
    style: 'stage',
    detail: {
      titre: 'Stage',
      texte:
        'Chez Siemens, le développement d’une application en C#/.NET, avec ASP.NET et Blazor. Mes acquis de l’IUT, appliqués au métier que je vise.',
      aCompleter: 'ce que tu y as appris, avec un exemple',
    },
  },
  {
    titre: 'Alternance',
    debut: '2026-08-01',
    fin: '2027-07-01', // provisoire : fin supposée avec celle du BUT
    dates: 'Depuis août 2026',
    style: 'siemens',
    detail: {
      titre: 'Alternance',
      texte:
        'Chez Siemens, à Haguenau, du lundi au mercredi. Le jeudi et le vendredi, je suis à l’IUT : chaque semaine relie les cours au terrain.',
      aCompleter: 'tes missions et ce que tu y apprends',
    },
  },
  {
    titre: 'Maîtrise, UQAC',
    debut: '2028-01-01',
    fin: '2029-09-01', // bord de la frise, pas la fin de la maîtrise
    dates: 'Projet, à partir de janvier 2028',
    style: 'projet',
    detail: {
      titre: 'Et après',
      texte:
        'Mon projet : intégrer la maîtrise en informatique de l’UQAC, à Chicoutimi, puis travailler dans le développement logiciel.',
    },
  },
];
