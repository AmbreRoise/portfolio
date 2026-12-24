/** Informations générales : le premier fichier à modifier. */
export const site = {
  nom: 'Elora Fouilleul',
  statut: 'Développeuse en alternance',
  accroche: 'Je développe des applications en C#/.NET et en React.',
  description:
    'Portfolio d’Elora Fouilleul, étudiante en BUT Informatique à Illkirch et développeuse en alternance chez Siemens, à Haguenau.',
  mail: 'elora.fouilleul@etu.unistra.fr',
  github: 'https://github.com/AmbreRoise',
  /** Vide : le lien reste masqué en ligne. */
  linkedin: '',
  /** Chemin d'un fichier de public/, par exemple 'cv.pdf'. Vide : masqué en ligne. */
  cv: '',
};

/** Onglets du menu. `tour` : position du virage sur le circuit, de 0 à 1. */
export const pages = [
  { titre: 'Accueil', chemin: '', tour: 0 },
  { titre: 'Projets', chemin: 'projets/', tour: 0.15 },
  { titre: 'Compétences', chemin: 'competences/', tour: 0.24 },
  { titre: 'Parcours', chemin: 'parcours/', tour: 0.415 },
  { titre: 'Hors du code', chemin: 'hors-du-code/', tour: 0.585 },
  { titre: 'Contact', chemin: 'contact/', tour: 0.81 },
] as const;

/** Commits par semaine sur Audit Royal, automne 2025. */
export const rythme = [1, 11, 1, 1, 1, 8, 3, 11, 9, 2, 33];

/** Accueil : ce que chaque expérience apporte à l'objectif professionnel. */
export const objectif = {
  titre: 'Mon cap',
  texte:
    'Je suis en 3e année de BUT Informatique à l’IUT Robert Schuman. Je veux travailler dans le développement logiciel et le développement d’applications, en restant ouverte à tous les secteurs.',
  etapes: [
    {
      titre: 'En entreprise',
      texte: 'Chez Siemens, je pratique le métier que je vise : stage au printemps 2026, puis alternance.',
      lien: 'Voir mon parcours',
      chemin: 'parcours/',
    },
    {
      titre: 'En équipe',
      texte: 'Avec Audit Royal, j’ai construit une application à quatre, sur un même code.',
      lien: 'Voir Audit Royal',
      chemin: 'projets/audit-royal/',
    },
    {
      titre: 'En autonomie',
      texte: 'Avec PitWall, je mène seule une application web, de l’idée à la mise en ligne.',
      lien: 'Voir PitWall',
      chemin: 'projets/pitwall/',
    },
  ],
};
