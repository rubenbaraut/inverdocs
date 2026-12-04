// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Fase 5: se necesitan endpoints dinámicos (/api/v1/leads, verificación de
  // email). Las páginas de marketing existentes se marcan `prerender = true`
  // explícitamente para que sigan siendo estáticas (mismo rendimiento/SEO
  // que antes, ver ADR 0009).
  output: 'server',
  adapter: cloudflare({
    imageService: 'compile',
  }),
  vite: {
    plugins: [tailwindcss()],
  },
});
