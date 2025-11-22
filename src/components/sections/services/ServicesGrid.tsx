import { services } from '@/content/services';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { motion } from 'framer-motion';
import { EASE_OUT } from '@/lib/motion';

export function ServicesGrid() {
  return (
    <div className="mt-12 grid gap-10 md:grid-cols-2">
      {services.map((service, index) => (
        <motion.article
          key={service.id}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT, delay: index * 0.08 }}
          className="flex h-full flex-col gap-6 rounded-3xl border border-ink/10 bg-mist/85 p-8 shadow-veil backdrop-blur-sm"
        >
          <div className="flex flex-col gap-3">
            <p className="text-xs uppercase tracking-[0.4em] text-ink/50">{service.subtitle}</p>
            <h3 className="font-display text-3xl text-ink">{service.title}</h3>
            <p className="text-sm text-ink/60">{service.description}</p>
          </div>
          <ul className="flex flex-col gap-3 text-sm text-ink/60">
            {service.deliverables.map((deliverable) => (
              <li key={deliverable} className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-amber/70" />
                <span>{deliverable}</span>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex items-center justify-between pt-4 text-xs uppercase tracking-[0.3em] text-ink/50">
            <span>{service.priceRange ?? 'Custom scope'}</span>
            <ButtonLink to="/contact" size="md">
              {service.cta}
            </ButtonLink>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
