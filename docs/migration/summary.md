# Resumen de migración · Fase 1 de AtraxxDev

La rama `feature/fase-1-nextjs` sustituye la base Astro de `ea02e9e` por una aplicación Next.js. El sitio usa rutas prerenderizadas y un módulo cliente aislado para la escena técnica. La Fase 1 fue aprobada el 20 de noviembre de 2026. Sus rutas vigentes están en [Map.md](../../Map.md).

## Arquitectura de la rama

| Ruta | Responsabilidad |
| --- | --- |
| [`src/app/layout.tsx`](../../src/app/layout.tsx) | Documento raíz, idioma, metadatos y estilos globales. |
| [`src/app/(portfolio)/`](<../../src/app/(portfolio)/>) | Portada, índice y fichas de proyectos, biografía y contacto. Su layout incluye navegación, pie y enlace de salto. |
| [`src/app/explore/page.tsx`](../../src/app/explore/page.tsx) | Contenedor de viewport completo y posición del enlace de regreso desde el HTML inicial. El componente cliente se ocupa de cargar la escena. |
| [`src/app/globals.css`](../../src/app/globals.css) · [`postcss.config.mjs`](../../postcss.config.mjs) | Entrada de Tailwind 4 y plugin de PostCSS. Las secciones usan utilidades Tailwind sobre una paleta neutral. |
| [`src/components/layout/`](../../src/components/layout/) | Encabezado, navegación y pie compartidos. |
| [`src/features/portfolio/`](../../src/features/portfolio/) | Presentación reutilizable de proyectos y habilidades. |
| [`src/features/exploration/`](../../src/features/exploration/) | Límite cliente, estado de carga, alternativa sin WebGL2 y escena técnica de React Three Fiber. |
| [`src/content/`](../../src/content/) | Perfil, experiencia, roles, enlaces, habilidades y proyectos tipados. Cada slug refiere al mismo registro usado en el índice y la ficha. |
| [`src/assets/`](../../src/assets/) · [`public/`](../../public/) | Imágenes, fuentes originales, logotipos y CV. |
| [`next.config.mjs`](../../next.config.mjs) · [`src/mdx-components.tsx`](../../src/mdx-components.tsx) | Integración de MDX local para futuros casos de estudio. |

## Stack

| Área | Versiones base |
| --- | --- |
| Aplicación | Next.js 16.4.6, React y React DOM 19.3.1, TypeScript 6.0.3 |
| Interfaz | Tailwind CSS 4.3.5 con PostCSS, Motion 14.14.0 y Lucide React 1.77.0 |
| 3D | Three.js 0.187.0, React Three Fiber 9.8.2, Drei 10.7.9 y React Three Rapier 2.2.0 |
| Estado y herramientas | Zustand 5.1.0, ESLint 10.15.0, Prettier 3.10.1 y MDX 3.1.1 |

Las versiones exactas resueltas están en [`package-lock.json`](../../package-lock.json). React 19.3.1 cumple el rango de Fiber 9.8.2 y los pares de Drei y Rapier. El linter combina las reglas de Next.js, React Hooks y `typescript-eslint` con ESLint 10 y TypeScript 6. [Compatibilidad de Fiber](https://r3f.docs.pmnd.rs/getting-started/installation) · [Compatibilidad de Rapier](https://pmndrs.github.io/react-three-rapier/) · [Configuración de ESLint para Next.js](https://nextjs.org/docs/app/api-reference/config/eslint)

## Decisiones de migración

- Se retiraron `astro.config.mjs`, `src/pages/index.astro`, `src/layouts/BaseLayout.astro`, los componentes `.astro`, los módulos de `src/data/` y `src/styles/global.css`. La configuración de Vite, los scripts y las dependencias de Astro se reemplazaron por el stack de Next.js. `ea02e9e` conserva la base de origen y `.gitignore` conserva las exclusiones de copias y salidas locales antiguas.
- El contenido conserva sus valores originales y los 29 recursos se cotejaron con Git. Las fotos y capturas usan importaciones estáticas de Next.js. Las fuentes anteriores se conservan para uso futuro. [Inventario de contenido](content-inventory.md)
- `/explore` prueba cámara ortográfica, suelo, iluminación y cubo en el viewport completo. Un Client Component usa `next/dynamic` con `ssr: false` y comprueba WebGL2 antes de solicitar el renderer. El renderer trabaja bajo demanda con densidad de píxeles acotada. Si se pierde el contexto, el canvas se desmonta y la alternativa ocupa el mismo espacio. El enlace de regreso se mantiene superpuesto. [Carga diferida en Next.js](https://nextjs.org/docs/app/guides/lazy-loading) · [Canvas en React Three Fiber](https://r3f.docs.pmnd.rs/api/canvas)
- Motion, Drei, Rapier y Zustand están instalados para casos de uso de fases futuras. La aplicación actual usa React Three Fiber y Three.js para la escena. El futuro mundo, personaje, cámara, sistemas, interacciones y estado pertenecerán a `src/features/exploration/` cuando se implementen.
- Los datos y los textos de presentación se pueden ampliar por idioma sin cambiar el modelo de proyectos. El idioma actual es español y se conservan los roles originales en inglés. No hacen falta variables de entorno para ejecutar esta fase.
- El favicon reutiliza una miniatura del retrato original. `agentRules: false` preserva las instrucciones SDD del proyecto frente a la generación automática de `AGENTS.md` en desarrollo.

## Ejecución y comprobaciones

Los comandos están en el [README](../../README.md). Las comprobaciones completadas fueron las siguientes.

| Área | Resultado |
| --- | --- |
| Instalación y dependencias | `npm ci` completó desde una copia limpia. El único lockfile es `package-lock.json` y su grafo quedó libre de Astro y del plugin de Tailwind para Vite. |
| Compilación y calidad | Pasaron `format:check`, `lint`, `typecheck` y `build`. Se comprobó una ruta MDX temporal en la copia de validación. |
| Desarrollo y producción | `npm run dev` y `npm start` sirvieron la portada. La compilación prerenderizó las rutas básicas y los cuatro detalles de proyecto. Los slugs desconocidos devuelven 404. |
| Navegación y recursos | Edge cargó las rutas, fotos, capturas y CV, con navegación por teclado, tamaños de 320 a 1440 px y acceso a las páginas profesionales con JavaScript desactivado. Sin errores de consola o hidratación. |
| Carga 3D | La portada realizó cero solicitudes a `/explore` y descargó cero chunks del renderer, incluso al pasar el cursor sobre el enlace. `/explore` mostró el estado de carga, renderizó con WebGL2 y mostró la alternativa con WebGL desactivado y al perder el contexto. |
| Escena a pantalla completa | El canvas llenó el viewport en escritorio, móvil y al cambiar de tamaño u orientación. En el servidor de desarrollo se verificaron 1914 × 949 y 900 × 520 con la hoja de Tailwind bloqueada, tanto al abrir la ruta directamente como al entrar desde la portada. La alternativa sin WebGL ocupó el viewport y el regreso funcionó con teclado, toque y clic. |
| Contenido | Los 29 recursos coinciden con `ea02e9e`. El CV servido coincide con el PDF original. [Inventario](content-inventory.md) |

La aprobación SDD se registra en las [tareas de Fase 1](../../specs/002-fase-1-nextjs/tasks.md).

## Pendientes fuera de esta fase

El diseño definitivo y el desarrollo de la escena interactiva corresponden a fases futuras. El contacto usa correo y redes porque aún falta definir el destino del formulario. El enlace de la demo de E-commerce se conserva con su estado de indisponibilidad.
