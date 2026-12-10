import cover from '@/assets/images/zigzen/portada.webp';
import loadingScreen from '@/assets/images/zigzen/carga.webp';
import menu from '@/assets/images/zigzen/menu.webp';
import shop from '@/assets/images/zigzen/tienda.png';
import zenFlow from '@/assets/images/zigzen/zen-flow.png';
import deepOcean from '@/assets/images/zigzen/deep-ocean.png';
import sunset from '@/assets/images/zigzen/sunset.png';
import type { Project } from './model';
import { screenshot } from './screenshots';

export const zigZen = {
  slug: 'zigzen',
  title: 'ZigZen',
  category: 'game',
  projectType: 'game',
  contentStatus: 'verified',
  status: 'upcoming',
  organization: 'personal',
  role: 'Programación de gameplay y sistemas',
  genre: 'Arcade casual 2D',
  platform: 'Android · Google Play',
  framework: 'Unity 6',
  technologies: ['Unity', 'C#', 'ScriptableObject', 'LeanTween'],
  summary:
    'Arcade 2D para móvil con control de un toque, salas de dificultad progresiva y potenciadores.',
  description:
    'En ZigZen, la bola avanza en diagonal y cambia de dirección al tocar la pantalla. Durante la partida hay que atravesar salas, evitar obstáculos y enemigos, y recoger monedas y estrellas. Me encargué de la programación del juego.',
  contributions: [
    'Programé el movimiento, las colisiones y los estados de partida, así como la generación de salas, los obstáculos y la persecución de enemigos.',
    'Integré las reglas de puntuación, los combos y potenciadores, junto con el tutorial y la tienda de personalización.',
    'Implementé el HUD, la retroalimentación visual y sonora, y el guardado de preferencias y progreso.',
  ],
  modules: [
    {
      title: 'Control y respuesta al jugador',
      description:
        'El jugador invierte la dirección horizontal de la bola con un toque. Los bordes también invierten el movimiento y activan sonido y efectos visuales. El control ignora los toques sobre la interfaz y se detiene cuando se pausa la partida.',
    },
    {
      title: 'Salas, obstáculos y dificultad',
      description:
        'El generador encadena salas prearmadas y retira las anteriores según avanza la partida. La dificultad depende de la puntuación y ajusta el peso con el que se eligen salas fáciles, medias y difíciles. El tutorial usa su propia secuencia.',
    },
    {
      title: 'Enemigos, potenciadores y puntuación',
      description:
        'Los enemigos detectan y persiguen al jugador. El escudo absorbe golpes y el imán atrae monedas. La puntuación aumenta con el tiempo de partida y los combos multiplican el valor de las monedas recogidas en secuencia.',
    },
    {
      title: 'Tutorial, tienda y preferencias',
      description:
        'El tutorial guía el movimiento y recorre la primera compra de una apariencia. La tienda gestiona monedas y objetos comprados. PlayerPrefs conserva la fase del tutorial, las selecciones de la tienda y la paleta.',
    },
    {
      title: 'Presentación y efectos',
      description:
        'El HUD presenta puntuación, combos, monedas y cuenta regresiva. Las paletas, fondos, partículas y estelas responden a eventos del juego. También programé el seguimiento y la sacudida de cámara, los fundidos de interfaz, el ajuste de Safe Areas, el sonido y la vibración.',
    },
    {
      title: 'Derrota y reanimación',
      description:
        'El gestor de partida controla la pausa, la derrota y el reinicio. Para una versión posterior, planeo dar al jugador una segunda oportunidad de continuar la misma partida después de ver un anuncio recompensado.',
    },
  ],
  challenges: [
    {
      problem:
        'Evitar que la persecución avanzara dos veces por cuadro o quedara atascada al pausar',
      solution:
        'La persecución pasó a un único flujo de movimiento. El estado se conserva durante la pausa y se limpia al perder el objetivo.',
    },
    {
      problem:
        'Conservar el tiempo restante de un potenciador al pausar o entrar en derrota',
      solution:
        'El temporizador descuenta únicamente tiempo de juego activo y reanuda el efecto desde el tiempo que tenía al pausar.',
    },
    {
      problem: 'Aplicar el descuento de la compra guiada una sola vez',
      solution:
        'El crédito quedó ligado al artículo y a la fase del tutorial. Se calcula al comprar y queda consumido con la compra persistida.',
    },
  ],
  results: 'ZigZen se prepara para publicarse en Google Play.',
  cover: screenshot(cover, 'Pantalla de carga de ZigZen'),
  galleryTitle: 'Capturas de ZigZen',
  galleryDescription:
    'Capturas de la interfaz y de distintas salas del juego. Los puntajes son de demostración.',
  media: [
    {
      kind: 'video',
      src: '/media/projects/zigzen-gameplay.mp4',
      poster: '/media/projects/zigzen-gameplay.webp',
      caption: 'Gameplay y tienda de ZigZen',
    },
    screenshot(loadingScreen, 'Pantalla de carga de ZigZen'),
    screenshot(menu, 'Menú principal de ZigZen'),
    screenshot(shop, 'Tienda de apariencias y efectos'),
    screenshot(zenFlow, 'Partida de demostración con la paleta Zen Flow'),
    screenshot(deepOcean, 'Partida de demostración con la paleta Deep Ocean'),
    screenshot(sunset, 'Partida de demostración con la paleta Sunset'),
  ],
} satisfies Project;
