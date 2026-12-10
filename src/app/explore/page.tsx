import type { Metadata } from 'next';
import Link from 'next/link';

import { ExplorationViewport } from '@/features/exploration/components/exploration-viewport';

export const metadata: Metadata = {
  title: 'Exploración 3D',
  description: 'Prueba técnica de la vista isométrica de AtraxxDev.',
};

export default function ExplorePage() {
  return (
    <main
      aria-labelledby="exploration-title"
      className="isolate bg-neutral-100 text-neutral-950 [color-scheme:light]"
      style={{ position: 'fixed', inset: 0, overflow: 'hidden' }}
    >
      <h1 id="exploration-title" className="sr-only">
        Exploración 3D
      </h1>
      <div style={{ position: 'absolute', inset: 0 }}>
        <ExplorationViewport />
      </div>
      <noscript>
        <p className="absolute inset-0 z-10 grid place-items-center bg-neutral-100 px-4 text-center">
          Activa JavaScript para cargar la escena 3D.
        </p>
      </noscript>
      <Link
        href="/"
        className="inline-flex min-h-11 items-center rounded-md bg-white px-4 text-sm font-medium text-neutral-950 shadow-sm ring-1 ring-neutral-950/15 transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-4"
        style={{
          position: 'absolute',
          insetBlockStart: 'max(1rem, env(safe-area-inset-top))',
          insetInlineStart: 'max(1rem, env(safe-area-inset-left))',
          zIndex: 20,
        }}
      >
        Volver al portafolio
      </Link>
    </main>
  );
}
