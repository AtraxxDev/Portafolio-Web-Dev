import recipeImage from '@/assets/images/Project-GameDev-1.png';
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
    release: 'maintained',
    title: 'Portafolio Web',
    category: 'web',
    projectType: 'website',
    contentStatus: 'verified',
    organization: 'personal',
    role: 'Diseño y desarrollo frontend',
    genre: 'Portafolio personal',
    summary:
      'Portafolio de AtraxxDev con un carrusel de gameplay, un catálogo de proyectos y casos de estudio técnicos.',
    description:
      'Este es el sitio donde presento mi trabajo en videojuegos, software y desarrollo web. La portada muestra gameplay de Recipe Rumble y ZigZen. Desde el catálogo se puede buscar por nombre o filtrar por categoría. Cada caso reúne mi contribución, las decisiones técnicas y el material visual disponible.',
    objectives: [
      'Mostrar el gameplay desde que se abre el sitio y dar acceso al caso de estudio de cada juego destacado.',
      'Facilitar la consulta de proyectos, trayectoria, CV y formas de contacto tanto en móvil como en escritorio.',
    ],
    contributions: [
      'Diseñé la interfaz adaptable y construí el carrusel de gameplay con videos silenciosos, transiciones y selección manual.',
      'Implementé la búsqueda, los filtros y la paginación del catálogo. Organicé los casos de estudio con una ficha reutilizable, galerías ampliables y navegación entre proyectos.',
      'Integré el perfil, la trayectoria, la descarga del CV y el formulario que prepara el mensaje para correo o WhatsApp. Configuré la publicación desde main con GitHub Actions.',
    ],
    technicalChallenge:
      'GitHub Pages sirve archivos estáticos bajo la ruta del repositorio. Las fichas tenían que abrirse desde una URL directa y sus recursos, como el CV y los videos, debían cargar bajo el mismo prefijo.',
    results:
      'Esta versión está publicada en GitHub Pages y se actualiza desde main. Se puede explorar el catálogo, abrir cada caso por su URL, descargar el CV y consultar el perfil y los canales de contacto desde móvil y escritorio.',
    platform: 'Web',
    framework: 'Next.js App Router',
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'GitHub Actions',
    ],
    cover: websiteScreenshots.portfolio[0],
    modules: [
      {
        title: 'Carrusel de gameplay',
        description:
          'El carrusel alterna los juegos cada diez segundos. Solo el video activo se reproduce y cada juego tiene un fotograma de respaldo para la carga y para visitantes que prefieren reducir el movimiento.',
        technologies: ['React', 'TypeScript'],
      },
      {
        title: 'Catálogo y fichas reutilizables',
        description:
          'El catálogo en TypeScript alimenta las tarjetas, la búsqueda y las rutas de los casos. Cada ficha usa los mismos componentes para presentar datos, aportes y capturas, con espacio para un video cuando el proyecto dispone de uno.',
        technologies: ['Next.js', 'TypeScript'],
      },
      {
        title: 'Exportación y despliegue estático',
        description:
          'Next.js genera una página HTML por cada caso de estudio. La compilación aplica el prefijo de Pages a las rutas públicas y GitHub Actions publica la exportación al recibir cambios en main.',
        technologies: ['Next.js', 'GitHub Actions', 'GitHub Pages'],
      },
    ],
    media: websiteScreenshots.portfolio,
    links: [
      {
        kind: 'website',
        label: 'Ver portafolio actual',
        href: 'https://atraxxdev.github.io/Portafolio-Web-Dev/',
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
