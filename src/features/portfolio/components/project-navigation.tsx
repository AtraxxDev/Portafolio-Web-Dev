import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { projectTypes, type Project } from '@/content/projects/model';
import {
  cardHeading,
  caseSectionHeading,
  secondary,
  tertiary,
} from './editorial';
import { ProjectBadges } from './project-badges';
import { ProjectVisual } from './project-visual';

export type ProjectTeaser = Pick<
  Project,
  | 'slug'
  | 'title'
  | 'cover'
  | 'category'
  | 'organization'
  | 'platform'
  | 'contentStatus'
  | 'release'
  | 'status'
  | 'projectType'
  | 'role'
  | 'scope'
  | 'technologies'
>;

function ProjectPreview({
  project,
  direction,
}: {
  project: ProjectTeaser;
  direction?: 'prev' | 'next';
}) {
  const Icon =
    direction === 'prev'
      ? ArrowLeft
      : direction === 'next'
        ? ArrowRight
        : ArrowUpRight;
  const caption =
    project.role ?? project.scope ?? projectTypes[project.projectType];
  return (
    <Link
      data-reveal
      href={`/projects/${project.slug}`}
      rel={direction}
      className={`group relative isolate flex w-full min-w-0 flex-col justify-between gap-6 overflow-hidden rounded-lg border border-rule bg-surface p-4 text-ink motion-safe:transition-colors hover:border-accent sm:p-5 ${direction ? 'min-h-44 sm:min-h-52 lg:min-h-56' : 'aspect-[1.55] min-h-64 lg:min-h-72'} ${direction === 'next' ? 'sm:col-start-2' : ''}`}
    >
      {project.cover && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute inset-0 motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035] motion-safe:group-focus-visible:scale-[1.035]">
            <ProjectVisual
              visual={project.cover}
              sizes="(min-width: 1280px) 580px, (min-width: 640px) 46vw, 92vw"
              thumbnail
            />
          </div>
          <div className="absolute inset-0 bg-linear-to-t from-paper via-paper/70 via-42% to-paper/10" />
        </div>
      )}
      <ProjectBadges project={project} />
      {direction ? (
        <div
          className={`flex items-end gap-3 ${direction === 'next' ? 'flex-row-reverse text-right' : ''}`}
        >
          <Icon
            size={22}
            aria-hidden="true"
            className="mb-1 shrink-0 motion-safe:transition-colors group-hover:text-accent group-focus-visible:text-accent"
          />
          <div className="min-w-0">
            <p className="mb-1 text-sm font-medium text-muted">
              {direction === 'prev'
                ? 'Proyecto anterior'
                : 'Proyecto siguiente'}
            </p>
            <p className="font-display text-3xl leading-tight font-bold tracking-wide wrap-anywhere lg:text-4xl">
              {project.title}
            </p>
          </div>
        </div>
      ) : (
        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0">
            <h3 className={cardHeading}>{project.title}</h3>
            <p className="mt-1 text-sm leading-snug text-muted">{caption}</p>
            {project.technologies.length > 0 && (
              <div className="grid grid-rows-[1fr] motion-safe:transition-[grid-template-rows,opacity,translate] motion-safe:duration-400 motion-safe:ease-out [@media(hover:hover)]:grid-rows-[0fr] [@media(hover:hover)]:opacity-0 motion-safe:[@media(hover:hover)]:translate-y-2 group-hover:grid-rows-[1fr] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:grid-rows-[1fr] group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                <div className="overflow-hidden">
                  <p className="pt-2 text-sm leading-snug wrap-anywhere text-muted">
                    {project.technologies.join(' · ')}
                  </p>
                </div>
              </div>
            )}
          </div>
          <span className="grid size-9 shrink-0 place-items-center rounded-sm border border-rule bg-surface/90 text-ink motion-safe:transition-colors group-hover:border-accent group-hover:bg-accent-soft group-hover:text-accent group-focus-visible:border-accent group-focus-visible:bg-accent-soft group-focus-visible:text-accent">
            <Icon size={18} aria-hidden="true" />
          </span>
        </div>
      )}
    </Link>
  );
}

export function ProjectNavigation({
  previous,
  next,
  related,
}: {
  previous?: ProjectTeaser;
  next?: ProjectTeaser;
  related: ProjectTeaser[];
}) {
  return (
    <div className="mt-10 border-t border-rule pt-5 sm:mt-12 sm:pt-6">
      <nav aria-label="Recorrer proyectos">
        <Link data-reveal href="/#projects" className={secondary}>
          <ArrowLeft size={16} aria-hidden="true" />
          Volver a proyectos seleccionados
        </Link>
        {(previous || next) && (
          <div className="mt-4 grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
            {previous && <ProjectPreview project={previous} direction="prev" />}
            {next && <ProjectPreview project={next} direction="next" />}
          </div>
        )}
      </nav>
      {related.length > 0 && (
        <section
          aria-labelledby="related-projects"
          className="mt-10 border-t border-rule pt-8"
        >
          <div
            data-reveal
            className="mb-4 flex flex-wrap items-center justify-between gap-x-4"
          >
            <h2 id="related-projects" className={caseSectionHeading}>
              Proyectos similares
            </h2>
            <Link href="/projects" className={tertiary}>
              Ver todos los proyectos{' '}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <ul
            className={`grid grid-cols-1 gap-3 sm:grid-cols-2 ${related.length > 2 ? 'lg:grid-cols-3' : ''}`}
          >
            {related.map((project) => (
              <li className="min-w-0" key={project.slug}>
                <ProjectPreview project={project} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
