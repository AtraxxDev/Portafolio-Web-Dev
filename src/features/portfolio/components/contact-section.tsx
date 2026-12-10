import { Mail } from 'lucide-react';
import { contactEmail, contactEmailUrl } from '@/content/links';
import { profile } from '@/content/profile';
import { ContactForm } from './contact-form';
import { SocialLinks } from './social-links';
import {
  bodyLarge,
  bodySmall,
  heading,
  SectionHeading,
  sectionHeadingGap,
  sectionSpace,
  subheading,
  wrap,
} from './editorial';
export function ContactSection({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const SocialTitle = standalone ? 'h2' : 'h3';
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="border-t border-rule bg-paper-alt"
    >
      <div
        className={`${wrap} ${sectionSpace} grid gap-8 lg:grid-cols-[1fr_1.55fr] lg:gap-16`}
      >
        <div>
          {standalone ? (
            <h1 id="contact-title" data-reveal className={heading}>
              Contacto
            </h1>
          ) : (
            <SectionHeading id="contact-title">Contacto</SectionHeading>
          )}
          <p
            data-reveal
            className={`${sectionHeadingGap} ${bodyLarge} max-w-md text-muted`}
          >
            {profile.contactIntro}
          </p>
          <a
            data-reveal
            href={contactEmailUrl}
            className="mt-3 inline-flex min-h-10 items-center gap-2.5 py-2 font-semibold text-ink decoration-accent underline-offset-4 hover:underline hover:text-accent"
          >
            <Mail
              size={17}
              strokeWidth={1.75}
              className="shrink-0"
              aria-hidden="true"
            />
            <span className="wrap-anywhere">{contactEmail}</span>
          </a>
          <p data-reveal className={`${bodySmall} mt-5 max-w-sm text-muted`}>
            Al pulsar Enviar, se abre un borrador en el canal que elegiste.
            Puedes revisar el mensaje y enviarlo desde tu aplicación.
          </p>
          <div data-reveal className="mt-7 border-t border-rule pt-5">
            <SocialTitle className={`${subheading} mb-3`}>
              Perfiles y redes
            </SocialTitle>
            <SocialLinks all />
          </div>
        </div>
        <div data-reveal>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
