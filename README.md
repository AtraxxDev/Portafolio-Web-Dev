# AtraxxDev

Portafolio de Elliot Reyes, Generalist Gameplay Programmer. La portada y las fichas de proyecto usan Next.js App Router, TypeScript, Tailwind CSS y fuentes locales. La demostración isométrica tiene su propia ruta.

## Desarrollo local

Usa Node.js 22.18 o superior y npm. Los scripts npm usan la dependencia de desarrollo `node`, fijada en 22.23.4.

```sh
npm ci
npm run dev
```

Abre [la portada local](http://localhost:3000) o el puerto que indique Next.js.

| Comando                | Uso                                                  |
| ---------------------- | ---------------------------------------------------- |
| `npm run build`        | Compilar la aplicación de producción.                |
| `npm start`            | Servir la última compilación localmente.             |
| `npm run lint`         | Ejecutar ESLint.                                     |
| `npm run typecheck`    | Generar tipos de ruta y validar TypeScript estricto. |
| `npm run format:check` | Comprobar el formato.                                |
| `npm run format`       | Aplicar Prettier.                                    |

## GitHub Pages

El [flujo de GitHub Actions](.github/workflows/pages.yml) publica la exportación estática de `main`. El prefijo de URL se toma de la configuración de Pages y el artefacto contiene la salida de `out/`.

Para reproducir la exportación del repositorio, ejecuta `npm run build:pages`. El comando usa `/Portafolio-Web-Dev` como prefijo local por defecto. Puedes cambiarlo con `NEXT_PUBLIC_BASE_PATH`.

## Rutas

| Ruta               | Contenido                                                                                   |
| ------------------ | ------------------------------------------------------------------------------------------- |
| `/`                | Hero, catálogo, biografía y CV, especialidades, trayectoria y contacto.                     |
| `/projects`        | Catálogo con los mismos filtros de la portada.                                              |
| `/projects/[slug]` | Ficha estática con video, visor de capturas, descripción y secciones técnicas.              |
| `/about`           | Perfil, CV, habilidades y trayectoria.                                                      |
| `/contact`         | Formulario y perfiles sociales.                                                             |
| `/explore`         | Escena isométrica en desarrollo. Los accesos del portafolio están deshabilitados por ahora. |

## Editar contenido

- **Perfil y CV.** Edita [el perfil](src/content/profile.ts) para cambiar los textos y la ruta pública del documento. Reemplaza [el PDF](public/PDF/CV-ELLIOT-REYES.pdf) o coloca el nuevo archivo en `public/PDF/` y cambia `profile.cvUrl` a `/PDF/nombre.pdf`.
- **Correo y redes.** Edita `contactEmail` y las URL de `socialLinks` en [enlaces](src/content/links.ts). El hero muestra LinkedIn, GitHub e itch.io. La página de contacto reúne las redes configuradas.
- Los logotipos sociales se sirven desde [los recursos locales](public/img/brands/social/). Son SVG de [Font Awesome Free 6.7.2](https://github.com/FortAwesome/Font-Awesome/tree/6.7.2/svgs/brands), © Fonticons, Inc., bajo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- El inventario de tecnologías incluye marcas de [Devicon 2.17.0](https://github.com/devicons/devicon/tree/v2.17.0) y [Simple Icons 16.0.0](https://github.com/simple-icons/simple-icons/tree/16.0.0). Consulta la [licencia MIT de Devicon](public/img/brands/LICENSE-Devicon.txt) y las [condiciones de Simple Icons](https://github.com/simple-icons/simple-icons/blob/16.0.0/DISCLAIMER.md).
- Los iconos de asistentes incluyen el [recurso oficial de Kiro](https://github.com/kirodotdev/Kiro/blob/main/assets/kiro-icon.png) y [Codex en Devicons](https://devicons.io/icons/codex/), con su [licencia MIT](public/img/brands/LICENSE-Devicons.txt).
- **WhatsApp.** El número público del portafolio ya está configurado. Para sustituirlo, define `NEXT_PUBLIC_WHATSAPP_NUMBER` en `.env.local` con el código de país y el número, solo dígitos. Para desactivarlo, define `NEXT_PUBLIC_WHATSAPP_NUMBER=`. Reinicia el servidor de desarrollo o vuelve a compilar para producción. Email sigue disponible en ambos casos.
- **Proyectos reales.** Edita los [registros históricos](src/content/projects/real.ts), los [sitios de agencia](src/content/projects/agency.ts) o las [aplicaciones y colaboraciones](src/content/projects/professional.ts). El [catálogo](src/content/projects/index.ts) valida slugs y alimenta la búsqueda por nombre, los filtros, las rutas y la navegación. `featuredOrder` ordena el catálogo. El [carrusel de portada](src/features/portfolio/components/featured-game.tsx) define qué proyectos aparecen y enlaza sus videos y fotogramas en `public/media/projects/`.
- **Visibilidad.** Producción publica las fichas verificadas. Los borradores de proyectos reales están disponibles en desarrollo. Los proyectos marcados como confidenciales se excluyen en ambos entornos. El [modelo](src/content/projects/model.ts) distingue el estado editorial y el del proyecto.
- **Estados.** Usa `status: 'archived'` para proyectos archivados. Usa `release: 'production'` en sitios publicados y `release: 'maintained'` cuando siguen recibiendo actualizaciones. Los proyectos con demo publicada usan `release: 'demo'`. El catálogo muestra seis tarjetas por página.
- **Video.** El primer video reproducible de `media` se muestra al inicio de la ficha. Para MP4, añade `{ kind: 'video', src: '/media/projects/proyecto.mp4', caption: 'Gameplay' }` y guarda el archivo en `public/media/projects/`. Puedes indicar `poster` y subtítulos WebVTT en `captions` con sus rutas públicas. Para YouTube, usa `{ kind: 'external-video', href: 'https://www.youtube.com/watch?v=…', caption: 'Gameplay' }`. El iframe se carga después de pulsar Reproducir.
- **Screenshots.** Las capturas de `media` aparecen en una sección aparte y se abren en un visor de la misma ficha. Identifica los recortes de archivo en sus pies. Las capturas y el video de Recipe Rumble proceden de su [página oficial](https://atraxxdev.itch.io/recipe-rumble).
- **Trayectoria y habilidades.** Edita [la cronología](src/content/timeline.ts) y [las habilidades y herramientas](src/content/skills.ts). Conserva las fechas y responsabilidades acreditadas.
- **Diseño.** Consulta [las reglas del proyecto](docs/DESIGN_RULES.md). La paleta se define en [globals.css](src/app/globals.css) y las fuentes locales en [el layout profesional](<src/app/(portfolio)/layout.tsx>).

El formulario prepara un borrador con nombre, correo, asunto y mensaje. El visitante revisa y confirma el envío en WhatsApp o en su cliente de correo. La aplicación no guarda esos datos.

## Seguimiento

[Reglas SDD](AGENTS.md) · [Mapa del proyecto](Map.md). Las especificaciones se guardan localmente en `specs/`.
