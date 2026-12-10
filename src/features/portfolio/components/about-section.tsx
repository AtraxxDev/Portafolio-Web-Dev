import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Download } from 'lucide-react';
import { profile } from '@/content/profile';
import {
  bodyLarge,
  primary,
  secondary,
  SectionHeading,
  sectionHeadingGap,
  sectionSpace,
  wrap,
} from './editorial';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="border-y border-rule bg-paper-alt"
    >
      <div
        className={`${wrap} ${sectionSpace} grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16`}
      >
        <figure
          data-reveal
          className="group relative aspect-[5/4] w-full max-w-sm overflow-hidden rounded-xl border border-rule bg-surface md:aspect-square"
        >
          <Image
            src={profile.photos.about}
            alt="Retrato de Elliot Reyes"
            fill
            sizes="(min-width: 1024px) 380px, (min-width: 768px) 36vw, (min-width: 430px) 384px, 90vw"
            className="object-cover object-center motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]"
          />
        </figure>
        <div>
          <SectionHeading id="about-title">Sobre mí</SectionHeading>
          <div
            className={`${sectionHeadingGap} ${bodyLarge} max-w-xl space-y-4 text-muted`}
          >
            {profile.about.map((paragraph) => (
              <p data-reveal key={paragraph}>
                {paragraph}
              </p>
            ))}
          </div>
          <div data-reveal className="mt-6 flex flex-wrap gap-3">
            <Link href="/about" className={primary}>
              Perfil completo <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <a href={profile.cvUrl} download className={secondary}>
              <Download size={16} aria-hidden="true" />
              Descargar CV (PDF)
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
