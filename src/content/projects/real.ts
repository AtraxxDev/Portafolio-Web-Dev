import recipeImage from '@/assets/images/Project-GameDev-1.png';
import portfolioImage from '@/assets/images/Project-Web-1.png';
import institutionImage from '@/assets/images/Project-Web-3.png';
import recipeKitchen from '@/assets/images/recipe-rumble/vista-cocina.webp';
import recipeIngredients from '@/assets/images/recipe-rumble/mesa-ingredientes.webp';
import recipeStations from '@/assets/images/recipe-rumble/estaciones-entrega.webp';
import institutionPrograms from '@/assets/images/pagina-institucional/oferta-academica.webp';
import institutionBenefits from '@/assets/images/pagina-institucional/ventajas-bachillerato.webp';
import type { Project } from './model';
import { websiteScreenshots } from './screenshots';

export const featuredProject = {
  slug: 'recipe-rumble',
  featuredOrder: 2,
  status: 'development',
  release: 'demo',
  title: 'Recipe Rumble',
  organization: 'collaborative',
  category: 'game',
  projectType: 'game',
  contentStatus: 'verified',
  summary:
    'Concurso de cocina para PC con multijugador local de 2 a 4 jugadores. En una cocina compartida, cada participante reúne, corta y lava ingredientes para preparar sus recetas y entregar los pedidos antes de que se agote el tiempo.',
  description:
    'De dos a cuatro participantes compiten en un concurso de cocina frente al mismo PC. La cocina compartida reúne ingredientes, estaciones de preparación y zonas de entrega. Cada participante puede seguir los pedidos en la misma pantalla mientras se mueve entre las estaciones.',
  role: 'Coautor',
  genre: 'Party game de cocina',
  contributions: [
    'Programé el movimiento de los personajes con el New Input System de Unity. Integré los controles para teclado y mandos y la selección de jugadores en el lobby.',
    'Implementé acciones para agarrar, transportar y soltar ingredientes, y trabajé en el funcionamiento de las estaciones de corte y lavado.',
    'Programé el manotazo para que un rival suelte el ingrediente que lleva y la patada para desplazar ingredientes por el suelo.',
    'Desarrollé sistemas y herramientas con ScriptableObjects para agilizar la configuración de personajes en Unity.',
    'Programé la presentación del ganador y apoyé la implementación de las condiciones de victoria.',
  ],
  results:
    'La demo para Windows se puede descargar desde itch.io. La página también incluye una partida en video y recomienda usar mandos para jugar en grupo.',
  technicalChallenge:
    'Cada jugador debía conservar su dispositivo asignado al pasar del lobby a la partida. El sistema tenía que cambiar las acciones disponibles sin perder la selección del jugador.',
  platform: 'PC · Windows',
  framework: 'Unity',
  technologies: ['Unity', 'C#', 'New Input System'],
  cover: {
    kind: 'image',
    src: recipeImage,
    alt: 'Pantalla de inicio de Recipe Rumble con la sartén y el rótulo del juego.',
    caption: 'Pantalla de inicio de Recipe Rumble.',
  },
  modules: [
    {
      title: 'Del lobby a la partida',
      description:
        'El lobby registra a cada jugador y habilita el inicio cuando hay al menos dos y todos están listos. Al entrar a la cocina, cada jugador conserva su dispositivo y pasa del mapa de acciones de la interfaz al de la partida.',
      technologies: ['Unity', 'New Input System'],
    },
    {
      title: 'Movimiento y dash',
      description:
        'Separé la lectura del teclado y el mando del movimiento físico del personaje. El New Input System entrega un vector de dos ejes, que normalizo antes de aplicarlo al Rigidbody en el plano horizontal. Así, moverse en diagonal mantiene la misma velocidad y el personaje gira suavemente hacia donde avanza.',
      implementation:
        'El dash aplica un impulso en la dirección del movimiento. Mientras dura, el desplazamiento normal deja de modificar la velocidad, y un tiempo de espera evita encadenar impulsos.',
      technologies: ['Unity', 'C#', 'New Input System'],
    },
    {
      title: 'Preparación y competencia en la cocina',
      description:
        'Las estaciones de corte y lavado muestran su progreso y transforman el ingrediente al completar el proceso. Con un manotazo puedes hacer que un rival suelte lo que lleva, y con una patada puedes desplazar ingredientes por el suelo.',
    },
    {
      title: 'Variantes de personaje configurables',
      description:
        'Cada ScriptableObject de personaje agrupa mallas, materiales e iconos. Un mismo componente aplica esa configuración al modelo y a la interfaz, lo que permite añadir variantes desde el editor.',
      technologies: ['Unity', 'ScriptableObjects'],
    },
    {
      title: 'Presentación del resultado',
      description:
        'El controlador de partida emite un evento con el índice del ganador. La interfaz usa ese dato para mostrar quién ganó y mantiene separada la presentación de la lógica que resuelve la partida.',
      technologies: ['C#'],
    },
  ],
  media: [
    {
      kind: 'external-video',
      href: 'https://www.youtube.com/watch?v=lPhwf8N0VB4',
      caption: 'Gameplay de Recipe Rumble · video compartido en itch.io',
    },
    {
      kind: 'image',
      src: recipeKitchen,
      alt: 'Vista aérea de una cocina con jugadores alrededor de una mesa de ingredientes.',
      caption: 'Vista general de la cocina',
    },
    {
      kind: 'image',
      src: recipeIngredients,
      alt: 'Dos personajes se cruzan junto al mostrador con platos e ingredientes.',
      caption: 'Mesa de ingredientes durante la partida',
    },
    {
      kind: 'image',
      src: recipeStations,
      alt: 'Escenario de cocina con mostradores, pedidos en pantalla y un jugador cerca de la zona de entrega.',
      caption: 'Estaciones de preparación y entrega',
    },
  ],
  links: [
    {
      kind: 'play',
      label: 'Ver demo en itch.io',
      href: 'https://atraxxdev.itch.io/recipe-rumble',
    },
  ],
} satisfies Project;

export const realProjects: Project[] = [
  featuredProject,
  {
    slug: 'portafolio-web',
    status: 'published',
    release: 'production',
    title: 'Portafolio Web',
    category: 'web',
    projectType: 'website',
    contentStatus: 'verified',
    organization: 'personal',
    role: 'Desarrollo frontend',
    genre: 'Portafolio personal',
    summary:
      'Sitio personal para presentar proyectos, habilidades y experiencia en una interfaz adaptable.',
    description:
      'La primera edición de mi portafolio reúne perfil, CV, habilidades, proyectos y vías de contacto en una sola página. Cada proyecto tiene una ficha breve con captura, herramientas y enlace cuando hay una versión publicada.',
    objectives: [
      'Permitir recorrer el perfil y consultar el trabajo desde distintos tamaños de pantalla.',
      'Facilitar que un visitante encuentre proyectos de videojuegos o desarrollo web desde el mismo catálogo.',
    ],
    contributions: [
      'Construí la navegación adaptable y organicé el perfil, el CV y las vías de contacto.',
      'Implementé filtros por categoría en el catálogo y pestañas para alternar entre tecnologías y herramientas.',
      'Añadí una presentación animada en la portada y publiqué el sitio en GitHub Pages.',
    ],
    technicalChallenge:
      'El contenido tenía que quedar accesible desde una sola página en escritorio y móvil, con interacciones como el menú, los filtros y las pestañas funcionando sobre una publicación estática.',
    results:
      'La edición original sigue disponible en GitHub Pages. Desde allí se puede descargar el CV, filtrar el catálogo y consultar el perfil y las vías de contacto.',
    platform: 'Web',
    framework: 'Tailwind CSS',
    technologies: ['HTML', 'Tailwind', 'JavaScript'],
    cover: {
      kind: 'image',
      src: portfolioImage,
      alt: 'Portada original del portafolio de Elliot con retrato sobre fondo morado.',
      caption: 'Portada de la edición anterior.',
    },
    modules: [
      {
        title: 'Navegación y jerarquía visual',
        description:
          'Las utilidades de Tailwind adaptan la distribución al espacio disponible. El menú móvil y los enlaces de sección permiten llegar directamente al bloque que interesa.',
        technologies: ['HTML', 'Tailwind', 'JavaScript'],
      },
      {
        title: 'Filtros y vistas de habilidades',
        description:
          'El catálogo cambia las tarjetas visibles según la categoría seleccionada. Las áreas de tecnologías y herramientas se alternan en el cliente con un módulo independiente.',
        technologies: ['JavaScript'],
      },
    ],
    media: [
      {
        kind: 'video',
        src: '/media/projects/portafolio-web.mp4',
        caption:
          'Recorrido de la edición original · portada, habilidades y proyectos',
      },
      ...websiteScreenshots.portfolio,
    ],
    links: [
      {
        kind: 'website',
        label: 'Abrir portafolio original',
        href: 'https://atraxxdev.github.io/Portafolio-Web/',
      },
    ],
  },
  {
    slug: 'pagina-institucional',
    organization: 'alphyfyStudios',
    status: 'published',
    release: 'production',
    title: 'TECSUM — Sitio institucional',
    role: 'Desarrollo web e integración de formularios',
    genre: 'Educación y admisiones',
    category: 'web',
    projectType: 'institutional',
    contentStatus: 'verified',
    scope: 'Frontend y backend de la edición documentada',
    summary:
      'Portal educativo con información de carreras, servicios y un formulario conectado a Google Sheets.',
    description:
      'La versión documentada del sitio de TECSUM reúne la oferta académica, los servicios y los canales de contacto. El recorrido permite conocer las opciones de bachillerato y especialidades, consultar los planteles y solicitar información.',
    objectives: [
      'Facilitar la consulta de carreras y servicios.',
      'Reunir las solicitudes de información en Google Sheets.',
    ],
    contributions: [
      'Organicé la oferta académica en secciones de programas, beneficios y servicios. Desarrollé la navegación y la presentación adaptable para que cada ruta condujera a la información de admisiones.',
      'Integré un formulario de consultas con Google Sheets para centralizar los mensajes recibidos.',
    ],
    technicalChallenge:
      'El sitio necesitaba organizar varias ramas de la oferta educativa y conectar la consulta de esa información con un formulario que entregara los mensajes a la institución.',
    results:
      'La edición documentada reunió la oferta y los canales de contacto en un sitio adaptable. La galería permite comparar la web vigente con las capturas de archivo. El video recorre la edición anterior.',
    platform: 'Web',
    framework: 'Eleventy',
    technologies: [
      '11ty',
      'JavaScript',
      'HTML',
      'CSS',
      'Bootstrap 5',
      'Google Sheets',
    ],
    cover: websiteScreenshots.tecsum[0],
    modules: [
      {
        title: 'Información académica',
        description:
          'La navegación agrupa bachilleratos, especialidades, licenciaturas y planteles. La portada resume opciones de estudio y los beneficios de cursar el bachillerato en la institución.',
        technologies: ['11ty', 'Bootstrap 5'],
      },
      {
        title: 'Recepción de consultas',
        description:
          'El formulario recoge solicitudes desde la web y las registra en una hoja de Google Sheets para que la institución pueda consultarlas desde un mismo lugar.',
        technologies: ['JavaScript', 'Google Sheets'],
      },
      {
        title: 'Planteles y admisiones en la edición vigente',
        description:
          'La navegación enlaza los programas educativos y las sedes de Naucalpan, Tlalnepantla y Nicolás Romero. El aspirante puede indicar el plantel y el programa de interés en la solicitud de información.',
      },
    ],
    media: [
      {
        kind: 'video',
        src: '/media/projects/pagina-institucional.mp4',
        caption:
          'Recorrido de la captura archivada · portada y oferta académica de TECSUM',
      },
      ...websiteScreenshots.tecsum,
      {
        kind: 'image',
        src: institutionImage,
        alt: 'Portada original de TECSUM con sus logotipos, navegación y opciones de bachillerato.',
        caption: 'Portada archivada de TECSUM',
      },
      {
        kind: 'image',
        src: institutionPrograms,
        alt: 'Detalle del cartel con opciones de bachillerato tecnológico y con diplomado.',
        caption: 'Detalle de la oferta académica',
      },
      {
        kind: 'image',
        src: institutionBenefits,
        alt: 'Detalle del inicio de la sección Ventajas de estudiar con nosotros.',
        caption: 'Detalle de la sección de beneficios',
      },
    ],
    links: [
      {
        kind: 'website',
        label: 'Visitar el sitio institucional actual',
        href: 'https://tecsum.edu.mx/',
      },
      {
        kind: 'resource',
        label: 'Ficha de Alphyfy Studios',
        href: 'https://alphyfystudios.com/proyectos/tecsum/',
      },
    ],
  },
];
