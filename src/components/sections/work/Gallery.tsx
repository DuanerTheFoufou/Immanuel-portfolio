import { useMemo, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { photographyCategories, photographyProjects } from '@/content/photography';
import { useParallaxTilt } from '@/hooks/useParallaxTilt';
import { cn } from '@/lib/utils';
import { EASE_OUT } from '@/lib/motion';

type GalleryProps = {
  onSelect: (id: string) => void;
};

const filters = ['All', ...photographyCategories] as const;

export function Gallery({ onSelect }: GalleryProps) {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>('All');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return photographyProjects;
    return photographyProjects.filter((project) =>
      project.categories.includes(activeFilter),
    );
  }, [activeFilter]);

  const handleSelect = useCallback(
    (id: string) => {
      onSelect(id);
    },
    [onSelect],
  );

  return (
    <div className="mt-12">
      <div className="flex flex-wrap items-center gap-3">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActiveFilter(filter)}
            aria-pressed={activeFilter === filter}
            className={cn(
              'rounded-full border px-5 py-2 text-xs uppercase tracking-[0.35em] transition',
              activeFilter === filter
                ? 'border-amber/60 bg-amber/30 text-ink'
                : 'border-ink/10 bg-mist/70 text-ink/55 hover:border-ink/20 hover:text-ink',
            )}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="mt-10 columns-1 gap-6 space-y-6 md:columns-2 lg:columns-3">
        <AnimatePresence initial={false}>
          {filteredProjects.map((project) => {
            const { ref, bind, motionStyle } = useParallaxTilt({ maxAngle: 6 });
            return (
              <motion.button
                key={project.id}
                layout
                type="button"
                onClick={() => handleSelect(project.id)}
                className="group relative block w-full overflow-hidden rounded-[2.5rem] border border-ink/10 bg-transparent transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber/40"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
                data-cursor="magnetic"
              >
                <div
                  ref={ref}
                  {...bind}
                  className={cn(
                    'relative overflow-hidden rounded-[2.5rem] border border-ink/10 bg-[radial-gradient(circle_at_top,_rgba(228,201,149,0.35),_rgba(247,245,240,0.92))]',
                    project.orientation === 'portrait' ? 'h-[520px]' : 'h-[360px]',
                  )}
                  style={{
                    backgroundImage: `url(${project.thumbnail})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                >
                  <motion.div
                    style={motionStyle}
                    className="absolute inset-0"
                  >
                    <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/20 via-ink/10 to-transparent" />
                    </div>
                  </motion.div>
                  <div className="absolute inset-0 flex flex-col justify-between p-6">
                    <div className="flex justify-between text-xs uppercase tracking-[0.35em] text-ink/45">
                      <span>{project.categories.join(' / ')}</span>
                      <span>{project.location}</span>
                    </div>
                    <div>
                      <h3 className="font-display text-2xl text-ink">{project.title}</h3>
                      <p className="mt-3 text-sm text-ink/60">{project.description}</p>
                    </div>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
