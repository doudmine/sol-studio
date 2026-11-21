import { media } from './media';
import type { Collection } from '@/types/commerce';

export const collections: Collection[] = [
  {
    id: 'gid://shopify/Collection/floor-surfaces',
    handle: 'floor-surfaces',
    title: 'Floor Surfaces',
    eyebrow: '01 / Ground',
    description:
      'Surfaces made to be walked upon, lived upon and looked down at. Porcelain and stone interpretations that carry the weight of architecture with the ease of contemporary material.',
    image: media.collectionFloor,
    products: [
      'travertine-classico',
      'limestone-ash',
      'terra-rossa',
      'concrete-vitale',
      'noir-argilla',
      'sabbia-chiara',
      'calacatta-venato',
      'romano-travertino',
      'silver-travertine',
      'basalto-nero',
    ],
    featured: true,
  },
  {
    id: 'gid://shopify/Collection/wall-surfaces',
    handle: 'wall-surfaces',
    title: 'Wall Surfaces',
    eyebrow: '02 / Vertical',
    description:
      'The wall as a field of light and texture. From chalk-dry ceramics to fluted stone, these surfaces give vertical space a voice.',
    image: media.collectionWall,
    products: [
      'chalk-matte',
      'plaster-bianco',
      'ribbed-stone',
      'argile-gloss',
      'terra-rossa',
      'sabbia-chiara',
      'limestone-ash',
      'noir-argilla',
    ],
    featured: true,
  },
  {
    id: 'gid://shopify/Collection/stone-aesthetics',
    handle: 'stone-aesthetics',
    title: 'Stone Aesthetics',
    eyebrow: '03 / Geology',
    description:
      'Travertine, marble, limestone. The memory of quarried material, translated into surfaces of remarkable technical freedom.',
    image: media.collectionStone,
    products: [
      'calacatta-venato',
      'romano-travertino',
      'silver-travertine',
      'noir-marquina',
      'grigio-carnico',
      'travertine-classico',
    ],
    featured: true,
  },
  {
    id: 'gid://shopify/Collection/large-format-slabs',
    handle: 'large-format-slabs',
    title: 'Large-Format Slabs',
    eyebrow: '04 / Monolith',
    description:
      'Up to 3.2 metres of uninterrupted surface. Slabs that erase the joint and let the material read as a single architectural gesture.',
    image: media.collectionSlab,
    products: [
      'monolith-statuario',
      'onice-bianco',
      'basalto-nero',
      'grigio-carnico',
      'calacatta-venato',
      'noir-marquina',
      'romano-travertino',
    ],
    featured: true,
  },
  {
    id: 'gid://shopify/Collection/outdoor-materials',
    handle: 'outdoor-materials',
    title: 'Outdoor Materials',
    eyebrow: '05 / Open air',
    description:
      'Material built for sun, rain and salt. Substantial 20mm formats for terraces, thresholds and the spaces that blur inside and out.',
    image: media.collectionOutdoor,
    products: ['terra-outdoor', 'pietra-grigia', 'deckstone-warm', 'basalto-nero'],
    featured: true,
  },
  {
    id: 'gid://shopify/Collection/bathroom-sanitary',
    handle: 'bathroom-sanitary',
    title: 'Bathroom & Sanitary',
    eyebrow: '06 / Ritual',
    description:
      'Surfaces and objects for the most intimate room. Stone-inspired ceramics, mineral basins and bathing forms shaped for daily ritual.',
    image: media.collectionBath,
    products: [
      'vasca-pietra',
      'lavabo-travertino',
      'doccia-marmo',
      'chalk-matte',
      'argile-gloss',
      'calacatta-venato',
      'onice-bianco',
    ],
    featured: false,
  },
];

export const collectionsByHandle = new Map(collections.map((collection) => [collection.handle, collection]));
