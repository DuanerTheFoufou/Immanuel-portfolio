import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { directionPanels } from '@/content/direction';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { EASE_OUT } from '@/lib/motion';

export function DirectionPreviewSection() {
  return (
    <section className="mt-44">
      <div className="mx-auto w-full max-w-content px-6 md:px-12">
        <SectionHeading
          eyebrow="Multimedia Direction"
          title="Immersive storytelling across movement and installation."
          description="From projection-mapped experiences to vertical social rollouts, every concept is engineered for emotional impact and measurable growth."
        />
      </div>

      <div className="mt-12 overflow-x-hidden">
        <div className="flex gap-8 px-6 md:px-12">
          {directionPanels.map((panel, index) => (
            <motion.article
              key={panel.id}
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: EASE_OUT, delay: index * 0.1 }}
              className="relative w-[320px] flex-shrink-0 rounded-[2.5rem] border border-ink/10 bg-mist/85 p-6 shadow-veil backdrop-blur-lg md:w-[420px]"
            >
              <div className="h-48 w-full rounded-3xl border border-ink/10 bg-[radial-gradient(circle_at_top,_rgba(228,201,149,0.35),_rgba(247,245,240,0.92))]" />
              <div className="mt-6 flex flex-col gap-3">
                <p className="text-xs uppercase tracking-[0.4em] text-ink/50">
                  {panel.subtitle}
                </p>
                <h3 className="font-display text-2xl text-ink">{panel.title}</h3>
                <p className="text-sm text-ink/60">{panel.narrative}</p>
                <div className="mt-4 grid gap-3 text-xs uppercase tracking-[0.35em] text-ink/45">
                  {panel.metrics.map((metric) => (
                    <div key={metric.label} className="flex justify-between border-t border-ink/10 pt-2">
                      <span>{metric.label}</span>
                      <span className="text-ink">{metric.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        <div className="mt-10 flex justify-end px-6 md:px-12">
          <Link
            to="/direction"
            className="inline-flex items-center gap-2 rounded-full border border-ink/10 px-6 py-3 text-xs uppercase tracking-[0.3em] text-ink/60 transition hover:border-ink/20 hover:text-ink"
          >
            View direction work
          </Link>
        </div>
      </div>
    </section>
  );
}
