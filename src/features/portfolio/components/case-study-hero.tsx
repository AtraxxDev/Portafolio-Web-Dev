import { ArrowUpRight, ChevronRight, CodeXml, Play } from 'lucide-react';
import Link from 'next/link';
import {
  organizations,
  projectStatuses,
  projectTypes,
  type Project,
  type ProjectLink,
} from '@/content/projects/model';
import { ProjectBadges } from './project-badges';
import { ProjectVisual } from './project-visual';
import {
  bodyLarge,
  primary,
  projectHeading,
  secondary,
  wrap,
} from './editorial';

function ProjectFacts({ project }: { project: Project }) {
  const facts = [
    ['Rol', project.role ?? 'Por confirmar'],
    ['Organización', organizations[project.organization]],
    ['Género', project.genre ?? 'Por confirmar'],
    ['Tipo', projectTypes[project.projectType]],
    ['Plataformas', project.platform],
    ['Motor o framework', project.framework],
    ['Tecnologías', project.technologies.join(' · ')],
    ['Estado', projectStatuses[project.status]],
  ];

  return (
    <dl
      className="mt-7 grid grid-cols-2 gap-x-5 gap-y-4 border-t border-surface/30 pt-5 sm:grid-cols-3 lg:flex lg:flex-wrap lg:gap-x-10"
      aria-label="Datos del proyecto"
    >
      {facts.map(([label, value]) => (
        <div key={label} data-reveal className="min-w-0">
          <dt className="text-xs font-medium text-muted">{label}</dt>
          <dd className="mt-1 max-w-xs text-sm leading-snug font-normal wrap-anywhere text-ink">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function CaseStudyHero({
  project,
  demo,
  source,
}: {
  project: Project;
  demo?: ProjectLink;
  source?: ProjectLink;
}) {
  const visual = project.headerCover ?? project.cover;

  return (
    <header className="relative isolate overflow-hidden border-b border-rule bg-paper text-ink [&_a:focus-visible]:outline-accent">
      {visual && (
        <div
          data-reveal
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div
            className={
              project.headerCover
                ? 'absolute -inset-4 blur-md'
                : 'absolute inset-0'
            }
          >
            <ProjectVisual visual={visual} sizes="100vw" thumbnail />
          </div>
          <div className="absolute inset-0 bg-linear-to-t from-paper via-paper/78 via-39% to-paper/15" />
          <div className="absolute inset-0 bg-linear-to-r from-paper/86 via-paper/42 to-transparent" />
        </div>
      )}
      <div
        className={`${wrap} flex min-h-[32rem] flex-col justify-between pt-5 pb-7 sm:min-h-[36rem] sm:pt-7 sm:pb-9 lg:min-h-[min(72svh,46rem)]`}
      >
        <nav
          data-reveal
          aria-label="Ruta de navegación"
          className="w-fit max-w-full rounded-lg bg-surface/95 px-3.5 py-2.5"
        >
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-ink">
            <li>
              <Link href="/" className="underline-offset-4 hover:underline">
                Inicio
              </Link>
            </li>
            <li className="inline-flex items-center gap-2">
              <ChevronRight
                size={14}
                aria-hidden="true"
                className="shrink-0 text-muted"
              />
              <Link
                href="/#projects"
                className="underline-offset-4 hover:underline"
              >
                Proyectos
              </Link>
            </li>
            <li aria-current="page" className="flex min-w-0 items-center gap-2">
              <ChevronRight
                size={14}
                aria-hidden="true"
                className="shrink-0 text-muted"
              />
              <span className="wrap-anywhere">{project.title}</span>
            </li>
          </ol>
        </nav>
        <div className="mt-26 sm:mt-40">
          <div data-reveal className="mb-4">
            <ProjectBadges project={project} />
          </div>
          <h1 data-reveal className={`${projectHeading} max-w-4xl`}>
            {project.title}
          </h1>
          <p data-reveal className={`${bodyLarge} mt-3 max-w-2xl text-muted`}>
            {project.summary}
          </p>
          {(demo || source) && (
            <div data-reveal className="mt-5 flex flex-wrap gap-2.5">
              {demo && (
                <a
                  href={demo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={primary}
                >
                  {demo.kind === 'play' && (
                    <Play size={15} aria-hidden="true" />
                  )}
                  {demo.label}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
              {source && (
                <a
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={secondary}
                >
                  <CodeXml size={17} aria-hidden="true" />
                  {source.label}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
            </div>
          )}
          <ProjectFacts project={project} />
        </div>
      </div>
    </header>
  );
}
