import { motion } from 'framer-motion';
import { process } from '@/content/about';
import { EASE_OUT } from '@/lib/motion';

export function ProcessSteps() {
  return (
    <div className="mt-16 grid gap-8 md:grid-cols-2">
      {process.map((step, index) => (
        <motion.article
          key={step.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: EASE_OUT, delay: index * 0.05 }}
          className="rounded-3xl border border-ink/10 bg-mist/85 p-8 shadow-veil"
        >
          <p className="text-xs uppercase tracking-[0.35em] text-ink/45">
            Step {index + 1 < 10 ? `0${index + 1}` : index + 1}
          </p>
          <h3 className="mt-4 font-display text-2xl text-ink">{step.title}</h3>
          <p className="mt-4 text-sm text-ink/60">{step.description}</p>
        </motion.article>
      ))}
    </div>
  );
}
