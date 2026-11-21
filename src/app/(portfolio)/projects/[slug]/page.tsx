import { ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projectCategories, projects } from '@/content/projects';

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
  const { slug } = await params;
  const project = getProject(slug);
  return { title: project.title, description: project.description };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  return (
    <article className="mx-auto max-w-5xl space-y-6 px-5 py-10 sm:px-8 sm:py-14">
      <Link
        href="/projects"
        className="inline-block text-sm underline underline-offset-4"
      >
        Volver a proyectos
      </Link>
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold sm:text-4xl">{project.title}</h1>
        <p className="text-sm text-neutral-700">
          {projectCategories[project.category]} · {project.type}
        </p>
      </header>
      <p className="max-w-2xl text-neutral-700">{project.description}</p>
      <Image
        src={project.image}
        alt={project.imageAlt}
        sizes="(min-width: 64rem) 60rem, 92vw"
        className="h-auto w-full rounded-lg border border-neutral-200"
      />
      <section aria-labelledby="technologies-title" className="space-y-2">
        <h2 id="technologies-title" className="font-semibold">
          Tecnologías
        </h2>
        <ul className="flex flex-wrap gap-x-4 gap-y-2 text-neutral-700">
          {project.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      </section>
      {project.linkUnavailable ? (
        <p className="text-neutral-700">Demo no disponible.</p>
      ) : (
        <a
          href={project.url}
          className="inline-flex items-center gap-1 font-medium underline underline-offset-4"
        >
          Visitar proyecto
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      )}
    </article>
  );
}
