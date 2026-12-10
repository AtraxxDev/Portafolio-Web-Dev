import { withSiteBasePath } from '@/lib/site-path';

interface Skill {
  name: string;
  logo: string;
  invertLogo?: boolean;
  note?: string;
}

type SkillGroupId = 'languages' | 'engines' | 'design' | 'web' | 'tools';

interface SkillGroup {
  id: SkillGroupId;
  label: string;
  skills: Skill[];
}

const logos = withSiteBasePath('/img/brands');

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    label: 'Lenguajes',
    skills: [
      { name: 'C#', logo: `${logos}/C_Sharp_Logo_2023.svg.png` },
      { name: 'C++', logo: `${logos}/cplusplus-original.svg` },
      { name: 'TypeScript', logo: `${logos}/typescript-original.svg` },
      { name: 'JavaScript', logo: `${logos}/javascript-original.svg` },
      { name: 'Python', logo: `${logos}/python-original.svg` },
      { name: 'PHP', logo: `${logos}/php-original.svg` },
    ],
  },
  {
    id: 'engines',
    label: 'Motores y gráficos',
    skills: [
      { name: 'Unity', logo: `${logos}/unity-original.svg`, invertLogo: true },
      {
        name: 'Unreal Engine',
        logo: `${logos}/unrealengine-original.svg`,
        invertLogo: true,
        note: 'Nivel básico',
      },
      {
        name: 'Three.js',
        logo: `${logos}/threejs-original.svg`,
        invertLogo: true,
      },
    ],
  },
  {
    id: 'design',
    label: 'Diseño y arte',
    skills: [
      { name: 'Figma', logo: `${logos}/figma-original.svg` },
      { name: 'Blender', logo: `${logos}/blender-original.svg` },
      { name: 'Aseprite', logo: `${logos}/aseprite.svg`, invertLogo: true },
      { name: 'Adobe Photoshop', logo: `${logos}/photoshop-original.svg` },
      { name: 'Adobe Illustrator', logo: `${logos}/illustrator-original.svg` },
    ],
  },
  {
    id: 'web',
    label: 'Web y datos',
    skills: [
      { name: 'React', logo: `${logos}/react-original.svg` },
      {
        name: 'Next.js',
        logo: `${logos}/nextjs-original.svg`,
        invertLogo: true,
      },
      { name: 'Astro', logo: `${logos}/astro-original.svg` },
      { name: 'Tailwind CSS', logo: `${logos}/Tailwind_CSS_Logo.svg.png` },
      { name: 'HTML5', logo: `${logos}/html5-original.svg` },
      { name: 'CSS3', logo: `${logos}/css3-original.svg` },
      { name: 'Bootstrap', logo: `${logos}/Bootstrap_logo.svg.png` },
      { name: 'Eleventy', logo: `${logos}/11ty.svg` },
      { name: 'Nunjucks', logo: `${logos}/nunjucks.svg`, invertLogo: true },
      { name: '.NET', logo: `${logos}/Microsoft_.NET_logo.png` },
      { name: 'Node.js', logo: `${logos}/nodejs-original.svg` },
      { name: 'Vite', logo: `${logos}/vitejs-original.svg` },
      { name: 'Firebase', logo: `${logos}/firebase-original.svg` },
      { name: 'Cloud Firestore', logo: `${logos}/firebase-original.svg` },
      { name: 'SQL Server', logo: `${logos}/microsoftsqlserver-original.svg` },
      { name: 'MySQL', logo: `${logos}/mysql-original.svg` },
      {
        name: 'Google Sheets',
        logo: `${logos}/googlesheets.svg`,
        invertLogo: true,
      },
    ],
  },
  {
    id: 'tools',
    label: 'Herramientas de trabajo',
    skills: [
      { name: 'JetBrains Rider', logo: `${logos}/rider-original.svg` },
      {
        name: 'Visual Studio',
        logo: `${logos}/Visual_Studio_Icon_2022.svg.png`,
      },
      { name: 'VS Code', logo: `${logos}/vscode-original.svg` },
      { name: 'Git', logo: `${logos}/git-original.svg` },
      {
        name: 'GitHub',
        logo: `${logos}/github-original.svg`,
        invertLogo: true,
      },
      { name: 'GitKraken', logo: `${logos}/gitkraken.svg`, invertLogo: true },
      { name: 'ClickUp', logo: `${logos}/clickup.svg`, invertLogo: true },
      { name: 'Notion', logo: `${logos}/Notion_app_logo.png` },
      { name: 'Trello', logo: `${logos}/trello.svg` },
      { name: 'Miro', logo: `${logos}/miro.png` },
      { name: 'Kiro', logo: `${logos}/kiro.png` },
      {
        name: 'GitHub Copilot',
        logo: `${logos}/githubcopilot.svg`,
        invertLogo: true,
      },
      { name: 'Codex', logo: `${logos}/codex.svg` },
      { name: 'Claude', logo: `${logos}/claude.svg`, invertLogo: true },
    ],
  },
];

export const expertise = [
  {
    id: 'gameplay',
    title: 'Programación de gameplay',
    description:
      'Programo movimiento de personaje, saltos, dash e interacciones en Unity y C#. Diseño y pruebo prototipos para ajustar el control, los ciclos de juego y la progresión.',
    level: 'Avanzado',
  },
  {
    id: 'platforms',
    title: 'Desarrollo para PC, móvil y VR',
    description:
      'Como programador generalista, desarrollo juegos para PC, juegos casuales para móvil y experiencias de realidad virtual. En móvil adapto la interfaz y los controles táctiles, optimizo el rendimiento e integro anuncios recompensados.',
    level: 'Avanzado',
  },
  {
    id: 'systems',
    title: 'Sistemas y herramientas de Unity',
    description:
      'Creo herramientas de editor y sistemas reutilizables. Organizo datos de juego, desacoplo componentes con gestores de eventos y controlo el flujo con máquinas de estados. Aplico principios SOLID y patrones como Factory, Observer y Singleton.',
    level: 'Avanzado',
  },
  {
    id: 'software',
    title: 'Desarrollo de software',
    description:
      'Desarrollo aplicaciones en C# y Python. Aplico patrones de diseño y Clean Architecture para separar la lógica de negocio, las interfaces y el acceso a datos.',
    level: 'Avanzado',
  },
  {
    id: 'model',
    title: 'Modelado 3D y arte técnico',
    description:
      'Modelo recursos 3D y preparo su rigging. Prototipo espacios con grayboxing e integro materiales, shaders y efectos de partículas en Unity.',
    level: 'Intermedio alto',
  },
  {
    id: 'ux',
    title: 'Diseño UX/UI',
    description:
      'Diseño flujos de usuario, wireframes y sistemas visuales. Implemento interfaces para juegos y aplicaciones que comunican las acciones disponibles y los cambios de estado.',
    level: 'Intermedio alto',
  },
  {
    id: 'web',
    title: 'Desarrollo web',
    description:
      'Construyo sitios y aplicaciones adaptables con componentes reutilizables. Integro formularios, servicios y datos en interfaces interactivas.',
    level: 'Avanzado',
  },
] as const;
