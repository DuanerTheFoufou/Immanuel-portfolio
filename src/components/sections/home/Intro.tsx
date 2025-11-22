import { motion } from 'framer-motion';
import { brand } from '@/content/brand';
import { EASE_OUT } from '@/lib/motion';

export function IntroSection() {
  return (
    <section className="mt-28">
      <div className="mx-auto flex w-full max-w-content flex-col gap-16 px-6 md:flex-row md:px-12">
        <div className="md:w-1/3">
          <p className="text-sm uppercase tracking-[0.5em] text-ink/45">Philosophy</p>
        </div>
        <motion.ul
          className="flex flex-col gap-10 md:w-2/3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.15 },
            },
          }}
        >
          {brand.statements.map((statement) => (
            <motion.li
              key={statement}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.6, ease: EASE_OUT }}
              className="border-l-4 border-amber/30 pl-6 text-xl leading-relaxed text-ink/70"
            >
              {statement}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
