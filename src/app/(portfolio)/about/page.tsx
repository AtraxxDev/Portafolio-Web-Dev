import type { Metadata } from 'next';
import Image from 'next/image';
import { Download } from 'lucide-react';
import { profile } from '@/content/profile';
import { experience } from '@/content/experience';
import { contactEmailUrl } from '@/content/links';
import { ExperienceTimeline } from '@/features/portfolio/components/experience-timeline';
import { ExpertiseSection } from '@/features/portfolio/components/expertise-section';
import {
  bodyLarge,
  heading,
  secondary,
  wrap,
  eyebrow,
  sectionSpace,
} from '@/features/portfolio/components/editorial';
export const metadata: Metadata = {
  title: 'Sobre mí',
  description: profile.seo.description,
};
export default function AboutPage() {
  return (
    <>
      <section
        aria-labelledby="profile-title"
        className={`${wrap} ${sectionSpace} grid gap-6 md:grid-cols-[minmax(0,.9fr)_minmax(0,1.15fr)] md:gap-x-10 lg:gap-x-16`}
      >
        <header
          data-reveal
          className="md:col-start-2 md:row-start-1 md:self-end"
        >
          <p className={`${eyebrow} mb-3 text-accent`}>
            {profile.alias} · Programador generalista
          </p>
          <h1 id="profile-title" className={heading}>
            Sobre mí
          </h1>
        </header>
        <figure
          data-reveal
          className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-xl border border-rule bg-surface md:col-start-1 md:row-span-2 md:row-start-1 md:self-center"
        >
          <Image
            src={profile.photos.about}
            alt={`Retrato de ${profile.name}`}
            fill
            sizes="(min-width: 1200px) 448px, (min-width: 768px) 42vw, (min-width: 528px) 448px, 90vw"
            className="object-cover object-center"
          />
        </figure>
        <div className="min-w-0 md:col-start-2 md:row-start-2">
          <div
            data-reveal
            className={`${bodyLarge} max-w-prose space-y-4 text-muted`}
          >
            <p>{experience.background}</p>
            <p>{experience.specialty}</p>
          </div>
          <ul
            data-reveal
            aria-label="Roles profesionales"
            lang="en"
            className="mt-6 flex flex-wrap gap-x-4 gap-y-2 border-t border-rule pt-4 font-mono text-sm text-ink"
          >
            {profile.roles.map((role) => (
              <li
                key={role}
                className="inline-flex items-center gap-1.5 before:size-1 before:shrink-0 before:rounded-full before:bg-accent"
              >
                {role}
              </li>
            ))}
          </ul>
          <div
            data-reveal
            className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2"
          >
            <a href={profile.cvUrl} download className={secondary}>
              <Download size={16} aria-hidden="true" />
              Descargar CV (PDF)
            </a>
            <a
              href={contactEmailUrl}
              className="min-w-0 text-sm font-medium break-all text-accent decoration-accent underline-offset-4 hover:underline"
            >
              {profile.email}
            </a>
          </div>
        </div>
      </section>
      <ExpertiseSection />
      <ExperienceTimeline />
    </>
  );
}
