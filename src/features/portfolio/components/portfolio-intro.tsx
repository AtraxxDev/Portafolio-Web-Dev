import { ArrowDown, Box } from 'lucide-react';
import { profile } from '@/content/profile';
import {
  bodyLarge,
  identityHeading,
  primary,
  secondary,
  wrap,
} from './editorial';
import { SocialLinks } from './social-links';
import { HeroTyping } from './hero-typing';
const specialties = [
  ...profile.disciplines.filter(({ id }) => id === 'web'),
  ...profile.disciplines.filter(({ id }) => id !== 'web'),
].map(({ label }) => label);

export function PortfolioIntro() {
  return (
    <section aria-labelledby="intro-title" className="bg-paper">
      <div className={wrap}>
        <div className="grid items-center gap-6 pt-10 sm:pt-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12 lg:pt-16 xl:gap-16">
          <div>
            <p
              data-reveal
              className="font-mono text-sm font-semibold tracking-[.035em] text-ink"
            >
              <span aria-hidden="true" className="text-accent">
                //{' '}
              </span>
              Portafolio personal
            </p>
            <h1
              id="intro-title"
              data-reveal
              className={`${identityHeading} mt-4 mb-4`}
            >
              {profile.name}
              <span aria-hidden="true" className="text-accent">
                .
              </span>
              <span className="mt-2 block font-sans text-xl leading-tight font-semibold tracking-normal text-muted normal-case [word-spacing:normal] sm:text-2xl">
                ({profile.alias})
              </span>
            </h1>
            <p data-reveal lang="en" className="font-mono">
              <span className="block text-lg leading-snug font-bold text-accent sm:text-xl">
                {profile.specialty}
              </span>
              <span className="mt-1.5 block text-base leading-snug text-muted sm:text-lg">
                <HeroTyping phrases={specialties} />
              </span>
            </p>
          </div>
          <div>
            <p data-reveal className={`${bodyLarge} max-w-[52ch] text-muted`}>
              {profile.summary}
            </p>
            <div
              data-reveal
              className="mt-7 flex flex-wrap gap-2.5 max-[374px]:grid"
            >
              <a href="#projects" className={primary}>
                Ver proyectos <ArrowDown size={16} aria-hidden="true" />
              </a>
              <button
                type="button"
                disabled
                title="Experiencia en desarrollo"
                className={`${secondary} cursor-not-allowed opacity-55`}
              >
                <Box size={16} aria-hidden="true" />
                Explorar 3D · Próximamente
              </button>
            </div>
            <div data-reveal className="mt-4">
              <SocialLinks />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
