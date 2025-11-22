export type DirectionPanel = {
  id: string;
  title: string;
  subtitle: string;
  narrative: string;
  media: {
    src: string;
    alt: string;
    type: 'image' | 'video';
  };
  metrics: { label: string; value: string }[];
};

export const directionPanels: DirectionPanel[] = [
  {
    id: 'lumen-film',
    title: 'Lumen Film',
    subtitle: 'Cinematic short for Atelier Lumen',
    narrative:
      'Built a hybrid film stills campaign with modular set design. Integrated volumetric haze, live lighting cues, and motion overlays for multi-format delivery.',
    media: {
      src: '/assets/direction/lumen-film.jpg',
      alt: 'Monochromatic film still with volumetric light and subject silhouette',
      type: 'image',
    },
    metrics: [
      { label: 'Cross-platform views', value: '1.8M' },
      { label: 'Launch conversions', value: '2.3x' },
    ],
  },
  {
    id: 'digital-hymn',
    title: 'Digital Hymn',
    subtitle: 'Immersive installation for Noir Studio',
    narrative:
      'Directed projection-mapped experience with reactive visuals. Crafted audio-responsive loops and stills set to release alongside a live premiere.',
    media: {
      src: '/assets/direction/digital-hymn.jpg',
      alt: 'Projection mapped installation with layered gradients and performers',
      type: 'image',
    },
    metrics: [
      { label: 'On-site visitors', value: '12K' },
      { label: 'Press features', value: '18' },
    ],
  },
  {
    id: 'solace-campaign',
    title: 'Solace Campaign',
    subtitle: 'Social storytelling for wellness brand',
    narrative:
      'Developed content strategy, director’s treatment, and social sequencing. Delivered 24 assets spanning vertical films, cinemagraphs, and stills.',
    media: {
      src: '/assets/direction/solace-campaign.jpg',
      alt: 'Soft-focused wellness visuals with golden light and botanical elements',
      type: 'image',
    },
    metrics: [
      { label: 'Engagement rate', value: '5.6%' },
      { label: 'Retention lift', value: '+38%' },
    ],
  },
];
