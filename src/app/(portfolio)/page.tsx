import Image from 'next/image';
import Link from 'next/link';
import { experience } from '@/content/experience';
import { contactEmailUrl } from '@/content/links';
import { profile } from '@/content/profile';
import { ProjectList } from '@/features/portfolio/components/project-list';
import { SkillGroups } from '@/features/portfolio/components/skill-groups';

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-5 py-10 sm:px-8 sm:py-14">
      <section
        id="home"
        aria-labelledby="home-title"
        className="flex flex-wrap items-start gap-5 sm:gap-8"
      >
        <Image
          src={profile.photos.hero}
          alt={`Retrato de ${profile.name}`}
          sizes="(min-width: 40rem) 9rem, 6rem"
          className="aspect-square w-24 rounded-lg object-cover sm:w-36"
        />
        <div className="min-w-0 flex-1 basis-56 space-y-4">
          <h1 id="home-title" className="text-3xl font-semibold sm:text-4xl">
            {profile.greeting}
          </h1>
          <p className="max-w-2xl text-neutral-700">{profile.intro}</p>
          <Link
            href="/explore"
            prefetch={false}
            className="inline-block font-medium underline underline-offset-4"
          >
            Abrir la demostración 3D
          </Link>
        </div>
      </section>

      <section
        id="projects"
        aria-labelledby="projects-title"
        className="space-y-4"
      >
        <h2 id="projects-title" className="text-xl font-semibold">
          Proyectos
        </h2>
        <ProjectList />
      </section>

      <section id="about" aria-labelledby="about-title" className="space-y-3">
        <h2 id="about-title" className="text-xl font-semibold">
          Sobre mí
        </h2>
        <p className="max-w-2xl text-neutral-700">{experience.background}</p>
        <Link
          href="/about"
          className="inline-block font-medium underline underline-offset-4"
        >
          Consultar mi perfil y CV
        </Link>
      </section>

      <section id="skills" aria-labelledby="skills-title" className="space-y-3">
        <h2 id="skills-title" className="text-xl font-semibold">
          Habilidades
        </h2>
        <SkillGroups />
      </section>

      <section
        id="contact"
        aria-labelledby="contact-title"
        className="space-y-3"
      >
        <h2 id="contact-title" className="text-xl font-semibold">
          Contacto
        </h2>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <a
            href={contactEmailUrl}
            className="wrap-anywhere underline underline-offset-4"
          >
            {profile.email}
          </a>
          <Link href="/contact" className="underline underline-offset-4">
            Más formas de contacto
          </Link>
        </div>
      </section>
    </div>
  );
}
