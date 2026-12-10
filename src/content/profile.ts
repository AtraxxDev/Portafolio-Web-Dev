import type { StaticImageData } from 'next/image';
import aboutPhoto from '@/assets/images/About-Photo.jpg';
import heroPhoto from '@/assets/images/Hero-Photo.png';
import { withSiteBasePath } from '@/lib/site-path';
import { contactEmail } from './links';

interface Profile {
  name: string;
  alias: string;
  specialty: string;
  disciplines: {
    id:
      | 'systems'
      | 'mechanics'
      | 'design'
      | 'modeling'
      | 'art'
      | 'interface'
      | 'software'
      | 'web'
      | 'tools';
    label: string;
  }[];
  summary: string;
  about: string[];
  age: number;
  email: string;
  cvUrl: string;
  locale: string;
  seo: { title: string; description: string };
  greeting: string;
  intro: string;
  roles: string[];
  contactIntro: string;
  copyrightYear: number;
  photos: { hero: StaticImageData; about: StaticImageData };
}

export const profile: Profile = {
  name: 'Elliot Reyes',
  alias: 'AtraxxDev',
  specialty: 'Generalist Gameplay Programmer',
  disciplines: [
    { id: 'systems', label: 'Gameplay Systems' },
    { id: 'mechanics', label: 'Gameplay Mechanics' },
    { id: 'design', label: 'Game Design' },
    { id: 'modeling', label: '3D Modeling' },
    { id: 'art', label: 'Technical Art' },
    { id: 'interface', label: 'UX/UI Design' },
    { id: 'software', label: 'Software Development' },
    { id: 'web', label: 'Web Development' },
    { id: 'tools', label: 'Tool Programmer' },
  ],
  summary:
    'Desarrollador multidisciplinario especializado en programación de videojuegos, creación de mecánicas y sistemas de gameplay. Combino programación, diseño de videojuegos, modelado 3D y UX/UI para construir experiencias interactivas, trabajando principalmente con Unity y C#, además del desarrollo de software y soluciones web.',
  about: [
    'Soy Elliot Reyes, conocido como AtraxxDev. Soy programador generalista de videojuegos y fundador de Alphyfy Studios, donde desarrollo sitios y aplicaciones.',
    'Me gusta tomar la iniciativa y convertir una idea en algo que se pueda probar. Con Alphyfy Games desarrollo videojuegos independientes y ajusto sus mecánicas e interfaces a partir de lo que observo al jugar.',
  ],
  age: 22,
  email: contactEmail,
  cvUrl: withSiteBasePath('/PDF/CV-ELLIOT-REYES.pdf'),
  locale: 'es',
  seo: {
    title: 'AtraxxDev · Programador de videojuegos',
    description:
      'Portafolio de Elliot Reyes, desarrollador web, .NET y videojuegos con Unity.',
  },
  greeting: '¡HOLA! SOY ELLIOT',
  intro:
    'Disfruto transformar ideas en experiencias memorables. Ya sea construyendo mundos interactivos en videojuegos o desarrollando interfaces web funcionales, mi pasión es programar, crear y mejorar la forma en que las personas interactúan con la tecnología.',
  roles: [
    'Game Programmer',
    'Web Developer',
    'Unity Developer',
    'Unity Tool Programmer',
    'Software Developer',
    'C# Developer',
  ],
  contactIntro:
    'Si buscas a alguien para colaborar en un videojuego, un prototipo o una aplicación web, cuéntame qué estás construyendo y en qué te gustaría que trabajáramos juntos.',
  copyrightYear: 2025,
  photos: {
    hero: heroPhoto,
    about: aboutPhoto,
  },
};
