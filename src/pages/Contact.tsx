import { PageMeta } from '@/components/shared/PageMeta';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { ContactForm } from '@/components/sections/contact/ContactForm';
import { contact } from '@/content/contact';

export function Contact() {
  return (
    <>
      <PageMeta
        title="Contact"
        description="Tell Immanuel about your project and start a cinematic collaboration today."
      />
      <section className="mx-auto w-full max-w-content px-6 pt-24 md:px-12 md:pt-40">
        <SectionHeading
          eyebrow="Contact"
          title="Tell me about your project."
          description="Share scope, deliverables, references, or timelines. I respond within 48 hours with next steps and availability."
        />
        <div className="mt-12 grid gap-12 md:grid-cols-[1.1fr_0.9fr]">
          <ContactForm />
          <aside className="flex flex-col gap-8 rounded-[3rem] border border-ink/10 bg-mist/85 p-10 text-sm uppercase tracking-[0.35em] text-ink/50 shadow-veil">
            <div>
              <p>Direct Lines</p>
              <div className="mt-3 flex flex-col gap-2 text-ink">
                <a href={`mailto:${contact.email}`} className="hover:text-ink/70">
                  {contact.email}
                </a>
                <a href={`tel:${contact.phone}`} className="hover:text-ink">
                  {contact.phone}
                </a>
              </div>
            </div>
            <div>
              <p>Location</p>
              <p className="mt-3 text-ink/60">{contact.location}</p>
            </div>
            <div>
              <p>Availability</p>
              <p className="mt-3 text-ink/60">{contact.availabilityNote}</p>
            </div>
            <div>
              <p>Social</p>
              <ul className="mt-3 space-y-2 text-ink/60">
                <li>
                  <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="transition hover:text-ink">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="https://www.tiktok.com" target="_blank" rel="noreferrer" className="transition hover:text-ink">
                    TikTok
                  </a>
                </li>
                <li>
                  <a href="https://www.youtube.com" target="_blank" rel="noreferrer" className="transition hover:text-ink">
                    YouTube
                  </a>
                </li>
                <li>
                  <a href="https://www.behance.net" target="_blank" rel="noreferrer" className="transition hover:text-ink">
                    Behance
                  </a>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
