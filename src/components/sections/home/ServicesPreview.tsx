import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { services } from '@/content/services';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { useScrollLock } from '@/hooks/useScrollLock';
import { EASE_OUT } from '@/lib/motion';

export function ServicesPreviewSection() {
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);
  const activeService = services.find((service) => service.id === activeServiceId) ?? null;
  useScrollLock(Boolean(activeService));

  return (
    <section className="mt-44">
      <div className="mx-auto w-full max-w-content px-6 md:px-12">
        <SectionHeading
          eyebrow="Services"
          title="A cinematic toolkit scaled for brand launches and artist narratives."
          description="Select a card to explore the process, deliverables, and typical investment for each service."
        />

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {services.map((service) => (
            <motion.button
              key={service.id}
              type="button"
              onClick={() => setActiveServiceId(service.id)}
              className="group flex flex-col gap-6 rounded-3xl border border-ink/10 bg-mist/85 p-8 text-left shadow-veil transition hover:border-amber/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber/40"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: EASE_OUT }}
              data-cursor="magnetic"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-[0.4em] text-ink/50">{service.subtitle}</p>
                {service.priceRange && (
                  <span className="rounded-full border border-ink/10 px-3 py-1 text-[0.65rem] uppercase tracking-[0.25em] text-ink/50">
                    {service.priceRange}
                  </span>
                )}
              </div>
              <h3 className="font-display text-3xl text-ink">{service.title}</h3>
              <p className="text-sm text-ink/60">{service.description}</p>
              <span className="text-xs uppercase tracking-[0.3em] text-ink/45">{service.cta}</span>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeService && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 px-6 py-12 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 20 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              className="relative max-h-[80vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-ink/10 bg-mist p-8 shadow-cinematic"
            >
              <button
                type="button"
                onClick={() => setActiveServiceId(null)}
                className="absolute right-6 top-6 rounded-full border border-ink/15 px-4 py-1 text-xs uppercase tracking-[0.3em] text-ink/50 hover:border-ink/30 hover:text-ink"
              >
                Close
              </button>
              <p className="text-xs uppercase tracking-[0.4em] text-ink/50">{activeService.subtitle}</p>
              <h3 className="mt-4 font-display text-3xl text-ink">{activeService.title}</h3>
              <p className="mt-6 text-sm text-ink/60">{activeService.description}</p>
              <ul className="mt-8 space-y-4 text-sm text-ink/60">
                {activeService.deliverables.map((deliverable) => (
                  <li key={deliverable} className="flex gap-3">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-amber/70" />
                    <span>{deliverable}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <ButtonLink to="/contact" variant="primary">
                  {activeService.cta}
                </ButtonLink>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
