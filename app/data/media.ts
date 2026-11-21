import type { Image } from '@/types/commerce';

/** Unsplash CDN helper — every ID here was verified as reachable. */
export function img(
  id: string,
  width = 1400,
  quality = 80,
  height?: number,
): string {
  const h = height ? `&h=${height}` : '';
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=${quality}${h}`;
}

function makeImage(key: string, id: string, alt: string, width = 1400, height?: number): Image {
  const srcSet = [400, 800, 1200, 1800, 2400].map((w) => `${img(id, w, 82)} ${w}w`).join(', ');
  return { id: key, url: img(id, width, 82, height), altText: alt, width, height, srcSet };
}

/** Editorial photography library — architectural, material and interior subjects. */
export const media = {
  hero: makeImage('hero', 'photo-1600585154340-be6161a56a0c', 'Sunlit contemporary villa with natural stone surfaces', 2000),
  heroAlt: makeImage('hero-alt', 'photo-1487958449943-2429e8be8625', 'White architectural forms in hard Mediterranean light', 2000),

  collectionFloor: makeImage('collection-floor', 'photo-1600210492486-724fe5c67fb0', 'Limestone floor surface in a minimal interior'),
  collectionWall: makeImage('collection-wall', 'photo-1600566753190-17f0baa2a6c3', 'Textured wall surface in warm daylight'),
  collectionStone: makeImage('collection-stone', 'photo-1600607687644-c7171b42498f', 'Natural stone slab detail'),
  collectionSlab: makeImage('collection-slab', 'photo-1600607687920-4e2a09cf159d', 'Large format architectural slab'),
  collectionOutdoor: makeImage('collection-outdoor', 'photo-1600585152915-d208bec867a1', 'Outdoor terrace in natural stone'),
  collectionBath: makeImage('collection-bath', 'photo-1600566753086-00f18fb6b3ea', 'Contemporary bathroom in natural stone'),

  material01: makeImage('material-01', 'photo-1618220179428-22790b461013', 'Close detail of mineral surface texture'),
  material02: makeImage('material-02', 'photo-1524758631624-e2822e304c36', 'Warm travertine toned surface'),
  material03: makeImage('material-03', 'photo-1615874959474-d609969a20ed', 'Pale limestone architectural detail'),
  material04: makeImage('material-04', 'photo-1615529182904-14819c35db37', 'Earth toned ceramic surface'),
  material05: makeImage('material-05', 'photo-1600607686527-6fb886090705', 'Marble veining detail'),
  material06: makeImage('material-06', 'photo-1598928506311-c55ded91a20c', 'Concrete textured surface'),
  material07: makeImage('material-07', 'photo-1600566753151-384129cf4e3e', 'Tiled surface in soft light'),
  material08: makeImage('material-08', 'photo-1600573472591-ee6b68d14c68', 'Ceramic tile arrangement'),
  material09: makeImage('material-09', 'photo-1600573472592-401b489a3cdc', 'Stone surface close up'),
  material10: makeImage('material-10', 'photo-1600585152220-90363fe7e115', 'Architecture with warm mineral facade'),

  interior01: makeImage('interior-01', 'photo-1618221195710-dd6b41faaea6', 'Minimalist Mediterranean living room', 1800),
  interior02: makeImage('interior-02', 'photo-1615874694520-474822394e73', 'Quiet editorial interior in stone and plaster', 1800),
  interior03: makeImage('interior-03', 'photo-1600607687939-ce8a6c25118c', 'Open plan interior with continuous flooring', 1800),
  interior04: makeImage('interior-04', 'photo-1600607688969-a5bfcd646154', 'Architectural interior with sculptural details', 1800),
  interior05: makeImage('interior-05', 'photo-1616486338812-3dadae4b4ace', 'Warm minimal interior with natural textures', 1800),
  interior06: makeImage('interior-06', 'photo-1616594039964-ae9021a400a0', 'Sunlit room with pale stone surfaces', 1800),
  interior07: makeImage('interior-07', 'photo-1600121848594-d8644e57abab', 'Contemporary interior with tactile walls', 1800),
  interior08: makeImage('interior-08', 'photo-1600210491892-03d54c0aaf87', 'Refined interior material palette', 1800),

  bath01: makeImage('bath-01', 'photo-1600573472550-8090b5e0745e', 'Contemporary bathroom with stone surfaces', 1800),
  bath02: makeImage('bath-02', 'photo-1620626011761-996317b8d101', 'Minimal bathroom in warm neutrals', 1800),
  bath03: makeImage('bath-03', 'photo-1552321554-5fefe8c9ef14', 'Bathroom detail with large format tiles', 1800),
  bath04: makeImage('bath-04', 'photo-1584622650111-993a426fbf0a', 'Stone basin and tiled wall', 1800),
  bath05: makeImage('bath-05', 'photo-1507652313519-d4e9174996dd', 'Serene bathroom architecture', 1800),

  architecture01: makeImage('architecture-01', 'photo-1511818966892-d7d671e672a2', 'Modern architectural facade', 1800),
  architecture02: makeImage('architecture-02', 'photo-1518005020951-eccb494ad742', 'Geometric architecture against sky', 1800),
  architecture03: makeImage('architecture-03', 'photo-1531835551805-16d864c8d311', 'Architectural detail in daylight', 1800),
  architecture04: makeImage('architecture-04', 'photo-1600596542815-ffad4c1539a9', 'Mediterranean villa exterior', 1800),
  architecture05: makeImage('architecture-05', 'photo-1600047509807-ba8f99d2cdde', 'Modern residence with stone cladding', 1800),
  architecture06: makeImage('architecture-06', 'photo-1613977257363-707ba9348227', 'Contemporary villa architecture', 1800),
  architecture07: makeImage('architecture-07', 'photo-1613490493576-7fde63acd811', 'Minimal villa with natural materials', 1800),
  architecture08: makeImage('architecture-08', 'photo-1512917774080-9991f1c4c750', 'Architectural home exterior', 1800),

  detail01: makeImage('detail-01', 'photo-1560448204-e02f11c3d0e2', 'Interior material detail'),
  detail02: makeImage('detail-02', 'photo-1532323544230-7191fd51bc1b', 'Surface and light study'),
  detail03: makeImage('detail-03', 'photo-1522708323590-d24dbb6b0267', 'Warm architectural interior'),
  detail04: makeImage('detail-04', 'photo-1615873968403-89e068629265', 'Quiet material composition'),
  detail05: makeImage('detail-05', 'photo-1554995207-c18c203602cb', 'Editorial interior scene'),
  detail06: makeImage('detail-06', 'photo-1583845112203-29329902332e', 'Minimal surface study'),
  detail07: makeImage('detail-07', 'photo-1497366754035-f200968a6e72', 'Architectural space with natural light'),
} as const;

export const allImages: Image[] = Object.values(media);
