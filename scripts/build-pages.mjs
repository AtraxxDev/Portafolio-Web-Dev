import { spawnSync } from 'node:child_process';
import { readdir, rename } from 'node:fs/promises';
import { join, relative, resolve, sep } from 'node:path';

const build = spawnSync(
  process.execPath,
  ['node_modules/next/dist/bin/next', 'build', '--webpack'],
  {
    stdio: 'inherit',
    env: {
      ...process.env,
      PAGES_EXPORT: 'true',
      NEXT_PUBLIC_BASE_PATH:
        process.env.NEXT_PUBLIC_BASE_PATH ?? '/Portafolio-Web-Dev',
    },
  },
);

if (build.error) throw build.error;
if (build.status !== 0) process.exit(build.status ?? 1);

// Next.js 16.4 deja los archivos de precarga RSC en subcarpetas al exportar en Windows.
// El navegador solicita esos mismos archivos con los segmentos unidos por puntos.
if (process.platform === 'win32') {
  const output = resolve('out');
  const entries = await readdir(output, {
    recursive: true,
    withFileTypes: true,
  });

  for (const entry of entries) {
    if (!entry.isFile() || !entry.name.endsWith('.txt')) continue;

    const source = join(entry.parentPath, entry.name);
    const parts = relative(output, source).split(sep);
    const segment = parts.findIndex((part) => part.startsWith('__next.'));
    if (segment === -1 || segment === parts.length - 1) continue;

    const destination = join(
      output,
      ...parts.slice(0, segment),
      parts.slice(segment).join('.'),
    );
    await rename(source, destination);
  }
}
