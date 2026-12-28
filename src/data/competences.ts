/** Grille des compétences. Niveau 2 : au cœur du projet. Niveau 1 : aussi utilisé. */
export interface Colonne {
  titre: string;
  resume: string;
  /** Page liée, relative à la racine du site */
  chemin?: string;
  depot?: string;
  technos: Record<string, 1 | 2>;
}

export const technos = [
  'C#', 'ASP.NET', 'Blazor', 'WPF', 'Unity', 'JSON', 'React',
  'TypeScript', 'API', 'SQL Server', 'SQLite', 'Java', 'C', 'Assembleur MIPS',
];

const gh = 'https://github.com/AmbreRoise/';

export const colonnes: Colonne[] = [
  { titre: 'Alternance', resume: 'La maintenance d’applications .NET, chez Siemens.', chemin: 'parcours/', technos: { 'C#': 2, 'ASP.NET': 2, WPF: 2, API: 2, 'SQL Server': 2 } },
  { titre: 'Stage Siemens', resume: 'Une application en C#/.NET, en entreprise.', chemin: 'parcours/', technos: { 'C#': 2, 'ASP.NET': 2, Blazor: 2 } },
  { titre: 'Audit Royal', resume: 'Un jeu sérieux sous Unity, à quatre.', chemin: 'projets/audit-royal/', technos: { 'C#': 2, Unity: 2, JSON: 1 } },
  { titre: 'PitWall', resume: 'Un tableau de bord de Formule 1, en solo.', chemin: 'projets/pitwall/', technos: { React: 2, TypeScript: 2, API: 2 } },
  { titre: 'PimPomBro', resume: 'La gestion d’une caserne de pompiers.', depot: gh + 'PimPomBro', technos: { 'C#': 2, SQLite: 2 } },
  { titre: 'Bataille navale', resume: 'Le jeu classique, enrichi, avec Java Swing.', depot: gh + 'Bataille_navale', technos: { Java: 2 } },
  { titre: 'Simulation réseau', resume: 'Des machines qui communiquent en Ethernet, avec le protocole STP.', depot: gh + 'Simulation_reseau', technos: { C: 2 } },
  { titre: 'Sudoku', resume: 'Toutes les solutions d’une grille, en assembleur.', depot: gh + 'Sudoku', technos: { 'Assembleur MIPS': 2 } },
  { titre: 'Client de livres', resume: 'Une application Android reliée à une API.', depot: gh + 'AndroidBooksClient', technos: { Java: 2, API: 1 } },
];

/** Projets cités sous la liste de la page Projets */
export const autres = colonnes.filter((c) => c.depot);
