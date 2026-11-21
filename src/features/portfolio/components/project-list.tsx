import Link from 'next/link';
import { projectCategories, projects } from '@/content/projects';

export function ProjectList() {
  return (
    <ul className="divide-y divide-neutral-200 border-y border-neutral-200">
      {projects.map((project) => (
        <li
          key={project.slug}
          className="grid gap-1 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-4"
        >
          <Link
            href={`/projects/${project.slug}`}
            className="w-fit font-medium underline underline-offset-4"
          >
            {project.title}
          </Link>
          <span className="text-sm text-neutral-700">
            {projectCategories[project.category]}
          </span>
        </li>
      ))}
    </ul>
  );
}
