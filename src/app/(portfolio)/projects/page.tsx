import type { Metadata } from 'next';
import { ProjectList } from '@/features/portfolio/components/project-list';

export const metadata: Metadata = {
  title: 'Proyectos',
  description: 'Proyectos de videojuegos y desarrollo web de Elliot Reyes.',
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-5 px-5 py-10 sm:px-8 sm:py-14">
      <h1 className="text-3xl font-semibold sm:text-4xl">Proyectos</h1>
      <ProjectList />
    </div>
  );
}
