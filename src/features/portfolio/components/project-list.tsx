import { projects } from '@/content/projects';
import { ProjectCard } from './project-card';
import { ProjectFilters } from './project-filters';

export function ProjectList() {
  return (
    <ProjectFilters
      items={projects.map((project) => ({
        slug: project.slug,
        title: project.title,
        category: project.category,
        card: <ProjectCard project={project} />,
      }))}
    />
  );
}
