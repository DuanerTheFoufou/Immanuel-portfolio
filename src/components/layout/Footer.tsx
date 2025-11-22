import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { brand } from '@/content/brand';
import { contact } from '@/content/contact';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { formatNumber } from '@/lib/utils';

const currentYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="relative mt-48 border-t border-ink/10 bg-mist/70 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-content flex-col gap-14 px-6 py-20 md:px-12 md:py-24">
        <section className="grid gap-10 rounded-[2.5rem] border border-ink/10 bg-mist/80 p-8 shadow-veil md:grid-cols-[1.2fr_1fr] md:p-14">
          <div className="flex flex-col gap-6">
            <p className="text-sm uppercase tracking-[0.5em] text-ink/50">Let's Collaborate</p>
            <h2 className="font-display text-4xl text-ink md:text-5xl">
              Every frame is intentional.
            </h2>
            <p className="max-w-lg text-base text-ink/60">{contact.availabilityNote}</p>
          </div>

          <div className="flex flex-col gap-6 rounded-2xl border border-ink/10 bg-mist p-6 shadow-veil">
            <div className="flex flex-col gap-2 text-sm uppercase tracking-[0.4em] text-ink/60">
              <span>{contact.location}</span>
              <a className="text-ink" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
              <a className="text-ink/70" href={`tel:${contact.phone}`}>
                {contact.phone}
              </a>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink to="/contact" size="md">
                Let's Collaborate
              </ButtonLink>
              <Link
                to="/work"
                className="inline-flex items-center gap-2 rounded-full border border-ink/10 px-5 py-3 text-xs uppercase tracking-[0.35em] text-ink/60 transition hover:text-ink"
              >
                View Work
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        <div className="grid gap-10 md:grid-cols-[2fr_1fr]">
          <div className="flex flex-col gap-8">
            <div>
              <h3 className="font-display text-2xl text-ink">{brand.name}</h3>
              <p className="text-sm uppercase tracking-[0.4em] text-ink/50">
                {brand.roles.join(' • ')}
              </p>
            </div>

            <div className="flex flex-wrap gap-8 text-sm uppercase tracking-[0.4em] text-ink/50">
              <div>
                <span className="block text-3xl font-semibold text-ink">
                  {formatNumber(brand.socialProof.followers)}+
                </span>
                Followers
              </div>
              <div>
                <span className="block text-3xl font-semibold text-ink">
                  {formatNumber(brand.socialProof.views / 1_000_000)}M+
                </span>
                Views
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-sm uppercase tracking-[0.5em] text-ink/50">Social</h4>
            <ul className="mt-4 flex flex-col gap-4 text-sm text-ink/60">
              {brand.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-3 transition hover:text-ink"
                  >
                    {social.label}
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-6 border-t border-ink/10 pt-6 text-xs uppercase tracking-[0.4em] text-ink/40 md:flex-row">
          <span>Copyright {currentYear} {brand.name}. All rights reserved.</span>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-ink">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-ink">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
