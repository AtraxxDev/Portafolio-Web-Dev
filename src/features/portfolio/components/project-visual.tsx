import Image from 'next/image';
import { withSiteBasePath } from '@/lib/site-path';
import { Fragment } from 'react';
import { ArrowRight, File, FileStack } from 'lucide-react';
import type { Diagram, ProjectCover } from '@/content/projects/model';

function DiagramDrawing({ diagram }: { diagram: Diagram }) {
  const line = 'rounded-sm bg-rule';
  switch (diagram.style) {
    case 'movement':
      return (
        <div className="flex h-full items-end gap-[3%] border-b border-l border-rule px-[4%]">
          {[13, 21, 36, 54, 76, 91, 91, 74, 48, 24, 10].map((height, index) => (
            <span
              key={index}
              style={{ height: height + '%' }}
              className="w-full rounded-t-sm bg-accent/65"
            />
          ))}
        </div>
      );
    case 'arcade':
      return (
        <div className="relative grid h-full grid-cols-7 items-center gap-[5%] border-y border-rule">
          <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-rule" />
          <div className="z-1 aspect-square rotate-45 rounded-sm bg-accent" />
          {[
            'self-start',
            'self-end',
            'self-start',
            'self-end',
            'self-start',
            'self-end',
          ].map((pos, i) => (
            <div
              key={i}
              className={`z-1 h-[34%] rounded-sm border border-rule bg-rule ${pos}`}
            />
          ))}
        </div>
      );
    case 'layout':
      return (
        <div className="grid h-full grid-cols-[1.4fr_1fr] grid-rows-[.3fr_1fr_.45fr] gap-[6%] rounded border border-rule bg-surface p-[4%]">
          <div className="col-span-2 border-b border-rule" />
          <div className="flex flex-col justify-center gap-[15%]">
            <i className="h-[18%] w-4/5 bg-accent/65" />
            <i className="h-[10%] bg-rule" />
          </div>
          <div className="row-span-2 rounded-sm bg-accent-soft" />
          <div className={line} />
        </div>
      );
    case 'calendar':
      return (
        <div className="mx-auto grid h-full w-4/5 grid-cols-7 gap-[4%] rounded border border-rule bg-surface p-[4%]">
          {Array.from({ length: 21 }, (_, i) => (
            <span
              key={i}
              className={i === 9 || i === 10 ? 'rounded-sm bg-accent/75' : line}
            />
          ))}
        </div>
      );
    case 'files':
      return (
        <div className="flex h-full items-center justify-center gap-[8%]">
          <FileStack
            aria-hidden="true"
            className="size-2/5 text-muted"
            strokeWidth={1.1}
          />
          <ArrowRight aria-hidden="true" className="size-1/6 text-accent" />
          <div className="grid h-full w-1/3 grid-rows-3 gap-[6%]">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-[10%]">
                <File className="h-full w-1/4 text-muted" strokeWidth={1.4} />
                <i className="h-[36%] w-3/4 rounded-sm bg-accent/55" />
              </div>
            ))}
          </div>
        </div>
      );
    case 'board':
      return (
        <div className="grid h-full grid-cols-3 gap-[4%]">
          {[3, 2, 1].map((count) => (
            <div
              key={count}
              className="space-y-[12%] rounded border border-rule bg-surface p-[10%]"
            >
              <div className="h-[8%] w-3/5 bg-accent/65" />
              {Array.from({ length: count }, (_, i) => (
                <div key={i} className="h-[14%] rounded-sm bg-accent-soft" />
              ))}
            </div>
          ))}
        </div>
      );
    case 'flow':
      return (
        <div className="flex h-full items-center justify-center gap-[2%]">
          {diagram.labels.map((label, i) => (
            <Fragment key={label}>
              {i > 0 && (
                <ArrowRight
                  aria-hidden="true"
                  className="h-auto w-[4%] shrink-0 text-muted"
                />
              )}
              <span className="min-w-0 flex-1 rounded border border-accent/50 bg-surface py-[3%] text-center font-mono text-[min(2.3cqw,.875rem)] text-ink">
                {label}
              </span>
            </Fragment>
          ))}
        </div>
      );
  }
}

export function ProjectVisual({
  visual,
  sizes,
  contain = false,
  thumbnail = false,
}: {
  visual?: ProjectCover;
  sizes: string;
  contain?: boolean;
  thumbnail?: boolean;
}) {
  if (!visual)
    return (
      <div className="grid size-full place-items-center bg-paper text-sm text-muted">
        Vista previa pendiente
      </div>
    );
  if (visual.kind !== 'diagram')
    return (
      <Image
        src={
          typeof visual.src === 'string'
            ? withSiteBasePath(visual.src)
            : visual.src
        }
        alt={thumbnail ? '' : visual.alt}
        fill
        sizes={sizes}
        unoptimized={visual.kind === 'gif'}
        className={contain ? 'object-contain' : 'object-cover'}
      />
    );
  return (
    <div
      role="img"
      aria-label={`${visual.caption}. ${visual.labels.join(', ')}.`}
      className="@container flex size-full flex-col items-center justify-center gap-[6%] overflow-hidden bg-accent-soft/65 bg-[radial-gradient(var(--color-rule)_1px,transparent_1px)] bg-size-[16px_16px]"
    >
      <div
        aria-hidden="true"
        className={
          visual.style === 'flow'
            ? 'h-[48%] w-[90%] max-w-lg'
            : 'h-[48%] w-[68%] max-w-96'
        }
      >
        <DiagramDrawing diagram={visual} />
      </div>
      {!thumbnail && visual.style !== 'flow' && (
        <div
          aria-hidden="true"
          className="flex w-[82%] max-w-lg justify-around gap-1 font-mono text-[clamp(.6rem,2.6cqw,.84rem)] text-muted"
        >
          {visual.labels.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
      )}
    </div>
  );
}
