# ADR 0005 — i18n: registro de rutas tipado en lugar del i18n nativo de Astro

- Estado: aceptado
- Fecha: 2026-12-04

## Contexto

`PRODUCT_SPEC.md` exige 7 idiomas (ca, es, en, fr, de, it, pt; catalán fuente y predeterminado, `/` redirige a `/ca/`), **slugs localizados distintos por página** (ejemplo dado: `es/inmobiliarias`, `en/real-estate-agencies`, `fr/agences-immobilieres`...), un registro tipado de IDs de ruta estables, un único canonical por página, hreflang recíproco y x-default, y "paridad de claves" en las traducciones.

Astro trae una integración i18n nativa (`i18n.locales`/`defaultLocale`/`routing`), pero esa integración asume el mismo slug en todos los idiomas, solo con el prefijo de idioma cambiando — no soporta slugs distintos por idioma para la misma página sin más capas por encima. Como el spec pide explícitamente slugs localizados reales, no solo un prefijo, no encaja usar esa integración.

## Decisión

- Nuevo paquete `@inverdocs/i18n` (`packages/i18n`), fuente TS sin paso de build propio (igual que otros paquetes del monorepo, resuelto directamente por Vite/Astro):
  - `locales.ts`: lista de 7 locales, locale por defecto, nombres nativos, y `matchBrowserLocale` para la sugerencia de idioma.
  - `routes.ts`: `RouteId` (unión de IDs estables) → slug por locale. **Solo se declara `home` por ahora** — el resto de rutas de `PRODUCT_SPEC.md` (sectores, precios, recursos, legal...) se añaden una a una cuando se construya cada página real en Fase 4+, no se fijan slugs de antemano para páginas que no existen todavía.
  - `paths.ts`: helpers puros `localePath`/`localeUrl`/`getAlternates`/`getCanonical`/`getXDefault`, construidos sobre el registro.
  - `types.ts` + `dictionaries/*.ts`: un diccionario por idioma tipado con `satisfies HomeDictionary`, más `Record<Locale, HomeDictionary>` en el índice. Esto hace que la "paridad de claves" sea una garantía de compilación (TypeScript falla si a un idioma le falta o le sobra una clave), no una revisión manual.
- Ruta de página: `apps/web/src/pages/[locale]/index.astro` con `getStaticPaths()` generando las 7 páginas estáticas. `/` (raíz) ya no es una página: se elimina `index.astro` de la raíz y se añade `apps/web/public/_redirects` con `/  /ca/  301` — Cloudflare Workers con static assets soporta nativamente este archivo (confirmado en la documentación oficial: se aplica a nivel de plataforma sobre las respuestas de assets estáticos, sin necesitar código de Worker). Verificado en el build: `✨ Parsed 1 valid redirect rule.`
- Sugerencia discreta de idioma: script cliente mínimo (sin librería), usando `navigator.languages` + `localStorage` (no cookies, para no entrar en el ámbito del banner de consentimiento de Fase 7) para mostrar un banner descartable que nunca redirige por sí solo — cumple literalmente "sugerencia discreta... nunca redirección forzada posterior".

## Consecuencias

- Verificado con build real: 7 páginas generadas (`/ca/`, `/es/`, `/en/`, `/fr/`, `/de/`, `/it/`, `/pt/`), cada una con `canonical` autorreferencial y los 7 `hreflang` recíprocos + `x-default` apuntando a `/ca/` (comprobado inspeccionando el HTML generado, no solo asumido).
- Verificado visualmente en Chrome real (no solo build): contenido en español e inglés se renderiza correctamente; en alemán (idioma con palabras largas, uno de los casos de prueba de aceptación del plan) el layout no se rompe; el banner de sugerencia de idioma aparece, el botón "cambiar" navega y "no, gracias" lo descarta sin recargar la página.
- El contenido de cada idioma es deliberadamente mínimo (lema + identidad, ya fijados en `PRODUCT_SPEC.md`, más un aviso de fase) — el copy comercial completo (secciones de home, sectores, precios, FAQ) es Fase 4 y no se ha escrito todavía. No se considera esto una violación de "no publicar traducciones incompletas": lo publicado en cada idioma es completo y equivalente entre sí, solo que deliberadamente breve.
- Pendiente para cuando se construyan páginas reales en Fase 4: añadir sus `RouteId` y slugs localizados al registro de `routes.ts` (ahí es donde se decidirán los slugs reales de sectores/precios/etc., no antes).
