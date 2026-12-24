/** AVIF est très léger mais lent à produire : réservé au site construit. */
export const formats: ('avif' | 'webp')[] = import.meta.env.DEV ? ['webp'] : ['avif', 'webp'];
