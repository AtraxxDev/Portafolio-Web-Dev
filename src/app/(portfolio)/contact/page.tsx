import type { Metadata } from 'next';
import { contactEmailUrl, socialLabels, socialLinks } from '@/content/links';
import { profile } from '@/content/profile';

export const metadata: Metadata = {
  title: 'Contacto',
  description: 'Correo y perfiles profesionales de Elliot Reyes.',
};

const platforms = Object.keys(socialLinks) as (keyof typeof socialLinks)[];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6 px-5 py-10 sm:px-8 sm:py-14">
      <h1 className="text-3xl font-semibold sm:text-4xl">Contacto</h1>
      <p className="max-w-2xl text-neutral-700">{profile.contactIntro}</p>
      <a
        href={contactEmailUrl}
        className="inline-block font-medium wrap-anywhere underline underline-offset-4"
      >
        {profile.email}
      </a>
      <section aria-labelledby="profiles-title" className="space-y-3">
        <h2 id="profiles-title" className="text-xl font-semibold">
          Perfiles y redes
        </h2>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {platforms.map((platform) => (
            <li key={platform}>
              <a
                href={socialLinks[platform]}
                className="underline underline-offset-4"
              >
                {socialLabels[platform]}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
