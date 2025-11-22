import { PageMeta } from '@/components/shared/PageMeta';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { HorizontalPanels } from '@/components/sections/direction/HorizontalPanels';

export function Direction() {
  return (
    <>
      <PageMeta
        title="Multimedia Direction"
        description="Immersive multimedia direction with horizontal storytelling and interactive case studies."
      />
      <section className="mx-auto w-full max-w-content px-6 pt-24 md:px-12 md:pt-40">
        <SectionHeading
          eyebrow="Creative Direction"
          title="Immersive, multi-format direction with measurable outcomes."
          description="Campaigns and installations that merge narrative development, cinematic capture, and modular delivery across digital touchpoints."
        />
        <p className="mt-8 max-w-3xl text-sm text-ink/60">
          Each panel showcases a direction arc, from treatments and set design to multi-channel
          delivery. Scroll horizontally or use the dots to navigate.
        </p>
      </section>
      <HorizontalPanels />
    </>
  );
}
