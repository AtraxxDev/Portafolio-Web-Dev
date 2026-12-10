import { featuredProject } from '@/content/projects/real';
import { zigZen } from '@/content/projects/zigzen';
import { FeaturedGameCarousel } from './featured-game-carousel';
import { ProjectBadges } from './project-badges';

const featuredGames = [
  {
    project: featuredProject,
    label: 'Gameplay destacado',
    description:
      'De 2 a 4 jugadores compiten en la misma pantalla en un concurso de cocina. Reúne ingredientes, prepara recetas y entrega los pedidos antes de que se agote el tiempo.',
    src: '/media/projects/recipe-rumble-preview.mp4',
    poster: '/media/projects/recipe-rumble-preview.webp',
  },
  {
    project: zigZen,
    label: 'Gameplay destacado',
    description:
      'Cambia la dirección de la bola con un toque, esquiva obstáculos y recoge monedas mientras avanzas por salas de dificultad creciente.',
    src: '/media/projects/zigzen-preview.mp4',
    poster: '/media/projects/zigzen-preview.webp',
  },
];

export function FeaturedGame() {
  return (
    <FeaturedGameCarousel
      slides={featuredGames.map(({ project, ...media }) => ({
        ...media,
        slug: project.slug,
        title: project.title,
        badges: <ProjectBadges project={project} tall />,
      }))}
    />
  );
}
