import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { brand } from '@/content/brand';
import { useScrollDirection } from '@/hooks/useScrollDirection';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Magnetic } from '@/components/interactive/Magnetic';
import { cn } from '@/lib/utils';
import { EASE_OUT } from '@/lib/motion';
import { ThemeSwitcher } from '@/components/ui/ThemeSwitcher';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const direction = useScrollDirection({ threshold: 12 });

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const baseClasses =
    'fixed left-0 right-0 top-0 z-50 flex items-center justify-center px-4 py-6 transition-transform duration-500';
  const isHidden = direction === 'down' && !isOpen;

  return (
    <>
      <motion.header
        className={cn(baseClasses)}
        animate={{ translateY: isHidden ? '-120%' : 0 }}
      >
        <div className="relative flex w-full max-w-content items-center justify-between rounded-full border border-ink/5 bg-mist/90 px-8 py-5 shadow-veil backdrop-blur-xl transition-colors duration-500">
          <Link
            to="/"
            className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.4em] text-ink/70 transition hover:text-ink"
            aria-label="Immanuel home"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-amber/30 text-ink">
              <span className="text-xs font-bold tracking-[0.35em]">IM</span>
              <span className="absolute inset-0 rounded-full border border-amber/40" />
            </span>
            <span>Immanuel</span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {brand.navigation.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  cn(
                    'relative text-xs uppercase tracking-[0.3em] text-ink/50 transition-colors duration-300 hover:text-ink',
                    isActive && 'text-ink',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    <AnimatePresence>
                      {isActive && (
                        <motion.span
                          layoutId="nav-underline"
                          className="absolute -bottom-2 left-0 right-0 h-[2px] rounded-full bg-amber"
                          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                        />
                      )}
                    </AnimatePresence>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <ThemeSwitcher />
            <Magnetic>
              <ButtonLink to="/contact" size="lg">
                Hire Me
              </ButtonLink>
            </Magnetic>
          </div>

          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/10 bg-mist text-ink transition hover:border-ink/20 md:hidden"
            onClick={() => setIsOpen((prev) => !prev)}
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            id="mobile-nav"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
            className="fixed inset-x-0 top-24 z-40 mx-4 rounded-3xl border border-ink/10 bg-mist/95 p-6 shadow-veil backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-4">
              {brand.navigation.map((item) => (
                <li key={item.href}>
                  <NavLink
                    to={item.href}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center justify-between rounded-2xl border border-ink/5 px-4 py-4 text-sm uppercase tracking-[0.4em]',
                        'transition-all duration-300',
                        isActive
                          ? 'bg-amber/20 text-ink'
                          : 'text-ink/60 hover:bg-parchment/80 hover:text-ink',
                      )
                    }
                  >
                    {item.label}
                    <ArrowUpRight size={16} className="opacity-60 text-ink/50" />
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col gap-3">
              <div className="flex items-center justify-between px-2">
                <span className="text-xs font-medium uppercase tracking-widest text-ink/50">Appearance</span>
                <ThemeSwitcher />
              </div>
              <Link
                to="/contact"
                className="flex items-center justify-center gap-2 rounded-full border border-amber/40 bg-amber/30 px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-ink hover:bg-amber/40"
              >
                Let's Collaborate
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
