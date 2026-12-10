import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getRelatedProjects, projects } from '@/content/projects';
import { contentStatuses } from '@/content/projects/model';
import { CaseStudy } from '@/features/portfolio/components/case-study';
interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}
export const dynamicParams = false;
function getProject(slug: string) {
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return project;
}
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const project = getProject((await params).slug);
  const title =
    project.contentStatus === 'verified'
      ? project.title
      : `${project.title} · ${contentStatuses[project.contentStatus]}`;
  return {
    title,
    description: project.summary,
    ...(project.contentStatus !== 'verified' && {
      robots: { index: false, follow: false },
    }),
  };
}
export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = getProject((await params).slug);
  const index = projects.indexOf(project);
  const previous = projects[index - 1];
  const next = projects[index + 1];
  return (
    <CaseStudy
      project={project}
      previous={previous}
      next={next}
      related={getRelatedProjects(project, [previous?.slug, next?.slug])}
    />
  );
}
