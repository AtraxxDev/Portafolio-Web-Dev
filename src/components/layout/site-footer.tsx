import { ArrowUp } from 'lucide-react';
import Link from 'next/link';
import { Brand } from './brand';
import { profile } from '@/content/profile';
import { wrap } from '@/features/portfolio/components/editorial';
export function SiteFooter() {
  return (
    <footer className="border-t border-rule bg-paper-alt">
      <div
        className={`${wrap} flex flex-wrap items-center justify-between gap-5 py-8`}
      >
        <Brand />
        <nav
          aria-label="Secciones de la portada"
          className="flex flex-wrap gap-x-5 text-sm font-medium text-muted"
        >
          <Link
            href="/#projects"
            className="py-2 decoration-accent underline-offset-4 hover:text-accent hover:underline"
          >
            Todos los proyectos
          </Link>
          <Link
            href="/#about"
            className="py-2 decoration-accent underline-offset-4 hover:text-accent hover:underline"
          >
            Sobre mí
          </Link>
          <Link
            href="/#contact"
            className="py-2 decoration-accent underline-offset-4 hover:text-accent hover:underline"
          >
            Contacto y redes
          </Link>
        </nav>
        <p className="text-sm text-muted">
          © {profile.copyrightYear} {profile.name}
        </p>
        <a
          href="#top"
          className="inline-flex items-center gap-2 py-2 text-sm font-medium text-muted decoration-accent underline-offset-4 hover:text-accent hover:underline"
        >
          Volver arriba
          <ArrowUp size={15} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
