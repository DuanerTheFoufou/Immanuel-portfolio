import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { photographyProjects } from '@/content/photography';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { useParallaxTilt } from '@/hooks/useParallaxTilt';
import { Magnetic } from '@/components/interactive/Magnetic';
import { EASE_OUT } from '@/lib/motion';

export function PhotographyPreviewSection() {
  const featuredProjects = useMemo(() => photographyProjects.slice(0, 3), []);

  return (
    <section className="mt-40">
      <div className="mx-auto w-full max-w-content px-6 md:px-12">
        <SectionHeading
          eyebrow="Photography"
          title="Cinematic stills engineered for resonance."
          description="Portraits, editorials, and product stories that capture identity with cinematic precision."
        />

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {featuredProjects.map((project, index) => {
            const { ref, bind, motionStyle } = useParallaxTilt({ maxAngle: 8 });
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.6, ease: EASE_OUT, delay: index * 0.08 }}
                className="group relative overflow-hidden rounded-[2.5rem] border border-ink/10 bg-mist/80 p-4 shadow-veil backdrop-blur-sm"
              >
                <div
                  ref={ref}
                  {...bind}
                  className="relative overflow-hidden rounded-[2rem] border border-ink/10 bg-mist"
                >
                  <motion.div
                    style={motionStyle}
                    className="h-[420px] w-full bg-[radial-gradient(circle_at_top,_rgba(228,201,149,0.35),_rgba(247,245,240,0.92))]"
                    data-cursor="magnetic"
                  >
                    <div className="absolute inset-0 flex items-end justify-between p-6">
                      <div>
                        <p className="text-xs uppercase tracking-[0.35em] text-ink/50">
                          {project.categories.join(' / ')}
                        </p>
                        <h3 className="mt-4 font-display text-2xl text-ink">{project.title}</h3>
                      </div>
                      <span className="text-xs uppercase tracking-[0.3em] text-ink/40">
                        {project.location}
                      </span>
                    </div>
                  </motion.div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-10 flex justify-end">
          <Magnetic>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 rounded-full border border-ink/10 px-6 py-3 text-xs uppercase tracking-[0.3em] text-ink/60 transition hover:border-ink/20 hover:text-ink"
            >
              Explore photography
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
