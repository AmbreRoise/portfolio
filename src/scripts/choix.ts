/**
 * Listes à choix (projets, passions) : un bouton [aria-controls] affiche son panneau,
 * les autres se ferment. L'adresse #id ouvre directement le bon panneau.
 */
for (const groupe of document.querySelectorAll<HTMLElement>('[data-choix]')) {
  const boutons = [...groupe.querySelectorAll<HTMLButtonElement>('button[aria-controls]')];
  const choisir = (cible: HTMLButtonElement) =>
    boutons.forEach((b) => {
      const actif = b === cible;
      b.setAttribute('aria-expanded', String(actif));
      for (const id of b.getAttribute('aria-controls')!.split(' ')) document.getElementById(id)!.hidden = !actif;
    });
  boutons.forEach((b) => b.addEventListener('click', () => choisir(b)));
  const demande = location.hash.slice(1);
  const initial = demande && boutons.find((b) => b.dataset.id === demande);
  if (initial) choisir(initial);
  // Une fois la page affichée, charge d'avance les images des autres choix
  const precharger = () => groupe.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => (img.loading = 'eager'));
  if (document.readyState === 'complete') precharger();
  else addEventListener('load', precharger, { once: true });
}
