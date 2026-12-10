import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import {
  projectStatuses,
  projectTypes,
  type Project,
} from '@/content/projects/model';
import { ProjectVisual } from './project-visual';
import { ProjectBadges } from './project-badges';
import { bodyDefault, bodySmall, cardHeading } from './editorial';

export function ProjectCard({ project }: { project: Project }) {
  const { title, cover, status, technologies, projectType } = project;
  const metadata = [
    projectTypes[projectType],
    status && !project.release ? projectStatuses[status] : null,
  ].filter(Boolean);
  return (
    <article data-reveal className="h-full">
      <Link
        href={`/projects/${project.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-xl border border-rule bg-surface"
      >
        <div className="relative aspect-[1.83] overflow-hidden border-b border-rule">
          <div className="absolute inset-0 motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.045]">
            <ProjectVisual
              visual={cover}
              sizes="(min-width: 1280px) 372px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
              thumbnail
            />
          </div>
          <div className="absolute inset-x-3 top-3">
            <ProjectBadges project={project} />
          </div>
        </div>
        <div className="flex grow flex-col p-5 lg:p-6">
          <h3 className={cardHeading}>{title}</h3>
          <p className={`${bodyDefault} mt-2 text-muted`}>{project.summary}</p>
          <div className={`${bodySmall} mt-auto pt-4 text-muted`}>
            {metadata.length > 0 && <p>{metadata.join(' · ')}</p>}
            {technologies.length > 0 && (
              <p className="mt-1 font-mono text-xs">
                {technologies.slice(0, 3).join(' / ')}
              </p>
            )}
          </div>
          <span className="mt-3 border-t border-rule pt-3">
            <span className="inline-flex items-center gap-1.5 text-sm leading-snug font-medium text-ink decoration-accent underline-offset-4 motion-safe:transition-colors group-hover:text-accent group-hover:underline group-focus-visible:text-accent group-focus-visible:underline">
              Ver estudio de caso
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="motion-safe:transition-colors group-hover:text-accent group-focus-visible:text-accent"
              />
            </span>
          </span>
        </div>
      </Link>
    </article>
  );
}
