import { PageMeta } from '@/components/shared/PageMeta';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { ServicesGrid } from '@/components/sections/services/ServicesGrid';
import { ProcessSteps } from '@/components/sections/services/ProcessSteps';
import { ContactCTASection } from '@/components/sections/home/ContactCTA';

export function Services() {
  return (
    <>
      <PageMeta
        title="Services"
        description="Photography, creative direction, social content, and post-production services for brands and artists."
      />
      <section className="mx-auto w-full max-w-content px-6 pt-24 md:px-12 md:pt-40">
        <SectionHeading
          eyebrow="Capabilities"
          title="End-to-end cinematic execution."
          description="Modular services designed for launches, brand refreshes, and ongoing storytelling. Choose a lane or combine to build a 360° visual ecosystem."
        />
        <ServicesGrid />
        <div className="mt-16 rounded-[3rem] border border-ink/10 bg-mist/85 p-10 text-sm uppercase tracking-[0.35em] text-ink/50 shadow-veil md:p-16">
          <p>
            Need a custom mix? Combine photography, direction, social content, and post to build a tailored production roadmap aligned with launch timelines.
          </p>
        </div>
        <h2 className="mt-20 font-display text-3xl text-ink md:text-4xl">Process</h2>
        <p className="mt-4 max-w-2xl text-sm text-ink/60">
          A proven flow that ensures clarity from discovery to delivery. Each service integrates seamlessly into this pipeline for a frictionless collaboration.
        </p>
        <ProcessSteps />
      </section>
      <ContactCTASection />
    </>
  );
}
