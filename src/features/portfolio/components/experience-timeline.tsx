import Link from 'next/link';
import { ArrowUpRight, BriefcaseBusiness, GraduationCap } from 'lucide-react';
import { timeline } from '@/content/timeline';
import {
  bodySmall,
  itemHeading,
  SectionHeading,
  sectionHeadingGap,
  sectionSpace,
  wrap,
} from './editorial';

export function ExperienceTimeline() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="bg-paper"
    >
      <div className={`${wrap} ${sectionSpace}`}>
        <SectionHeading id="experience-title">Trayectoria</SectionHeading>
        <ol
          className={`${sectionHeadingGap} divide-y divide-rule border-y border-rule`}
        >
          {timeline.map((entry) => {
            const Icon =
              entry.field === 'education' ? GraduationCap : BriefcaseBusiness;
            return (
              <li
                key={entry.id}
                data-reveal
                className="grid gap-2 py-3 sm:grid-cols-[minmax(0,13.5rem)_minmax(0,1fr)] sm:gap-4"
              >
                <div className="flex w-fit max-w-full items-center gap-2 self-start rounded-md border border-accent/30 bg-accent-soft px-2.5 py-2 text-accent">
                  <Icon size={17} aria-hidden="true" className="shrink-0" />
                  <p className="text-sm leading-snug font-semibold tabular-nums">
                    {entry.period}
                  </p>
                </div>
                <article className="min-w-0">
                  <header className="flex flex-wrap items-baseline gap-x-4">
                    <h3 className={itemHeading}>{entry.organization}</h3>
                    {entry.projects && (
                      <ul
                        aria-label="Proyectos de esta experiencia"
                        className="flex flex-wrap gap-x-3"
                      >
                        {entry.projects.map(({ slug, title }) => (
                          <li key={slug}>
                            <Link
                              href={`/projects/${slug}`}
                              className="inline-flex min-h-7 items-center gap-1 text-sm font-medium text-accent underline-offset-4 hover:underline"
                            >
                              {title}
                              <ArrowUpRight size={14} aria-hidden="true" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </header>
                  <p className="mt-0.5 text-sm leading-snug text-ink">
                    {entry.role}
                  </p>
                  {entry.description && (
                    <p className={`${bodySmall} mt-1 max-w-[75ch] text-muted`}>
                      {entry.description}
                    </p>
                  )}
                  {entry.stages && (
                    <ul
                      aria-label="Etapas en Pink Bear Games"
                      className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5"
                    >
                      {entry.stages.map((stage) => (
                        <li
                          key={stage.role}
                          className="flex flex-wrap items-baseline gap-x-2 border-l border-accent/50 py-0.5 pl-2.5"
                        >
                          <p className="text-xs font-semibold text-ink">
                            {stage.role}
                          </p>
                          <p className="text-sm font-medium text-accent tabular-nums">
                            {stage.period}
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
