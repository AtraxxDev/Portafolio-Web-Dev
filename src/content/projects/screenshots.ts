import type { StaticImageData } from 'next/image';
import type { ProjectCover } from './model';
import agencyEscritorio from '@/assets/images/alphyfy-studios-website/escritorio.webp';
import agencyNosotros from '@/assets/images/alphyfy-studios-website/nosotros.webp';
import agencyEquipo from '@/assets/images/alphyfy-studios-website/equipo.webp';
import agencyServicios from '@/assets/images/alphyfy-studios-website/servicios.webp';
import agencyClientes from '@/assets/images/alphyfy-studios-website/clientes.webp';
import agencyPreguntas from '@/assets/images/alphyfy-studios-website/preguntas.webp';
import agencyContacto from '@/assets/images/alphyfy-studios-website/contacto.webp';
import agencyMovil from '@/assets/images/alphyfy-studios-website/movil.webp';
import puppyEscritorio from '@/assets/images/puppy-chic-website/escritorio.webp';
import puppyEquipo from '@/assets/images/puppy-chic-website/equipo.webp';
import puppyServicios from '@/assets/images/puppy-chic-website/servicios.webp';
import puppyCertificaciones from '@/assets/images/puppy-chic-website/certificaciones.webp';
import puppyGaleria from '@/assets/images/puppy-chic-website/galeria.webp';
import puppyPreguntas from '@/assets/images/puppy-chic-website/preguntas.webp';
import puppyCitas from '@/assets/images/puppy-chic-website/citas.webp';
import puppyMovil from '@/assets/images/puppy-chic-website/movil.webp';
import marysEscritorio from '@/assets/images/las-marys-website/escritorio.webp';
import marysCafe from '@/assets/images/las-marys-website/cafe.webp';
import marysMenu from '@/assets/images/las-marys-website/menu.webp';
import marysTienda from '@/assets/images/las-marys-website/tienda.webp';
import marysProducto from '@/assets/images/las-marys-website/producto.webp';
import marysCarrito from '@/assets/images/las-marys-website/carrito.webp';
import marysPedido from '@/assets/images/las-marys-website/pedido.webp';
import levaEscritorio from '@/assets/images/leva-entertainment-website/escritorio.webp';
import levaJuegos from '@/assets/images/leva-entertainment-website/juegos.webp';
import levaEstudio from '@/assets/images/leva-entertainment-website/estudio.webp';
import levaComunidad from '@/assets/images/leva-entertainment-website/comunidad.webp';
import levaIdioma from '@/assets/images/leva-entertainment-website/idioma.webp';
import levaIngles from '@/assets/images/leva-entertainment-website/ingles.webp';
import levaMovil from '@/assets/images/leva-entertainment-website/movil.webp';
import hydromelEscritorio from '@/assets/images/hidromiel-yggdrasil-website/escritorio.webp';
import hydromelHistoria from '@/assets/images/hidromiel-yggdrasil-website/historia.webp';
import hydromelColeccion from '@/assets/images/hidromiel-yggdrasil-website/coleccion.webp';
import hydromelFestival from '@/assets/images/hidromiel-yggdrasil-website/festival.webp';
import hydromelHistorias from '@/assets/images/hidromiel-yggdrasil-website/historias.webp';
import hydromelContacto from '@/assets/images/hidromiel-yggdrasil-website/contacto.webp';
import hydromelMovil from '@/assets/images/hidromiel-yggdrasil-website/movil.webp';
import tecsumEscritorio from '@/assets/images/tecsum-website/escritorio.webp';
import tecsumHistoria from '@/assets/images/tecsum-website/historia.webp';
import tecsumVentajas from '@/assets/images/tecsum-website/ventajas.webp';
import tecsumProgramas from '@/assets/images/tecsum-website/programas.webp';
import tecsumPlanteles from '@/assets/images/tecsum-website/planteles.webp';
import tecsumAdmisiones from '@/assets/images/tecsum-website/admisiones.webp';
import tecsumMovil from '@/assets/images/tecsum-website/movil.webp';
import anotaoInicio from '@/assets/images/anotao/inicio.webp';
import anotaoCarpeta from '@/assets/images/anotao/carpeta.webp';
import anotaoProyecto from '@/assets/images/anotao/proyecto.webp';
import anotaoTarea from '@/assets/images/anotao/tarea.webp';
import anotaoHoy from '@/assets/images/anotao/hoy.webp';
import anotaoSemana from '@/assets/images/anotao/semana.webp';
import anotaoConfiguracion from '@/assets/images/anotao/configuracion.webp';
import anotaoEscritorio from '@/assets/images/anotao/escritorio.webp';
import anotaoMovil from '@/assets/images/anotao/movil.webp';
import credentialsPersonas from '@/assets/images/tecsum-control-acceso/personas.webp';
import credentialsHorarios from '@/assets/images/tecsum-control-acceso/horarios.webp';
import credentialsTablets from '@/assets/images/tecsum-control-acceso/tablets.webp';
import credentialsMovimientos from '@/assets/images/tecsum-control-acceso/movimientos.webp';
import credentialsAcceso from '@/assets/images/tecsum-control-acceso/acceso.webp';
import credentialsEscanerDemo from '@/assets/images/tecsum-control-acceso/escaner-demo.webp';
import portfolioPortada from '@/assets/images/portafolio-web/portada.webp';
import portfolioPerfil from '@/assets/images/portafolio-web/perfil.webp';
import portfolioHabilidades from '@/assets/images/portafolio-web/habilidades.webp';
import portfolioProyectos from '@/assets/images/portafolio-web/proyectos.webp';
import portfolioContacto from '@/assets/images/portafolio-web/contacto.webp';
import portfolioCaso from '@/assets/images/portafolio-web/caso.webp';
import portfolioTrayectoria from '@/assets/images/portafolio-web/trayectoria.webp';
import portfolioMovil from '@/assets/images/portafolio-web/movil.webp';

export function screenshot(src: StaticImageData, label: string): ProjectCover {
  return { kind: 'image', src, alt: label, caption: label };
}

export const anotaoCover = screenshot(
  anotaoEscritorio,
  'Bienvenida pública de Anotao',
);
export const credentialsCover = screenshot(
  credentialsAcceso,
  'Pantalla de inicio de sesión sin credenciales',
);

export const websiteScreenshots = {
  agency: [
    screenshot(agencyEscritorio, 'Portada de Alphyfy Studios'),
    screenshot(
      agencyNosotros,
      'Presentación de la estrategia digital del estudio',
    ),
    screenshot(agencyEquipo, 'Presentación del equipo de desarrollo'),
    screenshot(agencyServicios, 'Catálogo de servicios de Alphyfy Studios'),
    screenshot(agencyClientes, 'Directorio de proyectos web y clientes'),
    screenshot(agencyPreguntas, 'Preguntas frecuentes del estudio'),
    screenshot(agencyContacto, 'Formulario de contacto de la agencia'),
    screenshot(agencyMovil, 'Portada de Alphyfy Studios en móvil'),
  ],
  puppy: [
    screenshot(puppyEscritorio, 'Portada de Puppy Chic Spa Canino'),
    screenshot(puppyEquipo, 'Especialistas del spa canino'),
    screenshot(puppyServicios, 'Catálogo de tratamientos y servicios'),
    screenshot(puppyCertificaciones, 'Certificaciones del equipo'),
    screenshot(puppyGaleria, 'Galería de mascotas'),
    screenshot(puppyPreguntas, 'Preguntas frecuentes de Puppy Chic'),
    screenshot(puppyCitas, 'Formulario para solicitar una cita'),
    screenshot(puppyMovil, 'Portada de Puppy Chic en móvil'),
  ],
  marys: [
    screenshot(marysEscritorio, 'Portada del café y restaurante Las Marys'),
    screenshot(marysCafe, 'Historia y presentación del restaurante'),
    screenshot(marysMenu, 'Carta con categorías de alimentos y bebidas'),
    screenshot(marysTienda, 'Catálogo de pedidos de Las Marys en móvil'),
    screenshot(marysProducto, 'Personalización de un platillo en la tienda'),
    screenshot(marysCarrito, 'Carrito y datos de demostración para el pedido'),
    screenshot(marysPedido, 'Acceso a la tienda desde la web del restaurante'),
  ],
  leva: [
    screenshot(levaEscritorio, 'Portada de Leva Entertainment en español'),
    screenshot(levaJuegos, 'Catálogo de juegos y ficha de Livina'),
    screenshot(levaEstudio, 'Presentación del estudio indie'),
    screenshot(levaComunidad, 'Comunidad y enlaces sociales del estudio'),
    screenshot(levaIdioma, 'Selector de idioma español o inglés'),
    screenshot(
      levaIngles,
      'Presentación de los juegos en la edición en inglés',
    ),
    screenshot(levaMovil, 'Portada de Leva Entertainment en móvil'),
  ],
  hydromel: [
    screenshot(hydromelEscritorio, 'Portada de Hidromiel Yggdrasil'),
    screenshot(hydromelHistoria, 'Historia e identidad de la marca'),
    screenshot(hydromelColeccion, 'Colección y variedades de hidromiel'),
    screenshot(hydromelFestival, 'Página de crónicas de festivales'),
    screenshot(hydromelHistorias, 'Página de relatos Historias del Norte'),
    screenshot(hydromelContacto, 'Contacto de la marca'),
    screenshot(hydromelMovil, 'Portada de Hidromiel Yggdrasil en móvil'),
  ],
  tecsum: [
    screenshot(tecsumEscritorio, 'Portada de la edición vigente de TECSUM'),
    screenshot(tecsumHistoria, 'Historia y misión de TECSUM'),
    screenshot(tecsumVentajas, 'Ventajas educativas y formación'),
    screenshot(
      tecsumProgramas,
      'Programas de bachillerato, especialidades y licenciaturas',
    ),
    screenshot(tecsumPlanteles, 'Selección de sedes de TECSUM'),
    screenshot(tecsumAdmisiones, 'Formulario público de admisiones'),
    screenshot(tecsumMovil, 'Portada de TECSUM en móvil'),
  ],
  anotao: [
    screenshot(anotaoInicio, 'Tablero de Anotao con datos ficticios'),
    screenshot(anotaoCarpeta, 'Carpeta y proyectos con datos ficticios'),
    screenshot(anotaoProyecto, 'Espacio de trabajo de un proyecto de ejemplo'),
    screenshot(anotaoTarea, 'Detalle de una tarea con prioridad y subtareas'),
    screenshot(anotaoHoy, 'Vista Hoy con tareas de demostración'),
    screenshot(anotaoSemana, 'Agenda semanal de demostración'),
    screenshot(anotaoConfiguracion, 'Preferencias y perfil ficticio de Anotao'),
    anotaoCover,
    screenshot(anotaoMovil, 'Bienvenida pública de Anotao en móvil'),
  ],
  credentials: [
    screenshot(
      credentialsPersonas,
      'Administración de personas por plantel con datos ocultos',
    ),
    screenshot(
      credentialsHorarios,
      'Pantalla de horarios con franjas reales ocultas',
    ),
    screenshot(
      credentialsTablets,
      'Administración de tablets con identificadores ocultos',
    ),
    screenshot(
      credentialsMovimientos,
      'Reporte de entradas y salidas con datos ocultos',
    ),
    credentialsCover,
    screenshot(
      credentialsEscanerDemo,
      'Escáner en modo demostración sin credenciales reales',
    ),
  ],
  portfolio: [
    screenshot(
      portfolioPortada,
      'Portada de AtraxxDev con Recipe Rumble destacado',
    ),
    screenshot(
      portfolioProyectos,
      'Catálogo con el filtro de videojuegos activo',
    ),
    screenshot(portfolioCaso, 'Caso de estudio de Recipe Rumble'),
    screenshot(portfolioPerfil, 'Perfil profesional y acceso al CV'),
    screenshot(portfolioHabilidades, 'Especialidades profesionales'),
    screenshot(
      portfolioTrayectoria,
      'Cronología de la trayectoria profesional',
    ),
    screenshot(portfolioContacto, 'Formulario de contacto y redes'),
    screenshot(portfolioMovil, 'Portada de AtraxxDev en móvil'),
  ],
};
