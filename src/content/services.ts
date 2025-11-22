export type Service = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  priceRange?: string;
  cta: string;
};

export const services: Service[] = [
  {
    id: 'photography',
    title: 'Photography',
    subtitle: 'Portraits, Editorial, Fashion, Product, Events',
    description:
      'Scalable photography direction anchored in cinematic lighting and precise composition for campaigns, launches, and personal branding.',
    deliverables: [
      'Location or studio production',
      'Casting and crew coordination',
      'Shotlist development and on-set direction',
      'On-site tethered capture and instant review',
      'Color managed delivery for web, social, and print',
    ],
    priceRange: 'Starting at $2.8K',
    cta: 'Book a Production Call',
  },
  {
    id: 'creative-direction',
    title: 'Creative Direction',
    subtitle: 'Visual identity, concepts, moodboards, set design',
    description:
      'Narrative-driven direction that unites brand identity, styling, and storyboards into cohesive visuals tailored for every channel.',
    deliverables: [
      'Concept development and scripting',
      'Moodboards and visual language systems',
      'Set, lighting, and wardrobe design',
      'Production and post supervision',
      'Launch calendar and asset rollout plan',
    ],
    priceRange: 'Starting at $4.2K',
    cta: 'Schedule a Strategy Session',
  },
  {
    id: 'social-content',
    title: 'Social Content',
    subtitle: 'Reels/TikToks, trend-aware campaigns, personal branding',
    description:
      'Agile social storytelling optimized for momentum — cinematic micro-formats engineered to sustain attention and shareability.',
    deliverables: [
      'Trend and audience insights',
      'Shot onboarding and scripting',
      'Vertical-first multi-platform delivery',
      'Audio design and licensing',
      'Performance optimization guidance',
    ],
    priceRange: 'Retainers from $3K/month',
    cta: 'Request Social Retainer Deck',
  },
  {
    id: 'post-production',
    title: 'Post-Production',
    subtitle: 'Retouching, color, montage',
    description:
      'Precision color grading, retouching, and editorial assembly that retain narrative intent while elevating polish and continuity.',
    deliverables: [
      'Non-destructive retouching workflow',
      'Custom LUT creation and grading',
      'Advanced compositing and cleanup',
      'Sound design handoff for motion edits',
      'Mastering and deliverable packaging',
    ],
    priceRange: 'Starting at $750',
    cta: 'Submit Assets for Review',
  },
];
