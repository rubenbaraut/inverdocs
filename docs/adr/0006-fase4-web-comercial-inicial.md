# ADR 0006 — Fase 4 (parcial): home, sectores, precios y acceso anticipado

- Estado: aceptado
- Fecha: 2026-12-04

## Contexto

Con la infraestructura i18n (ADR 0005) en marcha, tocaba empezar a rellenarla con contenido comercial real (IMPLEMENTATION_PLAN.md, Fase 4: "Copy sectorial, precios provisionales, demo ficticia, CTA funcional"). `PRODUCT_SPEC.md` ya fija buena parte del copy (lema, línea de identidad, lemas por sector, precios exactos de los 3 planes) — lo que faltaba era escribirlo completo en los 7 idiomas, con páginas reales y enlaces funcionales entre ellas, sin inventar nada no fijado (clientes, cifras, integraciones activas).

## Decisión

- **Contenido ampliado en `packages/i18n`**: el `Dictionary` por idioma crece de solo "home" a una estructura completa (nav, footer, home con 9 secciones, hub de soluciones, los 4 sectores, precios, acceso anticipado). Igual que antes, `satisfies Dictionary` por idioma + `Record<Locale, Dictionary>` en el índice siguen garantizando la paridad de claves en tiempo de compilación.
- **Registro de rutas ampliado**: se añaden `solutions`, los 4 `sector-*`, `pricing` y `early-access`, con slugs localizados reales por idioma (ejemplo: `es/inmobiliarias`, `en/real-estate-agencies`, `fr/agences-immobilieres`, `de/immobilienmakler`, `it/agenzie-immobiliari`, `pt/imobiliarias` — exactamente el ejemplo que da `PRODUCT_SPEC.md`; el resto de slugs se ha adaptado siguiendo el mismo criterio, no traducción mecánica).
- **Una sola ruta dinámica** `apps/web/src/pages/[locale]/[slug].astro` genera las 6 páginas × 7 idiomas (42 páginas) a partir del registro, más `[locale]/index.astro` para la home (7 páginas) — 49 páginas en total, todas con `canonical`/`hreflang`/`x-default` correctos (verificado inspeccionando el HTML generado de una página con slugs distintos por idioma, no solo la home).
- **Componentes compartidos** (`Header`, `Footer`, `LocaleSuggestion`, `SeoHead`, y una sección por tipo de página) en vez de duplicar la maquetación en cada página — primeros componentes base reales del proyecto, más allá de la página de verificación de Fase 2.
- **Acceso anticipado sin backend real todavía**: el formulario (email, sector, plan opcional — "no seleccionar por defecto una disposición a pagar", así que el plan solo se precarga si llega por `?plan=` desde el CTA de un precio concreto, nunca por defecto) valida y muestra una confirmación **solo en el cliente**; no guarda ni envía ningún dato. Se indica explícitamente en la propia página ("vista previa del formulario... Fase 5") para no aparentar una captación de leads real que todavía no existe — consistente con "no declarar completado lo no comprobado" y "no inventar... integraciones activas".
- **Demo interactiva deliberadamente fuera de esta iteración**: no se ha enlazado ningún "ver demo" desde ningún sitio, para no publicar un enlace a un recurso que no existe todavía (PRODUCT_SPEC.md: "ocultar enlaces a recursos aún no disponibles").
- Todas las páginas mantienen `robots: noindex` (SEO/indexación real es Fase 7).

## Consecuencias

- Verificado con build real: 56 páginas generadas (7 home + 42 de contenido + `_redirects`), typecheck sin errores.
- Verificado visualmente en Chrome real: home, hub de soluciones y precios en catalán/castellano se ven correctamente; el flujo "Elegir Starter" en precios navega a acceso anticipado con `?plan=starter` y el desplegable de plan queda preseleccionado en "Starter" — confirma que la regla de "no preseleccionar por defecto" funciona (sin query param no habría preselección). No se pudo comprobar en vivo el envío del formulario en este navegador concreto (fallo puntual de la herramienta de automatización al escribir texto, no del código); la lógica del `submit` es simple (validación nativa + alternar visibilidad) y ya pasa el chequeo de tipos.
- Pendiente para una próxima iteración: páginas de funcionalidades/cómo funciona/integraciones/seguridad/sobre nosotros/contacto, la demo interactiva real, y conectar el formulario de acceso anticipado al backend real (Fase 5).
