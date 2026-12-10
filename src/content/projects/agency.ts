import type { Project } from './model';
import { websiteScreenshots } from './screenshots';

const agencySite = {
  organization: 'alphyfyStudios',
  category: 'web',
  platform: 'Web',
  status: 'published',
  release: 'production',
  contentStatus: 'verified',
  role: null,
} satisfies Partial<Project>;

export const agencyProjects: Project[] = [
  {
    ...agencySite,
    slug: 'puppy-chic-website',
    title: 'Puppy Chic Spa Canino',
    projectType: 'business',
    genre: 'Estética canina',
    framework: 'Astro',
    technologies: ['Astro', 'Tailwind CSS'],
    summary:
      'Servicios de estética canina, galería de mascotas y solicitudes de cita en una misma web.',
    description:
      'Antes de solicitar una cita, quien visita Puppy Chic puede conocer a los groomers, revisar sus certificaciones y ver ejemplos de los tratamientos. Alphyfy Studios organizó ese recorrido alrededor de los servicios del spa.',
    objectives: [
      'Ayudar a elegir un tratamiento y facilitar el primer contacto con el equipo.',
    ],
    contributions: [
      'Estructuré la web para que la consulta de tratamientos y del equipo condujera a la solicitud de cita.',
      'Construí la galería de mascotas, las fichas del equipo y sus certificaciones, y el formulario para seleccionar el servicio de interés.',
    ],
    technicalChallenge:
      'La galería y las credenciales del equipo debían ayudar a elegir un servicio sin alargar el recorrido hasta la cita. Organicé el contenido en secciones con entradas directas al formulario.',
    modules: [
      {
        title: 'Servicios y equipo',
        description:
          'Los tratamientos tienen un espacio propio. Los perfiles del equipo y sus reconocimientos permiten conocer a las personas detrás del servicio.',
      },
      {
        title: 'Galería de mascotas',
        description:
          'Los retratos muestran el trabajo realizado. Las preguntas frecuentes resuelven dudas antes de avanzar a la solicitud.',
      },
      {
        title: 'Solicitud de cita',
        description:
          'Desde la portada se llega al formulario para indicar el servicio deseado y dejar los datos de contacto.',
      },
    ],
    results:
      'El visitante puede pasar de consultar ejemplos de grooming a solicitar la atención del spa desde el móvil o el escritorio.',
    cover: websiteScreenshots.puppy[0],
    media: websiteScreenshots.puppy,
    links: [
      {
        kind: 'website',
        label: 'Visitar Puppy Chic',
        href: 'https://www.puppychicspa.com/',
      },
      {
        kind: 'resource',
        label: 'Ficha de Alphyfy Studios',
        href: 'https://alphyfystudios.com/proyectos/puppy-chic/',
      },
    ],
  },
  {
    ...agencySite,
    slug: 'las-marys-website',
    title: 'Las Marys',
    projectType: 'restaurant',
    genre: 'Gastronomía y pedidos en línea',
    framework: 'Astro',
    technologies: ['Astro', 'Tailwind CSS', 'JavaScript'],
    summary:
      'Carta digital y tienda con personalización de platillos, carrito y pedidos por WhatsApp.',
    description:
      'Alphyfy Studios desarrolló la web y la tienda de Las Marys. En el catálogo de pedidos, el cliente elige platillos, ajusta las opciones y revisa el carrito. Al confirmar, la tienda prepara un mensaje con el pedido completo para enviarlo al restaurante por WhatsApp.',
    objectives: [
      'Acortar el recorrido entre descubrir el restaurante, elegir de la carta y contactar al equipo.',
    ],
    contributions: [
      'Diseñé el recorrido desde la carta del restaurante hasta el catálogo de pedidos. Implementé categorías, búsqueda por nombre y fichas configurables.',
      'Programé el carrito para editar opciones y cantidades, calcular los extras y convertir el pedido confirmado en un mensaje listo para WhatsApp.',
    ],
    technicalChallenge:
      'Dos pedidos del mismo platillo pueden llevar variantes y extras diferentes. El carrito debía conservar cada configuración y reflejarla en el total y en el mensaje que recibe el restaurante.',
    modules: [
      {
        title: 'Historia y cocina',
        description:
          'La portada introduce el café y da acceso a la historia del negocio. El menú tiene su propia entrada en la navegación.',
      },
      {
        title: 'Carta digital',
        description:
          'El visitante puede abrir la carta desde la portada o llegar a la sección de menú mientras recorre la página.',
      },
      {
        title: 'Personalización y carrito',
        description:
          'La tienda organiza los productos por categoría y permite buscarlos por nombre. Las fichas de producto validan las opciones obligatorias y calculan los extras. El carrito permite editar configuraciones y cantidades antes de confirmar.',
      },
      {
        title: 'Confirmación por WhatsApp',
        description:
          'Después de validar el nombre, la dirección, el método de pago y el carrito, la tienda prepara un mensaje con productos, cantidades, opciones, notas y total. El cliente confirma el envío desde WhatsApp.',
      },
    ],
    results:
      'El restaurante recibe el detalle de cada pedido en su canal habitual. El flujo reúne en una sola tienda la carta, la configuración de productos y el resumen de compra.',
    cover: websiteScreenshots.marys[0],
    media: websiteScreenshots.marys,
    links: [
      {
        kind: 'website',
        label: 'Visitar Las Marys',
        href: 'https://lasmarys.com/',
      },
      {
        kind: 'resource',
        label: 'Ver tienda de pedidos',
        href: 'https://lasmarys.com/delivery/',
      },
      {
        kind: 'resource',
        label: 'Ficha de Alphyfy Studios',
        href: 'https://alphyfystudios.com/proyectos/las-marys/',
      },
    ],
  },
  {
    ...agencySite,
    slug: 'leva-entertainment-website',
    title: 'Leva Entertainment',
    projectType: 'studio',
    genre: 'Catálogo bilingüe de videojuegos',
    framework: 'Astro',
    technologies: ['Astro', 'Tailwind CSS', 'TypeScript'],
    summary:
      'Web bilingüe de un estudio indie con fichas de juegos, tráilers y enlaces a sus tiendas.',
    description:
      'Leva necesitaba un lugar donde presentar su trabajo a públicos de habla hispana e inglesa. Alphyfy Studios desarrolló el sitio para recorrer su catálogo y llegar a las páginas oficiales de cada juego. Los videojuegos pertenecen al equipo de Leva.',
    objectives: [
      'Conectar el descubrimiento de un juego con su tráiler y la plataforma donde seguirlo o jugarlo.',
    ],
    contributions: [
      'Organicé la navegación en español e inglés y la entrada al catálogo desde la presentación del estudio.',
      'Construí las fichas de Livina: Music For Your Heart y 9 Lives con sus tráilers y enlaces a Steam o itch.io según el título.',
    ],
    technicalChallenge:
      'La navegación debía funcionar en dos idiomas y mantener claro qué tráiler y qué tienda correspondían a cada juego. Cada título tiene su propia ficha con esos accesos.',
    modules: [
      {
        title: 'Entrada por idioma',
        description:
          'La primera pantalla permite elegir español o inglés antes de entrar a la presentación del estudio.',
      },
      {
        title: 'Un recorrido por juego',
        description:
          'Livina: Music For Your Heart y 9 Lives cuentan con fichas propias. Cada una concentra la presentación del título y su tráiler.',
      },
      {
        title: 'De la ficha a la tienda',
        description:
          'Los accesos a Steam o itch.io acompañan al juego correspondiente, de modo que el visitante puede continuar directamente en su plataforma.',
      },
    ],
    results:
      'El estudio dispone de un catálogo bilingüe donde cada juego conserva su identidad, sus materiales y el acceso a su tienda.',
    cover: websiteScreenshots.leva[0],
    media: websiteScreenshots.leva,
    links: [
      {
        kind: 'website',
        label: 'Visitar Leva Entertainment',
        href: 'https://www.levaentertainment.com/',
      },
      {
        kind: 'resource',
        label: 'Ficha de Alphyfy Studios',
        href: 'https://alphyfystudios.com/proyectos/leva-entertainment/',
      },
    ],
  },
  {
    ...agencySite,
    slug: 'hidromiel-yggdrasil-website',
    title: 'Hidromiel Yggdrasil',
    projectType: 'brand',
    genre: 'Hidromiel artesanal',
    framework: 'Astro',
    technologies: ['Astro', 'Tailwind CSS'],
    summary:
      'Catálogo de hidromiel artesanal con variedades, crónicas de festivales y contacto directo.',
    description:
      'La web desarrollada por Alphyfy Studios reúne las bebidas de Yggdrasil y la historia de la marca. Su identidad visual nórdica acompaña tanto las fichas de producto como los relatos de sus encuentros con la comunidad.',
    objectives: [
      'Permitir explorar la colección y consultar a la marca sobre una variedad concreta.',
    ],
    contributions: [
      'Construí el catálogo de hidromiel con fichas que reúnen fotografías y descripciones de cada variedad.',
      'Organicé las crónicas y relatos en espacios editoriales propios e integré el acceso a WhatsApp para las consultas de producto.',
    ],
    technicalChallenge:
      'El catálogo, las crónicas y los relatos debían convivir en la misma web. Separé sus recorridos de navegación para que el visitante pudiera llegar a una bebida concreta o seguir explorando el contenido editorial.',
    modules: [
      {
        title: 'Colección y variedades',
        description:
          'Midgard, Vanir Blut y Berserker se presentan con imágenes y descripciones que permiten distinguir las hidromieles.',
      },
      {
        title: 'Festivales e historias',
        description:
          'Las crónicas de festivales y las Historias del Norte amplían el catálogo con contenido editorial de la marca.',
      },
      {
        title: 'Consultas de producto',
        description:
          'El acceso a WhatsApp permite preguntar directamente por las variedades que aparecen en la colección.',
      },
    ],
    results:
      'La marca dispone de un catálogo público para compartir sus variedades y recibir consultas desde la web.',
    cover: websiteScreenshots.hydromel[0],
    media: websiteScreenshots.hydromel,
    links: [
      {
        kind: 'website',
        label: 'Visitar Hidromiel Yggdrasil',
        href: 'https://hidromielyggdrasil.com/',
      },
      {
        kind: 'resource',
        label: 'Ficha de Alphyfy Studios',
        href: 'https://alphyfystudios.com/proyectos/hidromiel-yggdrasil/',
      },
    ],
  },
  {
    ...agencySite,
    slug: 'alphyfy-studios-website',
    featuredOrder: 6,
    title: 'Alphyfy Studios',
    projectType: 'agency',
    genre: 'Servicios digitales y portafolio',
    framework: 'Astro',
    technologies: ['Astro', 'Tailwind CSS'],
    role: 'Fundador y desarrollador',
    scope: 'Proyecto interno',
    summary:
      'Sitio oficial de mi estudio de desarrollo web, diseño e identidad corporativa.',
    description:
      'Alphyfy Studios es mi marca de soluciones digitales. Su sitio presenta al equipo y permite recorrer los servicios, consultar trabajos para clientes y plantear un nuevo encargo desde el mismo punto de entrada.',
    contributions: [
      'Diseñé la estructura del sitio para conectar los servicios del estudio con los trabajos publicados y las vías de contacto.',
      'Construí las páginas de servicios, el catálogo de clientes y el formulario para iniciar un encargo por correo o WhatsApp.',
    ],
    modules: [
      {
        title: 'Del estudio a sus servicios',
        description:
          'La portada presenta la agencia y a su equipo. Cada servicio dispone de información de detalle para explicar el trabajo ofrecido.',
      },
      {
        title: 'Catálogo de clientes',
        description:
          'La página de desarrollo web vincula cada marca con su sitio publicado y su ficha de proyecto cuando están disponibles.',
      },
      {
        title: 'Primer contacto',
        description:
          'Las preguntas frecuentes y el formulario acompañan al visitante hasta la elección de contacto por correo o WhatsApp.',
      },
      {
        title: 'Del prototipo a la web',
        description:
          'En los encargos que comienzan con un prototipo, preparo en Figma la estructura de las secciones y los recorridos principales. Presento esa propuesta al cliente y uso sus comentarios para ajustar el diseño antes de empezar el desarrollo.',
      },
    ],
    results:
      'La agencia cuenta con una referencia pública que conecta servicios, trabajos y vías de contacto en escritorio y móvil.',
    cover: websiteScreenshots.agency[0],
    media: websiteScreenshots.agency,
    links: [
      {
        kind: 'website',
        label: 'Visitar Alphyfy Studios',
        href: 'https://alphyfystudios.com/',
      },
      {
        kind: 'resource',
        label: 'Catálogo de desarrollo web',
        href: 'https://alphyfystudios.com/WebService/',
      },
    ],
  },
];

const pendingSites = [
  { slug: 'extrano-mundo-de-paf', title: 'El Extraño Mundo de Paf' },
  { slug: 'alfa-soluciones-contables', title: 'Alfa Soluciones Contables' },
];
export const draftSites: Project[] = pendingSites.map(({ slug, title }) => ({
  slug,
  title,
  category: 'web',
  organization: 'alphyfyStudios',
  projectType: 'website',
  contentStatus: 'draft',
  status: 'unreleased',
  role: null,
  genre: null,
  platform: 'Web',
  framework: 'Astro',
  technologies: ['Astro', 'Tailwind CSS'],
  summary:
    'Sitio pendiente en el catálogo de desarrollo web de Alphyfy Studios.',
  description:
    'La agencia identifica a ' +
    title +
    ' en su directorio de clientes. Quedan por confirmar el alcance del sitio, la participación individual y los recursos autorizados.',
}));
