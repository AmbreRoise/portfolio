/** Frise du parcours. Dates au format AAAA-MM-JJ. */
export interface Relais {
  titre: string;
  debut: string;
  fin: string;
  /** Dates telles qu'elles sont affichées et lues */
  dates: string;
  /** jalon : losange noir. iut : noir. siemens : rouge plein. stage : contour rouge. projet : pointillés. */
  style: 'jalon' | 'iut' | 'siemens' | 'stage' | 'projet';
  /** Rangée sous la frise ; absent : pas de rangée */
  detail?: {
    titre: string;
    texte: string;
    technos?: string[];
    /** Affiche la semaine type, entre l'entreprise et l'IUT */
    semaine?: boolean;
    aCompleter?: string;
  };
}

export const axe = { debut: '2024-05-01', fin: '2029-09-01' };

export const relais: Relais[] = [
  {
    titre: 'Baccalauréat général',
    debut: '2024-07-01', // seule l'année est affichée
    fin: '2024-07-31',
    dates: '2024',
    style: 'jalon',
  },
  {
    titre: 'BUT Informatique',
    debut: '2024-09-01', 
    fin: '2027-08-31',
    dates: 'De septembre 2024 à août 2027',
    style: 'iut',
    detail: {
      titre: 'BUT Informatique',
      texte: 'À l’IUT Robert Schuman, à Illkirch, je suis le parcours «\u00a0Réalisation d’applications\u00a0: conception, développement, validation\u00a0».',
    },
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
        'Chez Siemens Haguenau, j’ai travaillé sur la conception et le développement d’un outil qui analyse les résultats de tests d’instruments de mesure de gaz.',
      technos: ['C#', 'ASP.NET', 'Blazor'],
    },
  },
  {
    titre: 'Alternance',
    debut: '2026-08-01',
    fin: '2027-08-31',
    dates: 'Depuis août 2026',
    style: 'siemens',
    detail: {
      titre: 'Alternance',
      texte:
        'Chez Siemens Haguenau, je m’occupe de la maintenance corrective et évolutive d’applications utilisées en production.',
      technos: ['C#', '.NET', 'ASP.NET', 'WPF', 'API', 'Bases de données', 'SQL Server'],
      semaine: true,
    },
  },
  {
    titre: 'Poursuite d’études',
    debut: '2027-09-01',
    fin: '2029-09-01', // bord de la frise, pas la fin des études
    dates: 'Projet, à partir de septembre 2027',
    style: 'projet',
    detail: {
      titre: 'Et après',
      texte:
        'Une poursuite d’études en développement informatique, puis travailler dans le développement logiciel.',
    },
  },
];
