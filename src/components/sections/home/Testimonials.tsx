import { motion } from 'framer-motion';
import { testimonials } from '@/content/testimonials';
import { SectionHeading } from '@/components/shared/SectionHeading';

export function TestimonialsSection() {
  return (
    <section className="mt-44">
      <div className="mx-auto w-full max-w-content px-6 md:px-12">
        <SectionHeading
          eyebrow="Testimonials"
          title="Trusted by founders, creative teams, and cultural institutions."
          description="Select feedback from collaborators describing how cinematic direction translated into revenue, retention, and brand lift."
        />
      </div>

      <div className="mt-12 overflow-hidden">
        <motion.div
          className="flex gap-8 px-6 md:px-12"
          animate={{ x: ['0%', '-5%', '5%', '0%'] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        >
          {[...testimonials, ...testimonials].map((testimonial, index) => (
            <article
              key={`${testimonial.id}-${index}`}
              className="w-[280px] flex-shrink-0 rounded-[2rem] border border-ink/10 bg-mist/80 p-6 shadow-veil backdrop-blur-lg md:w-[360px]"
            >
              <p className="text-sm leading-relaxed text-ink/70">&ldquo;{testimonial.quote}&rdquo;</p>
              <div className="mt-6 border-t border-ink/10 pt-4 text-xs uppercase tracking-[0.35em] text-ink/45">
                <p className="text-ink">{testimonial.author}</p>
                <p className="mt-2">{testimonial.role}</p>
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
