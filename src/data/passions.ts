import type { ImageMetadata } from 'astro';
import carnet from '../assets/photos/carnet.jpg';
import monoplace from '../assets/photos/monoplace.jpg';
import theatre from '../assets/photos/theatre.jpg';

export interface Passion {
  titre: string;
  image: ImageMetadata;
  alt: string;
  texte?: string;
  aCompleter?: string;
}

export const passions: Passion[] = [
  {
    titre: 'Poésie',
    image: carnet,
    alt: 'Un carnet ouvert et un stylo-plume',
    texte: 'J’en lis et j’en écris. Elle nourrit ma créativité et ma façon de structurer mes idées.',
  },
  {
    titre: 'Formule 1',
    image: monoplace,
    alt: 'Une monoplace rouge sous la pluie',
    texte: 'J’aime ses stratégies, son innovation technique et les logiciels complexes derrière la performance.',
  },
  {
    titre: 'Théâtre',
    image: theatre,
    alt: 'Une scène de théâtre éclairée par un projecteur',
    aCompleter: 'ta pratique, et ce qu’elle t’apporte',
  },
];
