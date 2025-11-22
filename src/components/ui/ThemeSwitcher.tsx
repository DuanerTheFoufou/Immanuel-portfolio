import { Moon, Sun, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '@/providers/ThemeProvider';
import { cn } from '@/lib/utils';

export function ThemeSwitcher({ className }: { className?: string }) {
    const { theme, setTheme } = useTheme();

    return (
        <button
            onClick={() => setTheme(theme === 'default' ? 'blade-runner' : 'default')}
            className={cn(
                'relative flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-300',
                theme === 'blade-runner'
                    ? 'bg-ink/10 text-amber hover:bg-ink/20 hover:text-gold'
                    : 'bg-ink/5 text-ink/60 hover:bg-ink/10 hover:text-ink',
                className
            )}
            aria-label="Toggle theme"
        >
            <motion.div
                initial={false}
                animate={{
                    scale: theme === 'default' ? 1 : 0,
                    opacity: theme === 'default' ? 1 : 0,
                }}
                transition={{ duration: 0.2 }}
                className="absolute"
            >
                <Sun size={18} />
            </motion.div>

            <motion.div
                initial={false}
                animate={{
                    scale: theme === 'blade-runner' ? 1 : 0,
                    opacity: theme === 'blade-runner' ? 1 : 0,
                }}
                transition={{ duration: 0.2 }}
                className="absolute"
            >
                <Zap size={18} className="fill-current" />
            </motion.div>
        </button>
    );
}
