// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';

// Todo el panel es dinámico (datos privados, por petición) — sin páginas
// prerenderizadas, a diferencia de apps/web.
export default defineConfig({
  output: 'server',
  // Sin sesiones de Astro: evita que el adaptador inyecte un KV namespace
  // que no usaríamos (ver apps/web/wrangler.jsonc, donde sí hubo que
  // aprovisionar uno porque esto no estaba desactivado).
  session: false,
  // 'compile': optimización en build, sin necesitar un binding IMAGES
  // (mismo motivo que session:false — evitar otro recurso sin aprovisionar).
  adapter: cloudflare({ imageService: 'compile' }),
  vite: {
    plugins: [tailwindcss()],
  },
});
