'use client';

import { useId, useRef, useState } from 'react';
import { X } from 'lucide-react';
import type { ProjectCover } from '@/content/projects/model';
import { bodySmall, caseSectionHeading } from './editorial';
import { ProjectVisual } from './project-visual';

export function ScreenshotGallery({
  screenshots,
  title,
  description,
}: {
  screenshots: ProjectCover[];
  title?: string;
  description?: string;
}) {
  const [selected, setSelected] = useState<ProjectCover | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const headingId = useId();

  return (
    <section aria-labelledby={headingId}>
      <h2
        data-reveal
        id={headingId}
        lang={title ? undefined : 'en'}
        className={caseSectionHeading}
      >
        {title ?? 'Screenshots'}
      </h2>
      {description && (
        <p
          data-reveal
          className={`${bodySmall} mt-2 max-w-prose text-muted sm:text-base`}
        >
          {description}
        </p>
      )}
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
        {screenshots.map((visual) => (
          <button
            data-reveal
            key={visual.caption}
            type="button"
            aria-haspopup="dialog"
            aria-label={`Ampliar imagen. ${visual.caption}`}
            onClick={(event) => {
              trigger.current = event.currentTarget;
              setSelected(visual);
              dialog.current?.showModal();
            }}
            className="group relative block aspect-video w-full min-w-0 cursor-zoom-in overflow-hidden rounded-lg border border-rule bg-surface motion-safe:transition-colors hover:border-accent"
          >
            <span className="absolute inset-0 motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.04] motion-safe:group-focus-visible:scale-[1.04]">
              <ProjectVisual
                visual={visual}
                contain={
                  visual.kind !== 'diagram' &&
                  typeof visual.src !== 'string' &&
                  visual.src.height > visual.src.width
                }
                sizes="(min-width: 1280px) 334px, (min-width: 640px) 31vw, 46vw"
                thumbnail
              />
            </span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        data-screenshot-viewer
        aria-label="Visor de imágenes"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onClose={() => {
          setSelected(null);
          trigger.current?.focus({ preventScroll: true });
        }}
        className="fixed inset-0 m-auto w-[calc(100%-1.5rem)] max-w-6xl overflow-auto rounded-xl border border-rule bg-surface text-ink shadow-xl motion-safe:transition-opacity motion-safe:duration-200 motion-safe:starting:opacity-0 backdrop:bg-paper/85"
      >
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          aria-label="Cerrar visor"
          className="absolute top-2 right-2 z-10 grid size-11 cursor-pointer place-items-center rounded-full bg-surface/95 text-ink motion-safe:transition-colors hover:bg-accent-soft"
        >
          <X size={20} aria-hidden="true" />
        </button>
        {selected && (
          <div className="relative aspect-video max-h-[70dvh] w-full bg-paper">
            <ProjectVisual
              visual={selected}
              sizes="(min-width: 1200px) 1152px, 96vw"
              contain
            />
          </div>
        )}
      </dialog>
    </section>
  );
}
