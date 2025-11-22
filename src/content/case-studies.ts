export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  services: string[];
  overview: string;
  challenge: string;
  approach: string[];
  outcomes: string[];
  metrics: { label: string; value: string }[];
  result: string;
  heroMedia: {
    src: string;
    alt: string;
    type: 'image' | 'video';
  };
  gallery: { src: string; alt: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'the-lumen-series',
    title: 'The Lumen Series',
    summary: 'Editorial portrait series exploring identity through sculpted light.',
    services: ['Photography', 'Creative Direction', 'Post-Production'],
    overview:
      'A portrait series for Atelier Lumen celebrating the duality of light and identity. Deliverables included a hero film, stills, and social vignettes.',
    challenge:
      'Craft a visual language that felt luxurious yet intimate, aligning with the brand’s reimagined identity while remaining production-feasible within three shoot days.',
    approach: [
      'Developed a modular set design featuring moving light walls, haze, and reflective surfaces to allow rapid scene changes.',
      'Directed performances with choreographed motion cues to create loopable vertical content.',
      'Implemented on-set color pipeline with live grading previews to maintain tonal fidelity.',
    ],
    outcomes: [
      'Primary editorial feature sold out within 48 hours of publication.',
      'Hero film syndicated by four fashion publications, extending organic reach.',
      'Established studio lighting framework adopted across future campaigns.',
    ],
    metrics: [
      { label: 'Engagement lift', value: '2.4x' },
      { label: 'Watch-through rate', value: '68%' },
      { label: 'Hero film views', value: '1.2M' },
    ],
    result: 'Campaign delivered a 2.4x increase in social engagement within four weeks.',
    heroMedia: {
      src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=2550&auto=format&fit=crop',
      alt: 'Portrait lit by sculpted light in warm tones',
      type: 'image',
    },
    gallery: [
      { src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop', alt: 'Close-up portrait with cinematic light' },
      { src: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2102&auto=format&fit=crop', alt: 'Behind the scenes lighting rig with haze' },
      { src: 'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?q=80&w=2070&auto=format&fit=crop', alt: 'Motion blur portrait capture' },
    ],
  },
  {
    slug: 'echelon-parfum',
    title: 'Echelon Parfum',
    summary: 'Product film and stills capturing the essence of a luxury fragrance launch.',
    services: ['Multimedia Direction', 'Photography', 'Social Content'],
    overview:
      'Directed a multisensory product launch for Echelon Parfum, spanning hero film, macro stills, and motion-first social assets designed for pre-launch buzz.',
    challenge:
      'Communicate the fragrance’s notes and brand essence without models, relying solely on product, texture, and motion to build desire.',
    approach: [
      'Built a macro motion rig to choreograph water, glass, and smoke elements in sync with camera moves.',
      'Translated scent notes into color palettes and lighting cues across deliverables.',
      'Designed social rollout calendar with teaser loops and narrative cuts optimized per platform.',
    ],
    outcomes: [
      'Launch waitlist doubled within 10 days of campaign release.',
      'Hero film achieved a 3.1M cross-platform reach during launch week.',
      'Retail partners adopted assets for in-store and digital placements.',
    ],
    metrics: [
      { label: 'Launch week views', value: '3.1M' },
      { label: 'Waitlist growth', value: '2.1x' },
      { label: 'CTR increase', value: '+42%' },
    ],
    result: 'Generated 3.1M cross-platform views during launch week.',
    heroMedia: {
      src: 'https://images.unsplash.com/photo-1592914610354-fd354ea45e48?q=80&w=2535&auto=format&fit=crop',
      alt: 'Perfume bottle in dramatic cinematic lighting',
      type: 'image',
    },
    gallery: [
      { src: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=2070&auto=format&fit=crop', alt: 'Macro shot of perfume bottle with condensation' },
      { src: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2574&auto=format&fit=crop', alt: 'Product still with cinematic reflections' },
      { src: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=2532&auto=format&fit=crop', alt: 'Motion still of swirling fragrance elements' },
    ],
  },
];
