import { brand } from '@/content/brand';
import { contact } from '@/content/contact';

export function StructuredData() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: brand.name,
    jobTitle: brand.roles.join(', '),
    description: brand.tagline,
    email: contact.email,
    telephone: contact.phone,
    sameAs: brand.socials.map((social) => social.href),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
