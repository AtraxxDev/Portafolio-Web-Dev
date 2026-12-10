import type { Project } from './model';
import {
  anotaoCover,
  credentialsCover,
  websiteScreenshots,
} from './screenshots';
import {
  connectMiniGameCover,
  gameVisuals,
  hearthatchHeader,
} from './game-visuals';

export const professionalProjects: Project[] = [
  {
    slug: 'hearthatch',
    title: 'HeartHatch',
    category: 'game',
    organization: 'pinkBearGames',
    projectType: 'game',
    status: 'development',
    contentStatus: 'verified',
    featuredOrder: 1,
    role: 'Lead Programmer',
    platform: 'PC · Windows',
    framework: 'Unity',
    genre: 'Simulación social y cuidado animal',
    technologies: ['Unity', 'C#', 'New Input System'],
    summary:
      'Juego social isométrico sobre el cuidado y la liberación de especies en peligro de extinción.',
    description:
      'En HeartHatch llegas a un centro de conservación como cuidador. Las misiones enseñan el proceso desde la llegada de un huevo hasta la liberación del animal. A medida que llegan nuevas especies en peligro de extinción, aprendes cómo alimentarlas, atender enfermedades y administrar sus tratamientos. El juego sigue en desarrollo en Pink Bear Games.',
    contributions: [
      'Implementé desde cero el movimiento isométrico y las interacciones con personajes y elementos del escenario.',
      'Desarrollé los sistemas de criaturas, alimentación, vínculo y salud, además de las transiciones entre localizaciones.',
      'Desde el inicio del proyecto programé el FadeSystem para los diálogos y el sistema monetario de la economía del juego.',
      'Apliqué patrones de diseño para separar responsabilidades en los sistemas de gameplay.',
    ],
    challenges: [
      {
        problem: 'Profundidad visual y colisiones en movimiento isométrico',
        solution:
          'Organicé los sprites en capas de renderizado para resolver qué se dibuja delante o detrás del personaje. También reduje las cápsulas de colisión para ajustar el espacio físico al recorrido entre los elementos del escenario.',
      },
    ],
    modules: [
      {
        title: 'Movimiento en ocho direcciones',
        description:
          'El personaje se desplaza en ocho direcciones sobre una vista isométrica. Adapté el movimiento a esa perspectiva para recorrer el escenario.',
      },
      {
        title: 'Entrada del jugador',
        description:
          'Integré el New Input System de Unity para gestionar los controles de movimiento y las acciones de interacción.',
        technologies: ['New Input System'],
      },
      {
        title: 'Interacción con NPC y entorno',
        description:
          'El jugador puede interactuar tanto con personajes como con elementos del mundo. Implementé el sistema que hace disponibles estas acciones.',
      },
      {
        title: 'Diálogo y FadeSystem',
        description:
          'Programé las conversaciones que guían al cuidador y un sistema reutilizable de fundidos para las transiciones de diálogo.',
      },
      {
        title: 'Criaturas y especies',
        description:
          'Implementé sistemas para representar las criaturas y sus especies dentro de la experiencia de juego.',
      },
      {
        title: 'Alimentación y vínculo',
        description:
          'El jugador puede alimentar a las criaturas. El sistema de vínculo representa la relación que mantiene con ellas.',
      },
      {
        title: 'Salud y enfermedad',
        description:
          'Desarrollé el sistema que representa la salud y la enfermedad de los animales. Las misiones enseñan cuándo requieren atención y medicina.',
      },
      {
        title: 'Economía del juego',
        description:
          'Implementé el sistema monetario con el que el juego representa compras como la comida para animales.',
      },
      {
        title: 'Transiciones de localización',
        description:
          'Implementé la entrada y salida de edificios y el paso entre localizaciones para que el recorrido continúe al cambiar de área.',
      },
    ],
    results:
      'Las capturas muestran parte del trabajo inicial, con navegación isométrica, diálogos y misiones de cuidado en exteriores y en la clínica.',
    cover: gameVisuals.hearthatch[0],
    headerCover: hearthatchHeader,
    galleryTitle: 'Capturas de juego',
    media: gameVisuals.hearthatch,
  },
  {
    slug: 'color-connection-mini-game',
    title: 'Connect MiniGame',
    genre: 'Rompecabezas de conexiones',
    category: 'game',
    organization: 'bigMonsterGames',
    projectType: 'mobileMiniGame',
    contentStatus: 'verified',
    status: 'archived',
    release: 'unreleased',
    featuredOrder: 3,
    platform: 'Android',
    role: 'Game Developer',
    framework: 'Unity',
    technologies: ['Unity', 'C#', 'Tilemap'],
    summary:
      'Rompecabezas Android de iconos iguales y niveles aleatorios sobre un tablero construido con Tilemap.',
    description:
      'Desarrollé Connect MiniGame para BigMonsterGames como parte de un juego que ayudaba a gestionar las finanzas personales. El jugador trazaba rutas sobre la cuadrícula para conectar pares de iconos iguales. Trabajé en el minijuego durante mi etapa de estudiante y el proyecto quedó sin publicar.',
    contributions: [
      'Implementé el tablero, la colocación de los iconos y las variantes de nivel que podían aparecer de forma aleatoria.',
      'Programé el trazado del jugador, la gestión de las rutas y la comprobación de las conexiones.',
    ],
    challenges: [
      {
        problem: 'Construcción del tablero y trazado con Tilemap',
        solution:
          'Usé las celdas del Tilemap como referencia común para colocar los iconos, registrar el recorrido y comprobar que la conexión llegara a su pareja.',
      },
    ],
    modules: [
      {
        title: 'Tablero y niveles aleatorios',
        description:
          'La cuadrícula de Tilemap da una referencia común para distribuir los iconos y registrar los trazos. Trabajé en las distintas configuraciones de nivel que el minijuego podía mostrar al azar.',
        technologies: ['Tilemap'],
      },
      {
        title: 'Trazado y gestión de rutas',
        description:
          'El jugador dibuja el camino entre dos iconos. La lógica de rutas registra el recorrido por las celdas y comprueba la pareja al terminar.',
      },
      {
        title: 'Validación de conexiones',
        description:
          'El sistema comprueba que los dos extremos de un trazo correspondan a iconos iguales.',
      },
    ],
    results:
      'El prototipo reúne la selección de niveles, el trazado táctil y la validación de pares de iconos en Android.',
    learnings: [
      'Aprendí a modelar el tablero con Tilemap y conectar la interacción táctil con las reglas de las celdas.',
    ],
    cover: connectMiniGameCover,
    galleryTitle: 'Tableros y conexiones',
    media: gameVisuals.connect,
  },
  {
    slug: 'time-management-mobile-game',
    title: 'TimeManagment Mobile Game',
    genre: 'Gestión del tiempo',
    category: 'game',
    organization: 'oneSimpleGame',
    projectType: 'adaptation',
    contentStatus: 'verified',
    status: 'archived',
    release: 'unreleased',
    platform: 'Android',
    role: 'Adaptación de gameplay y reskin',
    framework: 'Unity',
    technologies: ['Unity', 'C#', 'Firebase'],
    summary:
      'Adaptación de un juego Android de gestión de tiempo con integración de modelos y soporte de Safe Areas.',
    description:
      'En este juego de 1 Simple Game, el jugador recibe pedidos, se mueve entre estaciones de trabajo y prepara productos para los clientes. La adaptación partió de los sistemas de un juego previo del estudio y quedó archivada.',
    contributions: [
      'Adapté recursos y componentes existentes e integré nuevos modelos 3D.',
      'Ajusté comportamientos de gameplay y desarrollé un script de adaptación de interfaz para distintas configuraciones de pantalla.',
    ],
    modules: [
      {
        title: 'Reskin e integración de modelos',
        description:
          'Ajusté los modelos nuevos para que pudieran utilizarse en los sistemas existentes. El cambio de presentación requería comprobar también el comportamiento de esos elementos durante el juego.',
      },
      {
        title: 'Adaptación del gameplay',
        description:
          'Trabajé sobre las mecánicas heredadas del estudio, adaptando la lógica que conecta los elementos nuevos con el ciclo de atención de pedidos.',
      },
      {
        title: 'Pantallas móviles y Safe Areas',
        description:
          'Desarrollé un script para adaptar los elementos de interfaz al espacio disponible y respetar las zonas seguras de distintos dispositivos Android.',
      },
    ],
    results:
      'La adaptación incorporó los modelos nuevos y el soporte de pantallas móviles. El juego quedó sin publicar.',
    cover: gameVisuals.timeManagement[0],
    galleryTitle: 'Ilustraciones del grayboxing',
    galleryDescription:
      'Estas imágenes son ilustrativas y representan cómo era el juego en su etapa de grayboxing. El estudio no permite publicar capturas del proyecto.',
    media: gameVisuals.timeManagement,
  },
  {
    slug: 'anotao',
    title: 'Anotao',
    genre: 'Productividad y gestión de tareas',
    category: 'software',
    organization: 'alphyfyStudios',
    projectType: 'pwa',
    role: 'Desarrollador individual',
    status: 'published',
    release: 'maintained',
    contentStatus: 'verified',
    featuredOrder: 4,
    platform: 'Web y móvil',
    framework: 'React',
    technologies: [
      'React',
      'TypeScript',
      'Firebase',
      'Vite',
      'Tailwind CSS',
      'PWA',
    ],
    summary:
      'Aplicación web progresiva de Alphyfy Studios para organizar proyectos y tareas desde el móvil.',
    description:
      'Desarrollé Anotao de forma individual para gestionar tareas y proyectos con una experiencia orientada al teléfono. La aplicación está disponible y sigo trabajando en actualizaciones a partir del uso del producto.',
    objectives: [
      'Facilitar la consulta y la gestión de trabajo desde pantallas pequeñas.',
    ],
    contributions: [
      'Diseñé y desarrollé la interfaz para organizar carpetas, proyectos y tareas con fechas, prioridades y subtareas desde móvil y escritorio.',
      'Construí las vistas Inicio, Hoy y Semana, y las distintas formas de recorrer un proyecto, como el tablero Kanban, el calendario y la lista.',
      'Integré el acceso por cuenta y la sincronización con Firestore. Añadí la instalación como aplicación web y el guardado local de cambios pendientes.',
    ],
    technicalChallenge:
      'Una tarea debe conservar los cambios hechos durante un corte de conexión. Guardé una copia de trabajo por cuenta y agrupé las ediciones pendientes por documento. La cola conserva cada cambio hasta que Firestore confirma que quedó guardado.',
    modules: [
      {
        title: 'Carpetas, proyectos y tareas',
        description:
          'Las carpetas se pueden anidar y agrupan proyectos. Las tareas incluyen prioridades, fechas y subtareas. El trabajo se puede consultar en Inicio, Hoy y Semana, o visualizar con tarjetas, Kanban, calendario y lista compacta.',
      },
      {
        title: 'Cuenta y almacenamiento',
        description:
          'Firebase Authentication gestiona la sesión. Firestore guarda el perfil, las carpetas, los proyectos y las tareas en documentos de cada cuenta.',
      },
      {
        title: 'Instalación y sincronización',
        description:
          'El service worker conserva la interfaz. Una cuenta que ya se abrió en el dispositivo puede consultar su copia de trabajo sin conexión. Las ediciones pendientes se guardan localmente por documento y se retiran de la cola cuando Firestore confirma los cambios.',
      },
    ],
    results:
      'Anotao está publicada como aplicación web instalable. Se puede organizar el trabajo desde el navegador o instalarla en un dispositivo compatible. Una cuenta que ya se abrió en ese dispositivo puede seguir consultando y editando sus tareas sin conexión y recuperar la sincronización cuando vuelve la red.',
    metric: {
      value: 5,
      label: 'usuarios activos',
      source: 'Cifra reportada por el desarrollador',
    },
    cover: anotaoCover,
    galleryTitle: 'Interfaz con datos de demostración',
    media: websiteScreenshots.anotao,
    links: [
      {
        kind: 'website',
        label: 'Visitar Anotao',
        href: 'https://anotao.alphyfystudios.com/',
      },
    ],
  },
  {
    slug: 'tecsum-control-acceso',
    title: 'TECSUM — Sistema de Control de Acceso y Credenciales',
    organization: 'tecsum',
    role: null,
    genre: 'Control de acceso escolar',
    status: 'internal',
    category: 'software',
    projectType: 'institutionalApp',
    contentStatus: 'verified',
    featuredOrder: 5,
    platform: 'Web y tablets',
    scope: 'Sistema institucional privado',
    framework: 'React',
    technologies: [
      'React',
      'TypeScript',
      'Firebase',
      'PHP',
      'MariaDB',
      'IndexedDB',
      'PWA',
    ],
    summary:
      'Aplicación institucional para gestionar alumnos y planteles, verificar credenciales QR y vincular tablets.',
    description:
      'La institución administra alumnos y credenciales desde un panel autenticado. Las tablets se vinculan al sistema para la operación con credenciales escolares. La aplicación contempla varios planteles y el trabajo tanto con conexión como sin ella.',
    objectives: [
      'Centralizar la gestión de alumnos de distintos planteles y facilitar la verificación de sus credenciales.',
    ],
    contributions: [
      'Desarrollé el panel para gestionar alumnos, docentes y personal administrativo por plantel, con filtros e importación de registros desde Excel.',
      'Implementé el lector QR y la vinculación de tablets para que cada dispositivo trabaje con la información del plantel que le corresponde.',
      'Construí la configuración de horarios de entrada y salida y los reportes de movimientos con exportación a Excel por plantel y grupo.',
    ],
    technicalChallenge:
      'El registro de accesos debía seguir funcionando cuando una tablet se quedara sin conexión. El lector guarda localmente los datos necesarios para verificar credenciales y conserva los movimientos pendientes hasta que puede enviarlos al servidor.',
    modules: [
      {
        title: 'Panel administrativo y acceso',
        description:
          'El inicio de sesión da acceso a la interfaz administrativa. Desde el panel se consulta la información y se realiza el alta y la gestión de alumnos.',
      },
      {
        title: 'Gestión por plantel',
        description:
          'El panel separa la gestión por plantel, con filtros para alumnos, profesores y administrativos e importación de personas desde Excel.',
      },
      {
        title: 'Horarios y reportes',
        description:
          'Los horarios semanales permiten distinguir automáticamente las franjas de entrada y salida. Los reportes reúnen el resumen del día y el detalle de movimientos en libros de Excel por plantel y grupo.',
      },
      {
        title: 'Lectura de credenciales QR',
        description:
          'La aplicación lee códigos QR para verificar las credenciales escolares durante el control de acceso.',
      },
      {
        title: 'Vinculación de tablets',
        description:
          'El sistema genera un token para conectar una tablet con la aplicación institucional.',
      },
      {
        title: 'Aplicación y datos',
        description:
          'El frontend usa React y TypeScript. Firebase y Firestore sostienen la autenticación y los datos de las credenciales. La API en PHP y MariaDB gestionan los movimientos, horarios y reportes operativos.',
      },
      {
        title: 'Funcionamiento con y sin conexión',
        description:
          'El lector preparado conserva en IndexedDB la información necesaria para trabajar durante un corte. Al recuperar la conexión, envía los movimientos pendientes y actualiza su copia de trabajo.',
      },
    ],
    results:
      'TECSUM cuenta con una herramienta de uso interno para administrar registros por plantel, verificar credenciales desde las tablets y consultar los movimientos de entrada y salida. El personal puede exportar el resumen y el detalle para su revisión en Excel.',
    cover: credentialsCover,
    galleryTitle: 'Interfaz anonimizada y escáner de demostración',
    media: websiteScreenshots.credentials,
  },
];
