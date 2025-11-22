export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  role: string;
};

export const testimonials: Testimonial[] = [
  {
    id: 'boutiqu',
    quote: 'Immanuel’s direction elevated our brand with visuals that translated to measurable momentum.',
    author: 'Amélie Roy',
    role: 'Founder, Boutiqu Atelier',
  },
  {
    id: 'noir',
    quote: 'Every deliverable was cinematic, intentional, and on-time. The social rollout tripled conversions.',
    author: 'Marcus Legrand',
    role: 'Creative Director, Noir Studio',
  },
  {
    id: 'solace',
    quote: 'From concept to final cut, the process was seamless. The visuals continue to anchor our campaigns.',
    author: 'Elena Dupuis',
    role: 'Marketing Lead, Solace Wellness',
  },
  {
    id: 'atelier',
    quote: 'His lens found the heart of our story. Clients still reference the launch visuals months later.',
    author: 'Kai Zheng',
    role: 'Co-founder, Atelier Lumen',
  },
];
