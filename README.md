# AtraxxDev

Portafolio de desarrollo de videojuegos y software de Elliot Reyes. La aplicación Next.js tiene una vista profesional provisional y una prueba técnica isométrica independiente en `/explore`.

## Ejecutar el proyecto

Usa Node.js 22.18 o superior y npm. La dependencia de desarrollo `node` fija la versión 22.23.4 para los scripts npm.

```sh
npm ci
npm run dev
```

Abre `http://localhost:3000` o el puerto que indique Next.js.

| Comando | Uso |
| --- | --- |
| `npm run build` | Compilar las rutas y los recursos de producción. |
| `npm start` | Servir localmente el resultado de `npm run build`. |
| `npm run lint` | Revisar el código con ESLint. |
| `npm run typecheck` | Generar los tipos de rutas y validar TypeScript estricto. |
| `npm run format:check` | Comprobar el formato del código y la configuración. |
| `npm run format` | Aplicar Prettier. |

## Rutas

| Ruta | Contenido |
| --- | --- |
| `/` | Introducción, proyectos, biografía, habilidades y contacto. |
| `/projects` | Índice de proyectos. |
| `/projects/[slug]` | Fichas generadas a partir del contenido compartido. |
| `/about` | Biografía, experiencia, foto y CV. |
| `/contact` | Correo y perfiles sociales. |
| `/explore` | Escena de prueba a pantalla completa con cámara ortográfica, suelo y cubo. Requiere WebGL2 para renderizar. |

Los Server Components de la vista profesional consumen `src/content/`. El módulo de exploración carga la escena 3D desde su propia ruta. Los enlaces a `/explore` desactivan la precarga.

## Documentación

- [Resumen de migración](docs/migration/summary.md) e [inventario de contenido](docs/migration/content-inventory.md).
- [Reglas SDD](AGENTS.md), [mapa vigente](Map.md) y [tareas de Fase 1](specs/002-fase-1-nextjs/tasks.md).
