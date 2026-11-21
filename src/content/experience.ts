import { profile } from './profile';

interface Experience {
  background: string;
  specialty: string;
}

export const experience: Experience = {
  background: `Soy ${profile.name}, conocido como Atraxx. Me formé como ingeniero en Creación de Videojuegos y he desarrollado experiencia profesional en el área de desarrollo web, .NET y videojuegos.`,
  specialty:
    'Disfruto diseñar y construir experiencias que conectan con las personas. No le digo no a ningún proyecto que me permita crecer, aprender y aportar soluciones creativas en el mundo del desarrollo. Mi especialidad es el desarrollo de videojuegos usando Unity, abarcando desde juegos 2D y 3D hasta experiencias en VR y móviles.',
};
