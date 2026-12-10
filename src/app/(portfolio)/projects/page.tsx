import type { Metadata } from 'next';
import { ProjectList } from '@/features/portfolio/components/project-list';
import {
  wrap,
  sectionSpace,
  heading,
} from '@/features/portfolio/components/editorial';
export const metadata: Metadata = {
  title: 'Proyectos',
  description: 'Videojuegos, sitios web y aplicaciones de Elliot Reyes.',
};
export default function ProjectsPage() {
  return (
    <div className={`${wrap} ${sectionSpace}`}>
      <h1 data-reveal className={`${heading} mb-8`}>
        Proyectos
      </h1>
      <section aria-labelledby="catalog-title">
        <h2 id="catalog-title" className="sr-only">
          Catálogo de proyectos
        </h2>
        <ProjectList />
      </section>
    </div>
  );
}
