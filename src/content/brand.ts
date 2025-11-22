export const brand = {
  name: 'Immanuel',
  roles: ['Photography', 'Multimedia Art', 'Creative Direction'],
  tagline: 'Cinematic visuals with intentional design.',
  statements: [
    'I craft cinematic visuals that communicate emotion and identity.',
    'Photography, multimedia direction, and social storytelling — executed with precision.',
    'Every frame is intentional.',
  ],
  socialProof: {
    followers: 25000,
    views: 15000000,
  },
  ctas: ['View Work', 'Hire Me', 'Book a Call', "Let's Collaborate"],
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'Work', href: '/work' },
    { label: 'Direction', href: '/direction' },
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'TikTok', href: 'https://www.tiktok.com/' },
    { label: 'YouTube', href: 'https://www.youtube.com/' },
    { label: 'Behance', href: 'https://www.behance.net/' },
  ],
};

export type Brand = typeof brand;
