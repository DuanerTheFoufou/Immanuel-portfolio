import { motion } from 'framer-motion';
import { CountUp } from '@/components/shared/CountUp';
import { brand } from '@/content/brand';
import { EASE_OUT } from '@/lib/motion';

const metrics = [
  { label: 'Followers', value: brand.socialProof.followers, suffix: '+' },
  { label: 'Campaign Views', value: brand.socialProof.views, suffix: '+', format: 'millions' as const },
  { label: 'Average Engagement Lift', value: 280, suffix: '%' },
];

export function SocialProofSection() {
  return (
    <section className="mt-44">
      <div className="mx-auto flex w-full max-w-content flex-col gap-12 rounded-[3rem] border border-ink/10 bg-mist/85 px-6 py-16 shadow-veil md:px-12 md:py-24">
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.5em] text-ink/45">Impact</p>
            <h2 className="mt-4 max-w-xl font-display text-4xl text-ink md:text-5xl">
              Social storytelling designed to convert audiences into advocates.
            </h2>
          </div>
          <p className="max-w-md text-base text-ink/60">
            Campaigns are crafted with retention, shareability, and brand affinity at the core.
            Each metric reflects a documented launch or activation within the last 18 months.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: EASE_OUT, delay: index * 0.08 }}
              className="rounded-3xl border border-ink/10 bg-mist p-8 shadow-veil"
            >
              <p className="text-xs uppercase tracking-[0.45em] text-ink/45">{metric.label}</p>
              <CountUp
                value={metric.format === 'millions' ? metric.value / 1_000_000 : metric.value}
                suffix={metric.format === 'millions' ? 'M+' : metric.suffix}
                className="mt-4 block font-display text-4xl text-ink md:text-5xl"
                decimals={metric.format === 'millions' ? 1 : 0}
              />
              <div className="mt-4 h-px w-full bg-gradient-to-r from-ink/5 via-ink/15 to-ink/5" />
              <p className="mt-4 text-sm text-ink/55">
                Verified results measured across campaign dashboards and platform analytics.
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
