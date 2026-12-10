import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { PortfolioMain } from '@/components/layout/portfolio-main';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
const archivo = localFont({
  src: '../../assets/fonts/Archivo-Regular.ttf',
  variable: '--archivo',
  display: 'swap',
});
const formula = localFont({
  src: '../../assets/fonts/FormulaCondensed-Bold.otf',
  weight: '700',
  variable: '--formula',
  display: 'swap',
});
export default function PortfolioLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <div
      id="top"
      className={`${archivo.variable} ${formula.variable} flex min-h-dvh flex-col bg-paper font-sans text-ink selection:bg-accent selection:text-paper [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-4 [&_:focus-visible]:outline-accent`}
    >
      <a
        href="#main-content"
        className="sr-only z-50 rounded-md bg-accent px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Saltar al contenido
      </a>
      <SiteHeader />
      <PortfolioMain>{children}</PortfolioMain>
      <SiteFooter />
    </div>
  );
}
