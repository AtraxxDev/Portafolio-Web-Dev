import { screenshot } from './screenshots';
import hearthatchTrailer01 from '@/assets/images/hearthatch/trailer-01.webp';
import hearthatchTrailer02 from '@/assets/images/hearthatch/trailer-02.webp';
import hearthatchTrailer03 from '@/assets/images/hearthatch/trailer-03.webp';
import hearthatchTrailer10 from '@/assets/images/hearthatch/trailer-10.webp';
import connectCover from '@/assets/images/connect-minigame/portada.webp';
import connectBoards from '@/assets/images/connect-minigame/paneles.webp';
import connectLevel from '@/assets/images/connect-minigame/nivel-12.webp';
import connectSelection from '@/assets/images/connect-minigame/seleccion.webp';
import timeManagementRecorrido from '@/assets/images/time-management-mobile-game/recorrido.webp';
import timeManagementConcepto from '@/assets/images/time-management-mobile-game/concepto.webp';
import timeManagementInterfaz from '@/assets/images/time-management-mobile-game/interfaz.webp';
import timeManagementPreparacion from '@/assets/images/time-management-mobile-game/preparacion.webp';
import timeManagementTraslado from '@/assets/images/time-management-mobile-game/traslado.webp';
import timeManagementEntrega from '@/assets/images/time-management-mobile-game/entrega.webp';

export const connectMiniGameCover = screenshot(
  connectCover,
  'Dos configuraciones del tablero con iconos emparejados',
);

export const hearthatchHeader = screenshot(
  hearthatchTrailer01,
  'Vista isométrica de los exteriores del centro de cuidado',
);

export const gameVisuals = {
  hearthatch: [
    screenshot(hearthatchTrailer03, 'Zona exterior de cuidado de guacamayas'),
    screenshot(hearthatchTrailer02, 'Diálogo con un personaje en el sendero'),
    screenshot(
      hearthatchTrailer10,
      'Interior de la clínica y objetivos de la misión',
    ),
  ],
  connect: [
    screenshot(
      connectBoards,
      'Cuatro configuraciones del tablero de Connect MiniGame',
    ),
    screenshot(connectLevel, 'Nivel 12 con los pares de iconos enlazados'),
    screenshot(connectSelection, 'Tablero con un icono amarillo seleccionado'),
  ],
  timeManagement: [
    screenshot(
      timeManagementRecorrido,
      'Secuencia conceptual completa del ciclo de pedidos',
    ),
    screenshot(
      timeManagementConcepto,
      'Arte conceptual de las estaciones de trabajo',
    ),
    screenshot(
      timeManagementInterfaz,
      'Referencia visual móvil con temporizador y objetivos',
    ),
    screenshot(
      timeManagementPreparacion,
      'Detalle conceptual de la preparación en una estación',
    ),
    screenshot(
      timeManagementTraslado,
      'Detalle conceptual del traslado de un producto',
    ),
    screenshot(
      timeManagementEntrega,
      'Detalle conceptual de la entrega de un pedido',
    ),
  ],
};
