/** Adresse d'une page interne, avec le préfixe du site (/portfolio/ en ligne). */
export const lien = (chemin = '') => import.meta.env.BASE_URL.replace(/\/?$/, '/') + chemin;
