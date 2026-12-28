/** Adresse d'une page interne, avec le préfixe du site (/portfolio/ en ligne). */
export const lien = (chemin = '') => import.meta.env.BASE_URL.replace(/\/?$/, '/') + chemin;

/** Attributs d'un lien qui quitte le site : il s'ouvre dans un nouvel onglet. */
export const externe = { target: '_blank', rel: 'noopener noreferrer' } as const;
