'use client';
import { Box, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState, useRef } from 'react';
import { Brand } from './brand';
import {
  secondarySurface,
  wrap,
} from '@/features/portfolio/components/editorial';
const navigation = [
  {
    href: '/#projects',
    label: 'Proyectos',
    page: '/projects',
  },
  { href: '/#about', label: 'Sobre mí', page: '/about' },
  { href: '/#skills', label: 'Especialidades' },
  { href: '/#experience', label: 'Trayectoria' },
  { href: '/#contact', label: 'Contacto', page: '/contact' },
];
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const path = usePathname();

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 64rem)');
    function closeOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) setOpen(false);
    }
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  function dismissMenu() {
    setOpen(false);
    trigger.current?.focus();
  }

  return (
    <header
      className="sticky top-0 z-40 border-b border-rule bg-paper lg:static"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          dismissMenu();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div
        className={`${wrap} flex min-h-18 items-center justify-between gap-x-4`}
      >
        <div onClick={() => setOpen(false)}>
          <Brand />
        </div>
        <button
          id="site-menu-toggle"
          ref={trigger}
          type="button"
          className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-md border border-rule bg-paper motion-safe:transition-colors aria-expanded:border-accent aria-expanded:bg-accent-soft aria-expanded:text-accent lg:hidden"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          aria-controls="site-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? (
            <X size={20} aria-hidden="true" />
          ) : (
            <Menu size={20} aria-hidden="true" />
          )}
        </button>
        <nav
          aria-label="Navegación principal"
          id="site-navigation"
          className={`absolute inset-x-0 top-full z-10 flex max-h-[calc(100dvh-4.5rem)] flex-col gap-1 overflow-y-auto overscroll-contain rounded-b-2xl border-b border-rule bg-surface px-5 py-4 shadow-xl motion-safe:transition-[opacity,translate,visibility] motion-safe:duration-200 sm:px-9 lg:pointer-events-auto lg:visible lg:static lg:max-h-none lg:w-auto lg:flex-row lg:items-center lg:gap-5 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 lg:opacity-100 lg:shadow-none lg:translate-y-0 xl:gap-7 ${open ? 'visible opacity-100' : 'pointer-events-none invisible opacity-0 motion-safe:max-lg:-translate-y-2'}`}
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={
                item.page &&
                (path === item.page || path.startsWith(item.page + '/'))
                  ? 'location'
                  : undefined
              }
              className="relative flex min-h-12 items-center rounded-md px-3 text-base font-semibold text-ink motion-safe:transition-colors hover:bg-accent-soft hover:text-accent focus-visible:text-accent aria-[current]:text-accent after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-accent hover:after:scale-x-100 focus-visible:after:scale-x-100 aria-[current]:after:scale-x-100 motion-safe:after:transition-transform motion-safe:after:duration-300 lg:min-h-10 lg:px-0 lg:text-sm lg:font-medium lg:text-ink lg:after:inset-x-0 lg:hover:bg-transparent"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <button
            type="button"
            disabled
            title="Experiencia en desarrollo"
            className={`mt-3 inline-flex min-h-11 cursor-not-allowed items-center justify-center gap-2 rounded-md px-4 text-sm font-semibold opacity-55 lg:my-1 lg:ml-2 lg:min-h-10 lg:w-fit ${secondarySurface}`}
          >
            <Box size={16} aria-hidden="true" className="hidden lg:block" />
            Explorar 3D · Próximamente
          </button>
        </nav>
      </div>
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={dismissMenu}
        className={`fixed inset-x-0 top-18 bottom-0 z-0 cursor-default bg-paper/75 motion-safe:transition-opacity motion-safe:duration-200 lg:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      />
    </header>
  );
}
