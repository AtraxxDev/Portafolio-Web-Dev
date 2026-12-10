import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';
import type { Project, TechnicalSection } from '@/content/projects/model';
import { ProjectGallery } from './project-gallery';
import { ProjectVisual } from './project-visual';
import { CaseStudyHero } from './case-study-hero';
import { ProjectNavigation, type ProjectTeaser } from './project-navigation';
import {
  bodyLarge,
  caseSectionHeading,
  sectionHeadingGap,
  subheading,
  tertiary,
  wrap,
} from './editorial';

function StudySection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      data-reveal
      className={`${bodyLarge} border-t border-rule pt-6 text-muted sm:pt-8`}
    >
      <h2 className={`${caseSectionHeading} text-ink`}>{title}</h2>
      <div className={sectionHeadingGap}>{children}</div>
    </section>
  );
}
function Points({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-accent">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
function TechnicalModule({ module }: { module: TechnicalSection }) {
  return (
    <div className="min-w-0">
      <h3 className={`${subheading} mb-2 text-accent`}>{module.title}</h3>
      <p>{module.description}</p>
      {module.implementation && <p className="mt-2">{module.implementation}</p>}
      {Boolean(module.technologies?.length) && (
        <p className="mt-2 font-mono text-xs">
          {module.technologies?.join(' / ')}
        </p>
      )}
      {module.code && (
        <figure className="mt-4 rounded-md border border-rule bg-surface">
          <figcaption className="border-b border-rule px-4 py-2 font-mono text-xs">
            {module.code.language}
          </figcaption>
          <pre
            aria-label={'Código ' + module.title}
            tabIndex={0}
            className="overflow-x-auto p-4 text-sm leading-relaxed text-ink"
          >
            <code>{module.code.source}</code>
          </pre>
        </figure>
      )}
      {module.figure && (
        <figure className="mt-4">
          <div className="relative aspect-video overflow-hidden rounded border border-rule">
            <ProjectVisual
              visual={module.figure}
              contain
              sizes="(min-width: 1024px) 720px, 90vw"
            />
          </div>
          <figcaption className="mt-1 text-sm">
            {module.figure.caption}
          </figcaption>
        </figure>
      )}
      {module.media?.length ? <ProjectGallery items={module.media} /> : null}
    </div>
  );
}

export function CaseStudy({
  project: p,
  previous,
  next,
  related,
}: {
  project: Project;
  previous?: ProjectTeaser;
  next?: ProjectTeaser;
  related: ProjectTeaser[];
}) {
  const resources = (p.links ?? []).filter((link) => !link.unavailable);
  const destination = resources.find(
    (link) => link.kind === 'play' || link.kind === 'website',
  );
  const source = resources.find((link) => link.kind === 'source');
  const moreLinks = resources.filter(
    (link) => link !== destination && link !== source,
  );
  const media = p.media ?? [];
  return (
    <article>
      <CaseStudyHero project={p} demo={destination} source={source} />
      <div className={`${wrap} py-8 sm:py-10`}>
        {p.contentStatus !== 'verified' && (
          <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-lg border border-rule bg-surface px-4 py-3 text-base text-muted">
            <p>{p.editorialNote ?? 'Ficha en revisión editorial.'}</p>
          </div>
        )}
        <ProjectGallery
          key={p.slug}
          items={media}
          cover={p.cover}
          galleryTitle={p.galleryTitle}
          galleryDescription={p.galleryDescription}
        />

        <div className="mt-8 max-w-3xl min-w-0 space-y-8 sm:mt-10 sm:space-y-10">
          <StudySection title="Descripción general">
            <p>{p.description}</p>
            {p.objectives && p.objectives.length > 0 && (
              <div className="mt-4">
                <Points items={p.objectives} />
              </div>
            )}
          </StudySection>

          {p.contributions && p.contributions.length > 0 && (
            <StudySection title="Lo que construí">
              <Points items={p.contributions} />
            </StudySection>
          )}

          {(p.technicalChallenge || Boolean(p.challenges?.length)) && (
            <StudySection title="El desafío técnico">
              {p.technicalChallenge && <p>{p.technicalChallenge}</p>}
              {p.challenges && p.challenges.length > 0 && (
                <dl className="space-y-4">
                  {p.challenges.map(({ problem, solution }) => (
                    <div key={problem}>
                      <dt className="font-semibold text-ink">{problem}</dt>
                      <dd className="mt-1">{solution}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </StudySection>
          )}

          {p.modules && p.modules.length > 0 && (
            <StudySection
              title={
                p.contributions?.length
                  ? 'Mi enfoque de ingeniería'
                  : 'Cómo funciona el proyecto'
              }
            >
              <div className="space-y-6">
                {p.modules.map((module) => (
                  <TechnicalModule key={module.title} module={module} />
                ))}
              </div>
            </StudySection>
          )}

          {(p.results ||
            p.metric ||
            Boolean(p.learnings?.length) ||
            p.limitations ||
            p.nextSteps) && (
            <StudySection title="Resultado">
              <div className="space-y-3">
                {p.results && <p>{p.results}</p>}
                {p.metric && (
                  <p>
                    <strong className="text-ink">
                      {p.metric.value} {p.metric.label}.
                    </strong>{' '}
                    {p.metric.source}
                    {p.metric.updatedAt && (
                      <>
                        {' '}
                        ·{' '}
                        <time dateTime={p.metric.updatedAt}>
                          {p.metric.updatedAt}
                        </time>
                      </>
                    )}
                    .
                  </p>
                )}
                {p.learnings && p.learnings.length > 0 && (
                  <Points items={p.learnings} />
                )}
                {p.limitations && (
                  <p>
                    <strong>Limitaciones. </strong>
                    {p.limitations}
                  </p>
                )}
                {p.nextSteps && (
                  <p>
                    <strong>Próximos pasos. </strong>
                    {p.nextSteps}
                  </p>
                )}
              </div>
            </StudySection>
          )}

          {moreLinks.length > 0 && (
            <StudySection title="Recursos">
              <ul>
                {moreLinks.map(({ href, label }) => (
                  <li key={href}>
                    <a
                      className={tertiary}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {label}
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </StudySection>
          )}
        </div>

        <ProjectNavigation previous={previous} next={next} related={related} />
      </div>
    </article>
  );
}
