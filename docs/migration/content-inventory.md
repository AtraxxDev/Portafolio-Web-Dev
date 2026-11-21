# Inventario de contenido · Astro a Next.js

El inventario toma como referencia el portafolio en Astro del commit `ea02e9e`. El contenido profesional se conserva en módulos TypeScript que pueden consumir el portafolio tradicional y la futura experiencia interactiva.

## Textos y datos

| Contenido recuperado | Origen en Astro | Ubicación en Next.js |
| --- | --- | --- |
| Nombre Elliot Reyes, alias AtraxxDev, edad registrada de 22 años, país México y CV | `src/data/profile.ts` y `src/components/about/About.astro` | [`src/content/profile.ts`](../../src/content/profile.ts) |
| Saludo, descripción de presentación y cinco roles en inglés: Game Programmer, Web Developer, Unity Developer, Software Developer y C# Developer | `src/components/hero/Hero.astro` y `src/components/hero/TypingHeadline.astro` | [`src/content/profile.ts`](../../src/content/profile.ts) |
| Biografía, formación en Creación de Videojuegos, experiencia en web, .NET y videojuegos, y especialidad en Unity para 2D, 3D, VR y móviles | `src/components/about/About.astro` | [`src/content/experience.ts`](../../src/content/experience.ts) |
| Presentación de contacto y año de copyright del portafolio anterior | `src/components/contact/Contact.astro` y `src/components/SiteFooter.astro` | [`src/content/profile.ts`](../../src/content/profile.ts) |
| Correo y URL de GitHub, LinkedIn, itch.io, Twitter, Instagram, YouTube y WhatsApp | `src/data/profile.ts` y `src/components/shared/SocialLink.astro` | [`src/content/links.ts`](../../src/content/links.ts). `profile.email` reutiliza el valor compartido. |
| 10 habilidades técnicas y 9 herramientas, con agrupaciones y logotipos | `src/data/skills.ts` | [`src/content/skills.ts`](../../src/content/skills.ts) |
| Categorías, títulos, tipos, descripciones, tecnologías, capturas y URL de cuatro proyectos | `src/data/projects.ts` | [`src/content/projects/index.ts`](../../src/content/projects/index.ts). Cada registro tiene un slug estable para los detalles y su reutilización futura. |
| Título y descripción SEO e idioma `es` | `src/pages/index.astro` y `src/layouts/BaseLayout.astro` | [`src/content/profile.ts`](../../src/content/profile.ts), como `seo` y `locale` |

### Proyectos

| Proyecto | Categoría | Slug | Captura original |
| --- | --- | --- | --- |
| Portafolio Web | Páginas web | `portafolio-web` | [`Project-Web-1.png`](../../src/assets/images/Project-Web-1.png) |
| E-commerce | Páginas web | `e-commerce` | [`Project-Web-2.png`](../../src/assets/images/Project-Web-2.png) |
| Recipe Rumble | Desarrollo de juegos | `recipe-rumble` | [`Project-GameDev-1.png`](../../src/assets/images/Project-GameDev-1.png) |
| Página Institucional | Páginas web | `pagina-institucional` | [`Project-Web-3.png`](../../src/assets/images/Project-Web-3.png) |

## Recursos conservados

| Recursos | Ubicación |
| --- | --- |
| Dos fotos y las cuatro capturas originales | [`src/assets/images/`](../../src/assets/images/). `profile.photos` y `projects` refieren las imágenes originales con importaciones estáticas de Next.js. |
| 19 logotipos de tecnologías y herramientas | [`public/img/brands/`](../../public/img/brands/) |
| Archivo Regular y Formula Condensed Light y Bold | [`src/assets/fonts/`](../../src/assets/fonts/). Disponibles para uso posterior. |
| CV original descargable | [`public/PDF/CV-ELLIOT-REYES.pdf`](../../public/PDF/CV-ELLIOT-REYES.pdf) |

Los 29 recursos conservan sus rutas y contenido. El CV tiene SHA-256 `502d0e5b9d8255c85993219f5e1aeb083bf2d1438eb1c256c92541b681785606`.

## Datos pendientes de confirmación

- El origen presenta la edad sin fecha de referencia y describe la trayectoria sin empleadores, cargos ni fechas. Se conservan los datos disponibles.
- El registro de E-commerce conserva la URL original y el estado de demo no disponible, documentado previamente tras una respuesta 404.
- El formulario anterior carecía de destino de envío. El correo y los perfiles existentes son los medios de contacto para esta fase.
- El texto recuperado está en español y los cinco roles originales están en inglés. Los campos tipados quedan disponibles para incorporar traducciones cuando se definan.
- Las rutas públicas de logotipos y CV usan la raíz de la aplicación. En Astro se componían con `import.meta.env.BASE_URL`.
