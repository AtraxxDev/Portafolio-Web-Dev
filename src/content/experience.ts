import { profile } from './profile';

interface Experience {
  background: string;
  specialty: string;
}

export const experience: Experience = {
  background: profile.about[0],
  specialty:
    'Me formé en Desarrollo de Software Interactivo y Videojuegos. Trabajo con Unity y C# en mecánicas, interfaces y herramientas para PC, móvil y realidad virtual. Me gusta tomar la iniciativa, poner a prueba las ideas pronto y mejorarlas a partir de cómo se usan.',
};
