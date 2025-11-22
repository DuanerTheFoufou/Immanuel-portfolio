import { useMemo } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageMeta } from '@/components/shared/PageMeta';
import { caseStudies } from '@/content/case-studies';
import { ContactCTASection } from '@/components/sections/home/ContactCTA';
import { EASE_OUT } from '@/lib/motion';

export function CaseStudyPage() {
  const { slug } = useParams();

  const caseStudy = useMemo(
    () => caseStudies.find((item) => item.slug === slug),
    [slug],
  );

  if (!caseStudy) {
    return <Navigate to="/work" replace />;
  }

  return (
    <>
      <PageMeta title={caseStudy.title} description={caseStudy.summary} />
      <article className="mx-auto w-full max-w-content px-6 pt-24 md:px-12 md:pt-40">
        <Link
          to="/work"
          className="text-xs uppercase tracking-[0.35em] text-ink/50 transition hover:text-ink"
        >
          ← Back to photography
        </Link>
        <header className="mt-6 max-w-4xl">
          <p className="text-sm uppercase tracking-[0.5em] text-ink/45">Case Study</p>
          <h1 className="mt-4 font-display text-5xl text-ink md:text-6xl">{caseStudy.title}</h1>
          <p className="mt-6 text-base leading-relaxed text-ink/60">{caseStudy.overview}</p>
          <div className="mt-6 flex flex-wrap gap-3 text-xs uppercase tracking-[0.3em] text-ink/45">
            {caseStudy.services.map((service) => (
              <span
                key={service}
                className="rounded-full border border-ink/10 bg-mist/70 px-4 py-1 text-ink/60"
              >
                {service}
              </span>
            ))}
          </div>
        </header>

        <section className="mt-12 overflow-hidden rounded-[3rem] border border-ink/10 bg-mist/85 p-10 shadow-veil md:p-16">
          <div
            className="h-[420px] rounded-[2.5rem] border border-ink/10 bg-[radial-gradient(circle_at_top,_rgba(228,201,149,0.35),_rgba(247,245,240,0.92))]"
            style={{
              backgroundImage: `url(${caseStudy.heroMedia.src})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          <p className="mt-6 text-sm uppercase tracking-[0.35em] text-ink/50">{caseStudy.result}</p>
        </section>

        <section className="mt-16 grid gap-12 md:grid-cols-[1.6fr_1fr]">
          <div className="space-y-6 text-base leading-relaxed text-ink/65">
            <div>
              <h2 className="font-display text-3xl text-ink">Challenge</h2>
              <p className="mt-3">{caseStudy.challenge}</p>
            </div>
            <div>
              <h2 className="font-display text-3xl text-ink">Approach</h2>
              <ul className="mt-4 space-y-3">
                {caseStudy.approach.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-amber/70" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-3xl text-ink">Outcomes</h2>
              <ul className="mt-4 space-y-3">
                {caseStudy.outcomes.map((outcome) => (
                  <li key={outcome} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-amber/70" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <aside className="flex flex-col gap-4 rounded-[2.5rem] border border-ink/10 bg-mist/80 p-8 text-xs uppercase tracking-[0.35em] text-ink/45 shadow-veil">
            {caseStudy.metrics.map((metric) => (
              <div key={metric.label} className="flex items-center justify-between border-b border-ink/10 pb-4">
                <span>{metric.label}</span>
                <span className="text-ink">{metric.value}</span>
              </div>
            ))}
          </aside>
        </section>

        <section className="mt-20">
          <h2 className="font-display text-3xl text-ink">Behind the scenes</h2>
          <p className="mt-4 text-sm text-ink/60">
            Selected frames from the production, including set design, lighting diagrams, and
            motion-first coverage.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {caseStudy.gallery.map((media) => (
              <motion.figure
                key={media.src}
                className="h-52 rounded-[2rem] border border-ink/10 bg-[radial-gradient(circle_at_top,_rgba(228,201,149,0.25),_rgba(247,245,240,0.92))]"
                style={{
                  backgroundImage: `url(${media.src})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, ease: EASE_OUT }}
              >
                <span className="sr-only">{media.alt}</span>
              </motion.figure>
            ))}
          </div>
        </section>
      </article>
      <ContactCTASection />
    </>
  );
}
