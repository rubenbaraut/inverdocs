# ADR 0011 — Fase 7 (parte 1): SEO técnico

Fecha: 2026-12-04
Estado: Aceptado (parte técnica; analítica/CMP y legal van en entregas separadas de la misma fase)

## Contexto

`IMPLEMENTATION_PLAN.md` fase 7 agrupa tres bloques distintos: SEO/GEO técnico, analítica con CMP de consentimiento, y legal. Se abordan por separado porque tienen riesgos muy distintos: el SEO técnico no depende de ninguna cuenta externa ni dato legal; la analítica necesita decisiones del propietario (IDs de GA4/GTM reales o ninguno); lo legal necesita datos de identidad reales que no se pueden inventar (`CLAUDE.md`: "No inventar datos legales").

Este ADR cubre solo el SEO técnico.

## Decisiones

1. **Interruptor único de indexabilidad**: `SITE_INDEXABLE` en `packages/i18n/src/paths.ts`, hoy `false`. Controla a la vez el `<meta name="robots">` de cada página (vía `SeoHead.astro`) y el contenido de `robots.txt` (`Disallow: /` completo mientras sea `false`). Se construye toda la infraestructura (sitemaps, JSON-LD, llms.txt) ya funcionando correctamente, pero el sitio sigue sin ser indexable hasta que el propietario dé la aprobación explícita del "Gate de producción" (`IMPLEMENTATION_PLAN.md`). No se activa por iniciativa propia.
2. **`SeoHead.astro` ampliado**: añade `description` (obligatoria, reutiliza copy ya existente y revisado — campos `intro`/`body`/`heroSubtitle` de cada sección del diccionario, nunca texto nuevo inventado solo para SEO), Open Graph y Twitter Card, y un prop `jsonLd` para inyectar los schemas de cada página. Prop `forceNoindex` para páginas transaccionales (aunque no se usa hoy porque `/verify/[token].astro` ya tenía su propio `<head>` independiente con `noindex` fijo).
3. **JSON-LD** (`apps/web/src/lib/jsonld.ts`): `Organization` + `WebSite` solo en portada; `WebPage` + `BreadcrumbList` en el resto. Datos: nombre "inverdocs", URL del sitio, logo (el favicon ya existente) — ningún dato de identidad legal (razón social, NIF...), que no pertenece a este schema. Las migas de pan reutilizan la etiqueta "inverdocs" ya visible en el logo/wordmark de `Header.astro`, no inventan una etiqueta nueva de "Inici".
4. **Sitemaps**: `sitemap-index.xml` + un `sitemap-{locale}.xml` por idioma (7), generados dinámicamente desde el registro `ROUTES` existente — ninguna URL hardcodeada por duplicado. Quedan fuera a propósito las páginas transaccionales (`/verify/...`) y los endpoints de API.
5. **`robots.txt`**: cuando `SITE_INDEXABLE` sea `true`, permite explícitamente Googlebot/Bingbot/OAI-SearchBot/ChatGPT-User/Claude-SearchBot/Claude-User/PerplexityBot, bloquea GPTBot/ClaudeBot/Google-Extended (entrenamiento) y expone `Sitemap:`. Documentado en el propio código que esto no es control de acceso ni garantía (`TECHNICAL_SPEC.md`).
6. **`llms.txt`/`llms-full.txt`**: generados desde el registro de rutas y las traducciones reales en catalán (idioma editorial por defecto, `PRODUCT_SPEC.md`), con enlaces absolutos. Ningún texto promete ni insinúa un efecto sobre cómo un modelo de IA trata el contenido.
7. **Página 404 localizada**: `apps/web/src/pages/404.astro` (global, Astro no permite un 404 per-locale real) detecta el idioma a mano desde el primer segmento de la URL — mismo patrón que la página de verificación — y usa un nuevo bloque `notFound` añadido a los 7 diccionarios. Siempre `noindex`.

## Verificación realizada

- `pnpm --filter @inverdocs/web typecheck` y `build`: 0 errores, 112 páginas + nuevos endpoints de texto/XML generados correctamente en `dist/client` (`robots.txt`, `llms.txt`, `llms-full.txt`, `sitemap-index.xml`, 7× `sitemap-{locale}.xml`, `404.html`).
- **Verificación real con el dev server**: `curl` contra `/ca/` confirma `meta description`, Open Graph, Twitter Card, hreflang completo, canonical, y los dos JSON-LD de portada (`Organization`+`WebSite`); contra `/ca/immobiliaries/` confirma `WebPage`+`BreadcrumbList` con la jerarquía correcta (inverdocs → Solucions per sector → Immobiliàries). `robots.txt` servido real: `Disallow: /` (coherente con `SITE_INDEXABLE = false`).
- **Revisión visual real en Chrome**: página 404 en catalán, con el logo, el texto traducido y el botón de vuelta al inicio.

## Pendiente (misma fase 7, entregas separadas)

- CMP de consentimiento (Vanilla CookieConsent) + paquete `@inverdocs/analytics` tipado con proveedor GTM/noop desactivado si faltan IDs — Basic Consent Mode v2.
- Páginas legales (`legal/privacitat`, `legal/cookies`, `legal/avis-legal`, `legal/condicions-acces-anticipat`) en 7 idiomas: bloqueadas hasta tener del propietario los datos reales de identidad (razón social, NIF, dirección, emails, jurisdicción) — no se inventan.
- Keyword map CSV por página/idioma/intención: no se ha preparado todavía.
- Validación automatizada de SEO en CI (rutas/traducciones/enlaces/sitemap/metadata) — pendiente, parte de la suite de tests que falta en todo el proyecto.
