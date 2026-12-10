# AtraxxDev — Design Rules

**Proyecto:** Personal Portfolio V2\
**Tecnología:** Next.js, TypeScript, Tailwind CSS y React\
**Alcance:** Landing profesional y páginas de proyectos\
**Estado:** Fase 2.4 · Sistema de color oscuro

## 1. Visión del diseño

AtraxxDev es el portafolio personal de Elliot Reyes, desarrollador especializado principalmente en programación de videojuegos, con experiencia en desarrollo web, aplicaciones, diseño de interfaces y modelado 3D.

El objetivo es construir una experiencia profesional, minimalista, moderna y memorable que permita conocer sus habilidades, explorar sus trabajos y acceder a demostraciones técnicas.

La identidad debe transmitir:

- Profesionalismo y claridad.
- Creatividad y conocimiento técnico.
- Especialización en desarrollo de videojuegos.
- Atención al detalle y buena experiencia de usuario.

**Principio principal:** el contenido y los proyectos deben ser protagonistas. El diseño debe acompañarlos, no competir con ellos.

## 2. Dirección visual

**Dark Minimalist + Purple Accent + Editorial Game Development.**

Fondos oscuros con matiz violeta, superficies discretas y morado como acento. La composición editorial pone en primer plano los proyectos y sus imágenes.

### Reglas

- Composiciones limpias con buena distribución del espacio.
- Uso consistente de tipografía, espaciados y alineaciones.
- Colores sólidos, pocos acentos y contraste adecuado.
- Interfaces modernas, con personalidad, pero sin saturación visual.
- Microanimaciones discretas.
- Elementos gráficos inspirados sutilmente en videojuegos y sistemas técnicos.
- Imágenes de proyectos y demostraciones como recursos visuales principales.

### Evitar

- Fondos repletos de código decorativo.
- Efectos neón o estética cyberpunk genérica.
- Exceso de degradados, sombras o glassmorphism.
- Animaciones constantes que dificulten la lectura.
- Iconos o elementos decorativos que no aporten valor.
- Tarjetas idénticas para todas las secciones sin una jerarquía definida.

## 3. Sistema de color

| Token | HEX | Uso |
| --- | --- | --- |
| Paper | `#0F0F19` | Fondo general, encabezado y base de las superposiciones |
| Paper Alt | `#13111E` | Sobre mí, Contacto y pie |
| Surface | `#191825` | Tarjetas, formulario, paneles y acciones secundarias |
| Rule | `#413E53` | Bordes, divisores y línea de la trayectoria |
| Ink | `#F4F3F9` | Títulos, nombres de proyectos, textos principales y etiquetas |
| Muted | `#BFBCCD` | Descripciones, metadatos, tecnologías y textos secundarios |
| Action | `#8941E8` | Relleno de los CTA principales e indicador de filtro activo |
| Action Hover | `#7833CF` | Relleno del CTA principal al pasar el puntero |
| Action Foreground | `#FFFFFF` | Texto e iconos de los CTA principales |
| Accent | `#B37BFF` | Especialidades, fechas, subtítulos técnicos, enlaces activos y foco |
| Accent Soft | `#2B1E41` | Filtros activos, canales seleccionados y hover de acciones secundarias |
| Focus Ring | `#B37BFF` | Contorno de teclado, usa el token Accent |
| Control Border | `#6E6A84` | Borde de campos de texto con mayor contraste |
| Error | `#F4A9B7` | Mensajes de validación y bordes de campos inválidos |

Los [tokens de Tailwind](../src/app/globals.css) definen la paleta oscura predeterminada. Los fondos de About, Contacto y el pie separan bloques concretos. Las imágenes, fotografías, videos y logotipos tecnológicos conservan sus colores originales.

### Acciones

- «Ver proyectos», «Perfil completo», «Enviar» y las acciones de demo o sitio usan Action, texto e iconos blancos y Action Hover al pasar el puntero.
- «Explorar 3D», «Descargar CV» y «Volver a proyectos» usan Surface y Rule. En hover aplican Accent Soft al fondo y Accent al borde.
- «Ver estudio de caso», «Abrir en YouTube» y los enlaces contextuales muestran texto e icono. Usan Accent al pasar el puntero o recibir el foco.
- El foco de teclado usa Accent. La validación usa Error y conserva el mensaje asociado al campo.

### Insignias y estados

- Las insignias de categoría, plataforma y tecnología usan Surface, Rule e Ink o Muted. Sobre las portadas, la superficie es casi opaca para conservar la lectura.
- Las selecciones usan Accent Soft. Las etiquetas de estado conservan su texto y significado.

## 4. Tipografía

Formula Condensed Bold presenta la identidad, el juego destacado, los títulos de fichas y los encabezados principales. Archivo se usa en subtítulos, tarjetas, párrafos, navegación y botones. La pila monoespaciada de Tailwind se reserva para roles profesionales, tecnologías y etiquetas técnicas.

| Elemento | Tamaño adaptable | Peso e interlineado | Semántica |
| --- | --- | --- | --- |
| Elliot Reyes | 56–128 px, desde 100 px en el layout de dos columnas | Bold, 0,98, espaciado de letras de 0,01 em y mayúsculas | H1 de la portada |
| Proyecto destacado y título de ficha | 44–88 px | Bold, 1,02 y espaciado de letras de 0,015 em | H2 en portada, H1 en su ficha |
| Encabezado de sección principal | 32–48 px | Bold, 1,04 y espaciado de letras de 0,015 em | H2 de sección o H1 de una página de índice |
| Encabezado dentro de una ficha | 28–38 px | Bold, 1,04 y espaciado de letras de 0,015 em | H2 de apartado de la ficha |
| Subtítulo | 18–24 px | Semibold, 1,25 y espaciado estrecho | H3 de sección o H2 si depende directamente del H1 |
| Título de tarjeta de proyecto | 20–28 px | Bold, 1,25 y espaciado estrecho | H3 dentro de su sección |
| Título de especialidad o de entrada en Trayectoria | 18–20 px | Semibold, 1,25 y espaciado estrecho | H3 dentro de su sección |
| Rol principal | 18–20 px | Bold, 1,375 y Accent | Texto fijo |
| Roles complementarios | 16–18 px | Regular, 1,375 y Muted | Texto con una línea reservada |
| Descripción principal | 16–18 px | Regular, 1,625 y Muted o Ink sobre imagen | Párrafo |
| Texto general y secundario | 16 px y 14 px, respectivamente | Regular, 1,625 | Párrafo o texto de apoyo |
| Insignias y etiquetas técnicas | 11–12 px | Medium o Semibold | Texto breve y legible |

Los encabezados usan `clamp()` para responder al ancho disponible. La sección principal de cada ruta tiene su H1. El catálogo añade un encabezado accesible al grupo de resultados para que las tarjetas mantengan su H3. El [módulo editorial](../src/features/portfolio/components/editorial.tsx) reúne la escala compartida.

Las secciones principales de la portada usan un subrayado corto en Accent y una separación de 20–24 px entre encabezado y contenido. El texto de presentación se limita a 52 caracteres tipográficos de ancho y el del proyecto destacado a 46. Las etiquetas pueden envolver en pantallas angostas. Los títulos largos de fichas y tarjetas admiten saltos de línea.

## 5. Layout y espaciado

- Diseño mobile-first y completamente responsive.
- Ancho máximo de contenido aproximado entre 1200 y 1280 px.
- Márgenes laterales amplios en desktop.
- Espaciados verticales consistentes entre secciones.
- Uso de CSS Grid y Flexbox según las necesidades del componente.
- Evitar anchuras o alturas rígidas cuando perjudiquen el responsive.
- Utilizar una escala de espaciado consistente, preferentemente basada en múltiplos de 4 u 8.

Los elementos deben conservar su jerarquía en pantallas pequeñas.

## 6. Navegación

El sitio debe contar con navegación clara y accesible.

Secciones principales:

- Home
- Work
- About
- Expertise
- Experience
- Contact
- Explore 3D

La navegación puede simplificarse visualmente agrupando algunas secciones para evitar saturar el encabezado.

El enlace **Explore 3D** debe ser reconocible, sin competir excesivamente con la navegación profesional.

Incluir:

- Navegación responsive.
- Estados hover, focus y active.
- Enlaces a secciones reales.
- Menú móvil accesible.
- Navegación mediante teclado.

El navbar usa Paper, con el menú móvil en Surface y los enlaces activos en Accent. La marca combina la superficie morada con su símbolo claro. El pie usa Paper Alt y enlaces con acento morado al interactuar.

## 7. Estructura de la landing

### 01 — Gameplay destacado y presentación

La portada abre con un carrusel de juegos a todo el ancho. Recipe Rumble muestra jugabilidad grabada y ZigZen usa un montaje de capturas identificado en pantalla. Cada turno dura diez segundos. Las barras inferiores reparten el ancho del contenedor, muestran el avance y permiten seleccionar un proyecto. Sus nombres aparecen al pasar el puntero o al enfocar con teclado. El fondo cambia con un fundido. El texto sale a la izquierda y el siguiente entra desde la derecha.

Cada proyecto muestra el título, la descripción y las etiquetas alineados a la izquierda. El botón morado «Ver cómo se construyó» abre su caso de estudio. Los videos se reproducen en silencio. El degradado concentra el contraste detrás del texto y se funde con el fondo en el borde inferior. El avance se suspende al salir de la vista, al cambiar de pestaña o al recorrer el carrusel con teclado. Con movimiento reducido, los fondos permanecen estáticos y las barras permiten cambiar de proyecto.

La presentación profesional aparece inmediatamente después. En escritorio, el nombre y los roles ocupan la columna izquierda y la descripción, las acciones y las redes ocupan la derecha. En tablet y móvil se leen en una columna.

- Nombre y alias profesional. Elliot Reyes (AtraxxDev).
- Especialidad principal fija. Generalist Gameplay Programmer.
- Descripción multidisciplinaria de gameplay, diseño de videojuegos, modelado 3D, UX/UI, Unity, C#, software y web.
- Roles complementarios. Web Development, Gameplay Systems, Gameplay Mechanics, Game Design, 3D Modeling, Technical Art, UX/UI Design, Software Development y Tool Programmer.
- Acciones. Ver proyectos y Explorar portafolio 3D.
- Enlaces sociales. LinkedIn, GitHub e itch.io.

El nombre usa Ink y es el texto de mayor tamaño de la landing. La especialidad y el punto usan Accent. El alias, la descripción y los roles animados usan Muted. La animación reserva una línea y muestra un rol fijo con movimiento reducido.

### 02 — Selected Work

El catálogo aparece después de la presentación profesional. Los filtros son Todos, Videojuegos, Desarrollo web y Software y aplicaciones. Cada tarjeta enlaza con su ficha en `/projects/[slug]`. En videojuegos se distingue el tipo de trabajo, por ejemplo un juego, un prototipo o un sistema de gameplay.

- Orden visual de la tarjeta: portada, nombre, resumen, metadatos y acceso al estudio de caso. Una columna en móvil, dos en tablet y hasta tres en escritorio.
- La categoría identifica la disciplina. La organización acredita un estudio, una marca o una iniciativa personal cuando la asociación está confirmada. El rol identifica la participación individual.
- El estado del **proyecto** describe su ciclo de vida. Solo se indica un lanzamiento, desarrollo activo, archivo o cancelación cuando existe confirmación.
- El estado del **contenido** distingue datos verificados y borradores. El catálogo reúne proyectos reales. Los borradores identifican lo que queda por confirmar.
- Las insignias reúnen categoría, plataforma, organización y estado. La confirmación editorial se muestra como insignia adicional en borradores. El tipo y las tecnologías aparecen como texto en la tarjeta.
- Alphyfy Studios y Alphyfy Games son marcas de Elliot. 1 Simple Game y Pink Bear Games pueden acreditarse en trabajos autorizados. La presencia en la trayectoria profesional no demuestra la autoría de un proyecto concreto.
- Las tarjetas usan Surface y Rule. El filtro activo usa Accent Soft, borde Action y texto Accent.
- El orden de destacados se configura en los datos del proyecto. La búsqueda por nombre y el filtro de categoría se aplican al catálogo completo antes de paginar. El gameplay del hero se selecciona por separado.
- La publicación requiere contenido verificado y permiso para presentar la ficha. Los borradores de proyectos reales se revisan en desarrollo. Los registros confidenciales se excluyen del catálogo.
- En trabajos de agencia se acreditan la organización y las funciones visibles. Solo se describen como aportaciones individuales aquellas confirmadas por el autor. Una ficha puede documentar una aplicación privada sin enlazar al sistema.

### 03 — About Me

Presentación breve que humanice el perfil profesional.

Debe incluir:

- Descripción personal.
- Intereses relacionados con desarrollo de videojuegos y software.
- Especialización y enfoque de trabajo.
- Acceso para descargar el CV.

No debe duplicar el contenido completo de la sección Experience.

La sección de portada usa Paper Alt. Perfil completo aplica la misma paleta al retrato, la biografía, los enlaces y sus secciones de especialidades y trayectoria.

### 04 — Expertise & Skills

Diferenciar capacidades de herramientas.

**Especialidades** presenta programación de gameplay, desarrollo para PC, móvil y realidad virtual, y sistemas y herramientas de Unity en tres tarjetas. En escritorio, una segunda fila reúne software, arte técnico 3D, UX/UI y web.

**Technical Skills** representa las tecnologías y herramientas que utilizo.

Organizar el inventario en Lenguajes, Motores y gráficos, Diseño y arte, Web y datos y Herramientas de trabajo.

Cada tarjeta muestra el nivel como texto junto a una línea vertical en Accent.

Las tarjetas y chips usan Surface y Rule. El subtítulo Tecnologías y herramientas usa Accent. Los logotipos con poco contraste usan una variante legible sobre el fondo oscuro.

### 05 — Experience & Background

Presentar la trayectoria de manera clara.

Incluir únicamente información verificada:

- Experiencia profesional.
- Roles y responsabilidades.
- Formación académica.
- Proyectos profesionales relevantes.
- Tecnologías utilizadas cuando corresponda.

Ordenar las entradas por inicio, desde la más antigua hasta la más reciente. Mostrar una fila por organización y agrupar las etapas cuando pertenezcan a la misma experiencia.

Evitar repetir la introducción de About Me.

El CV completo será el documento descargable; esta sección debe ser una síntesis.

Las filas usan separadores Rule. Las fechas usan Accent y los iconos combinan Accent con Accent Soft.

### 06 — Contact

Formulario sencillo que incluya:

- Nombre.
- Correo electrónico.
- Asunto o motivo.
- Mensaje.
- Canal de envío: WhatsApp o Email.

El usuario elegirá el canal antes de continuar.

**WhatsApp:** construir un enlace mediante `wa.me` con el mensaje previamente codificado y los datos del formulario.

**Email:** utilizar un enlace `mailto:` con asunto y mensaje previamente rellenados.

Ambas opciones abrirán la aplicación o cliente correspondiente. El usuario deberá confirmar el envío allí.

No mostrar mensajes de “enviado correctamente” cuando solamente se haya abierto WhatsApp o el cliente de correo.

No guardar los datos del formulario ni implementar un backend de envío en esta fase.

Validar los campos y mostrar estados de error accesibles.

El formulario usa Surface, los campos Paper y los mensajes de ayuda Muted. El borde de campo usa Control Border y el foco usa Accent. El selector marcado usa Accent Soft. El botón Enviar sigue el estilo principal.

El bloque de redes usa una fila compacta de iconos con nombres accesibles.

## 8. Case Studies

Cada proyecto podrá tener una página individual mediante una ruta basada en su slug.

La ficha abre con una portada de ancho completo, ruta de navegación, nombre, descripción y sellos. El degradado oscuro protege la lectura en la zona de texto y deja visible la imagen. El bloque de datos muestra Rol, Género, Tipo, Plataformas, Motor o framework, Tecnologías y Estado, en ese orden. Cuando el rol individual o el género estén pendientes, se muestra «Por confirmar». Los detalles adicionales se reservan para el cuerpo del caso de estudio cuando ayudan a entender el trabajo. La demo y el repositorio aparecen cuando tienen un destino vigente.

1. La ficha presenta el reproductor de MP4 o YouTube y las miniaturas de Screenshots sin pies descriptivos visibles. Las capturas se abren en un diálogo y los medios conservan sus nombres accesibles. YouTube se carga al pulsar Reproducir.
2. El cuerpo se lee de arriba abajo con los títulos Descripción general, Lo que construí, El desafío técnico, Mi enfoque de ingeniería y Resultado, según los datos disponibles. Cada módulo admite implementación, código y una figura.
3. Anterior y Siguiente comparten el ancho de la ficha en dos partes iguales. En móvil se apilan. Las tarjetas usan etiquetas de categoría, plataforma, organización y publicación. Los proyectos similares muestran portadas amplias, título y rol o alcance. Al pasar el puntero o enfocar, las tecnologías aparecen debajo del rol. En pantallas táctiles quedan visibles.

La superposición de portada termina en Paper. El texto usa Ink y los metadatos Muted. Los reproductores, paneles de código, galerías y tarjetas de navegación usan Surface y Rule. Las portadas conservan su imagen y la lectura se apoya en superposiciones oscuras. Las flechas de navegación y las miniaturas usan Accent al interactuar.

Usar los recursos del repositorio y los videos compartidos públicamente por los autores del proyecto. Identificar las capturas de archivo y los recortes en los pies.

Las fichas con capturas muestran la galería aunque carezcan de video. Los módulos pueden incorporar sus propios medios autorizados. Para sistemas privados y videojuegos sin gameplay autorizado, utilizar un esquema técnico basado en funciones confirmadas o la superficie oscura existente. Registrar fuentes y material por completar en [Pendientes de proyectos](content/PROJECTS_PENDING.md).

## 9. Elementos inspirados en videojuegos

Utilizar detalles sutiles como:

- Numeración de secciones: `01 / Selected Work`.
- Etiquetas técnicas.
- Microinteracciones en tarjetas.
- Iconografía contextual.
- Transiciones de entrada discretas.
- Pequeños indicadores visuales inspirados en HUD.

No convertir la landing en una interfaz de videojuego completa.

La experiencia jugable se encuentra en `/explore`.

## 10. Componentes y animaciones

Utilizar componentes React reutilizables y Tailwind CSS.

Componentes previstos:

- Header / Navigation.
- Section Heading.
- Social Links.
- Buttons.
- Project Card.
- Project Filters.
- Expertise Card.
- Skill Group.
- Experience Item.
- Contact Form.
- Footer.
- Case Study Layout.

El rol principal permanece fijo y las especialidades se alternan debajo con un efecto de escritura y cursor. Al abrir una ficha o al bajar por la página, las portadas, encabezados, tarjetas y filas de trayectoria se revelan de abajo hacia arriba con un retraso entre elementos visibles.

Con `prefers-reduced-motion` el contenido aparece de inmediato y los controles conservan su comportamiento nativo.

Evitar animaciones que retrasen innecesariamente el acceso al contenido.

## 11. Accesibilidad y rendimiento

- HTML semántico.
- Jerarquía correcta de encabezados.
- Contraste de texto adecuado.
- Navegación mediante teclado.
- Estados visibles de foco.
- Botones y enlaces con nombres accesibles.
- Textos alternativos para imágenes.
- Responsive completo.
- Imágenes optimizadas.
- Carga diferida de recursos pesados.
- Buen rendimiento en dispositivos móviles.

No cargar Three.js ni los modelos de la experiencia interactiva en la landing principal.

## 12. Contenido e información

Utilizar como punto de partida la información profesional ya conservada durante la migración.

Reglas:

- No inventar experiencia laboral.
- Respaldar los datos de los proyectos y distinguir las responsabilidades individuales de las del equipo.
- No crear métricas o resultados ficticios.
- No inventar URLs, teléfonos ni cuentas sociales.
- No sustituir imágenes reales por recursos externos aleatorios.
- No mostrar botones que conduzcan a enlaces inexistentes.
- Mantener la información editable y centralizada.

Preparar la estructura de contenido para futuras actualizaciones.

## 13. Restricciones técnicas

Mantener el stack ya establecido:

- Next.js App Router.
- React.
- TypeScript.
- Tailwind CSS.
- Motion.
- Lucide React.

No migrar nuevamente de framework.

No modificar el funcionamiento de `/explore` en esta fase.

No implementar todavía el personaje, las físicas, las animaciones ni el mundo 3D definitivo.

## 14. Principio final

**AtraxxDev debe demostrar habilidades mediante proyectos reales, interfaces bien construidas y documentación técnica clara.**

El resultado debe parecer el portafolio de un desarrollador de videojuegos y software con experiencia, no una plantilla genérica ni una página publicitaria de videojuegos.
