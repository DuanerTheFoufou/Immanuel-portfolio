import { PageMeta } from '@/components/shared/PageMeta';
import { HeroSection } from '@/components/sections/home/Hero';
import { IntroSection } from '@/components/sections/home/Intro';
import { PhotographyPreviewSection } from '@/components/sections/home/PhotographyPreview';
import { DirectionPreviewSection } from '@/components/sections/home/DirectionPreview';
import { SocialProofSection } from '@/components/sections/home/SocialProof';
import { ServicesPreviewSection } from '@/components/sections/home/ServicesPreview';
import { TestimonialsSection } from '@/components/sections/home/Testimonials';
import { ContactCTASection } from '@/components/sections/home/ContactCTA';

export function Home() {
  return (
    <>
      <PageMeta
        title="Cinematic Portfolio"
        description="Photographer, multimedia artist, and creative director crafting cinematic visuals that communicate emotion and identity."
      />
      <HeroSection />
      <IntroSection />
      <PhotographyPreviewSection />
      <DirectionPreviewSection />
      <SocialProofSection />
      <ServicesPreviewSection />
      <TestimonialsSection />
      <ContactCTASection />
    </>
  );
}
