interface TimelineEntry {
  id: string;
  period: string;
  field: 'work' | 'education';
  organization: string;
  role: string;
  description?: string;
  stages?: { period: string; role: string }[];
  projects?: { slug: string; title: string }[];
}

// Orden por inicio. El inicio de Alphyfy está confirmado con precisión de año.
export const timeline: TimelineEntry[] = [
  {
    id: 'amerike',
    period: 'Ago 2021 — Jul 2025',
    field: 'education',
    organization: 'Amerike México',
    role: 'Ingeniería en Desarrollo de Software Interactivo y Videojuegos',
    description:
      'Programé mecánicas en Unity y C#, diseñé experiencias de realidad virtual y trabajé en modelado 3D y pruebas de estabilidad.',
  },
  {
    id: 'cecovam',
    period: 'Ene 2023 — Ene 2025',
    field: 'work',
    organization: 'Cecovam',
    role: 'Desarrollador C# .NET Jr.',
    description:
      'Desarrollé aplicaciones de escritorio con C#, .NET Framework y Windows Forms. Implementé arquitectura MVC y operaciones CRUD con SQLite, mejoré la experiencia de usuario con componentes personalizados y trabajé en reportes, validaciones y mantenimiento.',
  },
  {
    id: 'one-simple-game',
    period: 'Sep 2023 — Abr 2024',
    field: 'work',
    organization: '1 Simple Game',
    role: 'Programador de videojuegos · Prácticas profesionales',
    description:
      'Adapté mecánicas y modelos 3D para TimeManagment Mobile Game. Ajusté la interfaz a distintos tamaños de pantalla y trabajé con Firebase.',
    projects: [
      {
        slug: 'time-management-mobile-game',
        title: 'TimeManagment Mobile Game',
      },
    ],
  },
  {
    id: 'big-monster',
    period: 'Nov 2023 — Dic 2023',
    field: 'work',
    organization: 'BigMonsterGames',
    role: 'Programador de videojuegos · Freelance',
    description:
      'Desarrollé Connect MiniGame en Unity y C#. Construí los tableros, las variantes aleatorias de nivel y la validación de rutas entre iconos iguales.',
    projects: [
      { slug: 'color-connection-mini-game', title: 'Connect MiniGame' },
    ],
  },
  {
    id: 'pink-bear',
    period: 'Oct 2024 — May 2026',
    field: 'work',
    organization: 'Pink Bear Games',
    role: 'Lead Programmer en HeartHatch',
    description:
      'Programé el movimiento isométrico, la interacción y los diálogos, la economía y los sistemas de alimentación, vínculo y salud de las criaturas.',
    stages: [
      { period: 'Oct 2024 — Abr 2025', role: 'Servicio social' },
      { period: 'May 2025 — Ene 2026', role: 'Prácticas profesionales' },
    ],
    projects: [{ slug: 'hearthatch', title: 'HeartHatch' }],
  },
  {
    id: 'mexamerik',
    period: 'Mar 2026 — Actualidad',
    field: 'work',
    organization: 'MexAmerik Oficial',
    role: 'Junior Software Engineer · Jornada completa',
  },
  {
    id: 'alphyfy',
    period: '2026 — Actualidad',
    field: 'work',
    organization: 'Alphyfy Studios y Alphyfy Games',
    role: 'Fundador y desarrollador',
    description:
      'Con Alphyfy Studios desarrollo sitios y aplicaciones como Anotao. Con Alphyfy Games trabajo en proyectos independientes de videojuegos y prototipos de gameplay.',
    projects: [
      { slug: 'alphyfy-studios-website', title: 'Alphyfy Studios' },
      { slug: 'anotao', title: 'Anotao' },
    ],
  },
];
