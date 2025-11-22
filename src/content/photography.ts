export type PhotographyCategory =
  | 'Editorial'
  | 'Portrait'
  | 'Fashion'
  | 'Product'
  | 'Event';

export type PhotographyProject = {
  id: string;
  title: string;
  categories: PhotographyCategory[];
  thumbnail: string;
  orientation: 'portrait' | 'landscape';
  description: string;
  camera: string;
  location: string;
  year: number;
  palette: string[];
};

export const photographyCategories: PhotographyCategory[] = [
  'Editorial',
  'Portrait',
  'Fashion',
  'Product',
  'Event',
];

export const photographyProjects: PhotographyProject[] = [
  {
    id: 'lumen-portraits',
    title: 'Lumen Portraits',
    categories: ['Editorial', 'Portrait'],
    thumbnail: '/assets/photography/lumen-portraits.jpg',
    orientation: 'portrait',
    description: 'Moody portrait study manipulating volumetric light to amplify identity.',
    camera: 'Canon R5 + RF 50mm f/1.2',
    location: 'Montreal, QC',
    year: 2025,
    palette: ['#0B0B0C', '#C9A86A', '#3E2F1F'],
  },
  {
    id: 'chromatic-runway',
    title: 'Chromatic Runway',
    categories: ['Fashion', 'Event'],
    thumbnail: '/assets/photography/chromatic-runway.jpg',
    orientation: 'landscape',
    description: 'Vibrant runway capture blending motion blur with crisp detail for fashion week.',
    camera: 'Fujifilm GFX100S + 80mm f/1.7',
    location: 'Toronto, ON',
    year: 2024,
    palette: ['#0E1119', '#4E5D91', '#B39069'],
  },
  {
    id: 'echelon-flacon',
    title: 'Echelon Flacon',
    categories: ['Product', 'Editorial'],
    thumbnail: '/assets/photography/echelon-flacon.jpg',
    orientation: 'portrait',
    description: 'Luxury fragrance campaign emphasizing refraction, glass, and golden highlights.',
    camera: 'Hasselblad X2D + 90mm f/2.5',
    location: 'New York, NY',
    year: 2025,
    palette: ['#0A0A0B', '#BEA16F', '#272018'],
  },
  {
    id: 'nocturne-session',
    title: 'Nocturne Session',
    categories: ['Portrait', 'Fashion'],
    thumbnail: '/assets/photography/nocturne-session.jpg',
    orientation: 'landscape',
    description: 'Nightscape editorial with cinematic neon palette and reflective surfaces.',
    camera: 'Sony A1 + GM 35mm f/1.4',
    location: 'Los Angeles, CA',
    year: 2023,
    palette: ['#0C0D1A', '#6F8ADB', '#C59D56'],
  },
  {
    id: 'atelier-launch',
    title: 'Atelier Launch',
    categories: ['Event', 'Product'],
    thumbnail: '/assets/photography/atelier-launch.jpg',
    orientation: 'landscape',
    description: 'Immersive launch documentation mixing macro detail with atmospheric wides.',
    camera: 'Leica SL3 + Summilux-SL 50mm',
    location: 'Paris, France',
    year: 2024,
    palette: ['#0F0F15', '#D6C099', '#423429'],
  },
  {
    id: 'aurora-series',
    title: 'Aurora Series',
    categories: ['Editorial', 'Portrait'],
    thumbnail: '/assets/photography/aurora-series.jpg',
    orientation: 'portrait',
    description: 'Chiaroscuro series blending cold tones with warm accents and soft haze.',
    camera: 'Phase One XF + Schneider 110mm LS',
    location: 'Reykjavík, Iceland',
    year: 2022,
    palette: ['#0B0E14', '#6FA4C9', '#CAB189'],
  },
];
