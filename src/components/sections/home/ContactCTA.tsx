import { Link } from 'react-router-dom';
import { contact } from '@/content/contact';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Magnetic } from '@/components/interactive/Magnetic';

export function ContactCTASection() {
  return (
    <section className="mt-48">
      <div className="mx-auto w-full max-w-content px-6 md:px-12">
        <div className="overflow-hidden rounded-[3rem] border border-ink/10 bg-mist/85 p-12 shadow-veil md:p-16">
          <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <p className="text-sm uppercase tracking-[0.5em] text-ink/45">Collaborate</p>
              <h2 className="mt-4 font-display text-4xl text-ink md:text-5xl">
                Tell me about your project.
              </h2>
              <p className="mt-4 text-base text-ink/60">
                Share timelines, brand goals, or references. I’ll craft a tailored direction map
                and align on next steps within 48 hours.
              </p>
            </div>
            <div className="flex flex-col gap-4 text-sm uppercase tracking-[0.3em] text-ink/50">
              <a href={`mailto:${contact.email}`} className="text-ink hover:text-ink/70">
                {contact.email}
              </a>
              <a href={`tel:${contact.phone}`} className="hover:text-ink">
                {contact.phone}
              </a>
              <span>{contact.location}</span>
              <Magnetic>
                <ButtonLink to="/contact" size="lg">
                  Let's Collaborate
                </ButtonLink>
              </Magnetic>
              <Link
                to="/contact"
                className="text-xs font-medium uppercase tracking-[0.4em] text-ink/40 hover:text-ink"
              >
                Open contact form
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
