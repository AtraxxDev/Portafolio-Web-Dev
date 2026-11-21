import type { Metadata } from 'next';
import Image from 'next/image';
import { experience } from '@/content/experience';
import { contactEmailUrl } from '@/content/links';
import { profile } from '@/content/profile';
import { SkillGroups } from '@/features/portfolio/components/skill-groups';

export const metadata: Metadata = {
  title: 'Sobre mí',
  description: profile.seo.description,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-5 py-10 sm:px-8 sm:py-14">
      <h1 className="text-3xl font-semibold sm:text-4xl">Sobre mí</h1>
      <div className="grid gap-6 md:grid-cols-[18rem_minmax(0,1fr)] md:gap-8">
        <Image
          src={profile.photos.about}
          alt={`Retrato de ${profile.name}`}
          sizes="(max-width: 22rem) calc(100vw - 2.5rem), 18rem"
          className="h-auto w-full max-w-72 rounded-lg"
        />
        <div className="space-y-4">
          <p className="text-neutral-700">{experience.background}</p>
          <p className="text-neutral-700">{experience.specialty}</p>
          <dl className="grid gap-3 sm:grid-cols-2">
            <div>
              <dt className="font-medium">Nombre</dt>
              <dd>{profile.name}</dd>
            </div>
            <div>
              <dt className="font-medium">País</dt>
              <dd>{profile.country}</dd>
            </div>
            <div>
              <dt className="font-medium">Edad</dt>
              <dd>{profile.age}</dd>
            </div>
            <div>
              <dt className="font-medium">Correo</dt>
              <dd>
                <a
                  href={contactEmailUrl}
                  className="wrap-anywhere underline underline-offset-4"
                >
                  {profile.email}
                </a>
              </dd>
            </div>
          </dl>
          <a
            href={profile.cvUrl}
            download
            className="inline-block font-medium underline underline-offset-4"
          >
            Descargar CV (PDF)
          </a>
        </div>
      </div>

      <section aria-labelledby="roles-title" className="space-y-3">
        <h2 id="roles-title" className="text-xl font-semibold">
          Áreas de trabajo
        </h2>
        <ul
          lang="en"
          className="flex flex-wrap gap-x-4 gap-y-2 text-neutral-700"
        >
          {profile.roles.map((role) => (
            <li key={role}>{role}</li>
          ))}
        </ul>
      </section>

      <section id="skills" aria-labelledby="skills-title" className="space-y-3">
        <h2 id="skills-title" className="text-xl font-semibold">
          Habilidades
        </h2>
        <SkillGroups />
      </section>
    </div>
  );
}
