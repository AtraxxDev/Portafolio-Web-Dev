import { realProjects } from './real';
import { agencyProjects, draftSites } from './agency';
import { professionalProjects } from './professional';
import { zigZen } from './zigzen';
import type { Project } from './model';

const catalog: Project[] = [
  ...realProjects,
  ...professionalProjects,
  zigZen,
  ...agencyProjects,
  ...draftSites,
];
const webOrder = [
  'alphyfy-studios-website',
  'leva-entertainment-website',
  'pagina-institucional',
  'las-marys-website',
  'portafolio-web',
];
const projectOrder = new Map(webOrder.map((slug, index) => [slug, index]));
export const projects = catalog
  .filter(
    (project) =>
      !project.confidential &&
      (project.contentStatus === 'verified' ||
        process.env.NODE_ENV === 'development'),
  )
  .sort(
    (a, b) =>
      (a.featuredOrder ?? Number.MAX_SAFE_INTEGER) -
        (b.featuredOrder ?? Number.MAX_SAFE_INTEGER) ||
      (projectOrder.get(a.slug) ?? webOrder.length) -
        (projectOrder.get(b.slug) ?? webOrder.length),
  );

export function getRelatedProjects(
  project: Project,
  excludedSlugs: (string | undefined)[],
) {
  const excluded = new Set([project.slug, ...excludedSlugs]);
  const technologies = new Set(
    project.technologies.map((name) => name.toLowerCase()),
  );
  return projects
    .filter((candidate) => !excluded.has(candidate.slug))
    .map((candidate) => ({
      candidate,
      sameCategory: Number(candidate.category === project.category),
      sharedTechnologies: candidate.technologies.filter((name) =>
        technologies.has(name.toLowerCase()),
      ).length,
    }))
    .filter(
      ({ sameCategory, sharedTechnologies }) =>
        sameCategory > 0 || sharedTechnologies > 0,
    )
    .sort(
      (a, b) =>
        b.sameCategory - a.sameCategory ||
        b.sharedTechnologies - a.sharedTechnologies,
    )
    .slice(0, 3)
    .map(({ candidate }) => candidate);
}

const slugs = new Set<string>();
for (const project of catalog) {
  if (
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug) ||
    slugs.has(project.slug)
  ) {
    throw new Error(`Slug de proyecto inválido o duplicado: ${project.slug}`);
  }
  slugs.add(project.slug);
}
