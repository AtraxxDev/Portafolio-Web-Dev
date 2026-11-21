import type { StaticImageData } from 'next/image';
import recipeImage from '@/assets/images/Project-GameDev-1.png';
import portfolioImage from '@/assets/images/Project-Web-1.png';
import commerceImage from '@/assets/images/Project-Web-2.png';
import institutionImage from '@/assets/images/Project-Web-3.png';

export const projectCategories = {
  web: 'Páginas web',
  game: 'Desarrollo de juegos',
};

export interface Project {
  slug: string;
  title: string;
  type: string;
  category: keyof typeof projectCategories;
  description: string;
  technologies: string[];
  image: StaticImageData;
  imageAlt: string;
  url: string;
  linkUnavailable?: boolean;
}

export const projects: Project[] = [
  {
    slug: 'portafolio-web',
    title: 'Portafolio Web',
    type: 'Frontend',
    category: 'web',
    description:
      'Un portafolio personal que muestra mi trabajo, experiencia y habilidades, construido con principios de diseño responsivo.',
    technologies: ['HTML', 'Tailwind', 'JavaScript'],
    image: portfolioImage,
    imageAlt: 'Captura de Portafolio Web',
    url: 'https://atraxxdev.github.io/Portafolio-Web/',
  },
  {
    slug: 'e-commerce',
    title: 'E-commerce',
    type: 'Frontend & Backend',
    category: 'web',
    description:
      'E-commerce responsivo creado como práctica escolar, con énfasis en la pasarela de pagos y el sistema de carrito.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap 5'],
    image: commerceImage,
    imageAlt: 'Captura de E-commerce',
    url: 'https://atraxxdev.github.io/E-Commerce/',
    linkUnavailable: true,
  },
  {
    slug: 'recipe-rumble',
    title: 'Recipe Rumble',
    type: 'Unity | Game Dev',
    category: 'game',
    description:
      'Videojuego de tipo party game para PC, con soporte multijugador local de hasta 4 jugadores. Compatible con teclado y mandos, diseñado para sesiones rápidas y divertidas en grupo.',
    technologies: ['Unity', 'C#', 'New Input System'],
    image: recipeImage,
    imageAlt: 'Captura de Recipe Rumble',
    url: 'https://atraxxdev.itch.io/recipe-rumble',
  },
  {
    slug: 'pagina-institucional',
    title: 'Página Institucional',
    type: 'Frontend & Backend',
    category: 'web',
    description:
      'Sitio web desarrollado para una institución educativa, donde se presentan sus servicios, carreras y métodos de contacto. Incluye un formulario conectado a Google Sheets para recibir consultas en tiempo real.',
    technologies: ['11ty', 'JavaScript', 'HTML', 'CSS', 'Bootstrap 5'],
    image: institutionImage,
    imageAlt: 'Captura de Página Institucional',
    url: 'https://tecsum.edu.mx/',
  },
];
