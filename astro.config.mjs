import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Keep the original portfolio in dist/ while the migration is reviewed.
  outDir: './dist-astro',
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
});
