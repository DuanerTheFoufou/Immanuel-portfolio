import { PageMeta } from '@/components/shared/PageMeta';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { bio, accolades } from '@/content/about';
import { ContactCTASection } from '@/components/sections/home/ContactCTA';

export function About() {
  return (
    <>
      <PageMeta
        title="About"
        description="Meet Immanuel, the cinematic photographer and multimedia director crafting emotion-forward visuals."
      />
      <section className="mx-auto w-full max-w-content px-6 pt-24 md:px-12 md:pt-40">
        <SectionHeading
          eyebrow="About"
          title="Intentional visuals backed by a decade of cinematic craft."
          description={bio.summary}
        />
        <div className="mt-12 grid gap-12 md:grid-cols-[2fr_1fr]">
          <div className="space-y-6 text-base leading-relaxed text-ink/65">
            <p>{bio.extended}</p>
            <div className="rounded-[2.5rem] border border-ink/10 bg-mist/85 p-10 shadow-veil">
              <p className="text-sm uppercase tracking-[0.4em] text-ink/45">Values</p>
              <ul className="mt-6 space-y-6">
                {bio.ethos.map((item) => (
                  <li key={item.title}>
                    <h3 className="font-display text-2xl text-ink">{item.title}</h3>
                    <p className="mt-2 text-sm text-ink/60">{item.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <aside className="flex flex-col gap-6 rounded-[2.5rem] border border-ink/10 bg-mist/85 p-8 text-sm uppercase tracking-[0.35em] text-ink/50 shadow-veil">
            <div>
              <p>Based in</p>
              <p className="mt-2 text-ink">Montreal, Canada</p>
            </div>
            <div>
              <p>Works</p>
              <ul className="mt-3 space-y-2 text-ink/60">
                <li>Worldwide collaborations</li>
                <li>Remote & on-location</li>
                <li>English / French</li>
              </ul>
            </div>
            <div>
              <p>Recognition</p>
              <ul className="mt-3 space-y-2">
                {accolades.map((item) => (
                  <li key={item.label} className="flex justify-between text-ink/60">
                    <span>{item.label}</span>
                    <span>{item.year}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
      <ContactCTASection />
    </>
  );
}
