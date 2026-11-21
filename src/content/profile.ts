import type { StaticImageData } from 'next/image';
import aboutPhoto from '@/assets/images/About-Photo.jpg';
import heroPhoto from '@/assets/images/Hero-Photo.png';
import { contactEmail } from './links';

interface Profile {
  name: string;
  alias: string;
  age: number;
  country: string;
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
  age: 22,
  country: 'México',
  email: contactEmail,
  cvUrl: '/PDF/CV-ELLIOT-REYES.pdf',
  locale: 'es',
  seo: {
    title: 'Elliot Reyes - Portafolio',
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
    'Software Developer',
    'C# Developer',
  ],
  contactIntro:
    'Estoy siempre abierto a nuevas oportunidades, colaboraciones o simplemente charlas sobre desarrollo. Si tienes un proyecto en mente o te interesa trabajar conmigo, no dudes en escribirme.',
  copyrightYear: 2025,
  photos: {
    hero: heroPhoto,
    about: aboutPhoto,
  },
};
