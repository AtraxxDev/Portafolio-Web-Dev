import Link from 'next/link';
import { profile } from '@/content/profile';

const navigation = [
  { href: '/', label: 'Inicio' },
  { href: '/projects', label: 'Proyectos' },
  { href: '/about', label: 'Sobre mí' },
  { href: '/contact', label: 'Contacto' },
];

export function SiteHeader() {
  return (
    <header className="border-b border-neutral-200">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-4 sm:px-8">
        <span className="text-lg font-semibold">{profile.alias}</span>
        <nav aria-label="Navegación principal">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
            {navigation.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="underline-offset-4 hover:underline"
                >
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/explore"
                prefetch={false}
                className="underline-offset-4 hover:underline"
              >
                Explorar 3D
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
