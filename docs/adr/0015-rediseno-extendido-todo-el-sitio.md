# ADR 0015 — Rediseño visual extendido a todo el sitio

Fecha: 2026-12-04
Estado: Aceptado (decisión explícita del propietario)

## Contexto

El propietario aprobó el checkpoint de la home (ADR 0014) con "ara ha millorat moltíssim" y pidió explícitamente extenderlo a todas las páginas ("vull aplicar-ho a totes les pàgines").

## Decisión

Se aplicó el mismo lenguaje visual (iconos propios, degradados sutiles dentro de la paleta existente, tarjetas con elevación al hover) a:

- `SolutionsSection.astro` (rejilla de sectores): mismo patrón de tarjeta con icono que en home.
- `SectorSection.astro` (página de cada sector individual): icono del sector sobre el título.
- `HowItWorksSection.astro`: mismas tarjetas de pasos con icono que en home (factorizado para no duplicar: `STEP_ICONS` ahora vive en `Icon.astro` y se reutiliza desde home y esta página).
- `IntegrationsSection.astro`: iconos de nube genéricos por proveedor (nunca logos reales de terceros).
- `SecuritySection.astro`: icono de escudo en la cabecera; check-circle/clock en vez de puntos en las dos columnas (real/previsto).
- `FeaturesSection.astro`: icono por funcionalidad (`FEATURE_ICONS`).
- `AboutSection.astro`, `ContactSection.astro` (icono de correo), `EarlyAccessSection.astro` (icono de éxito en el panel de confirmación), `PricingSection.astro` (check-circle en los planes; el plan destacado usa `.gradient-dark` en vez de un fondo plano).
- `DemoSection.astro`: el mockup interactivo ahora usa los mismos iconos de estado (reloj/check) que el mockup estático del hero — requirió separar el texto del estado en un `<span data-el="tag-text">` propio para que el script JS pueda seguir alternando el texto sin destruir el icono.
- Mapeos de iconos compartidos (`SECTOR_ICONS`, `STEP_ICONS`, `BENEFIT_ICONS`, `FEATURE_ICONS`) centralizados en `Icon.astro` para que home, soluciones, sectores, how-it-works y funcionalidades usen la misma asociación icono↔contenido sin duplicarla.
- `DESIGN_SYSTEM.md` actualizado para reflejar la decisión (ver su propia entrada fechada).

No se tocaron (fuera de alcance, no pedido): las páginas legales (`LegalPageSection.astro`, correcto que sigan siendo solo texto), la página 404 y `/verify/[token]` (transaccionales, de bajo tráfico, no son el "look" que el propietario estaba evaluando).

## Corrección de contenido real encontrada de paso

Al tocar `SecuritySection.astro` se detectó que `security.currentItems` en los 7 idiomas afirmaba *"esta página no tiene backend: el formulario todavía no guarda ni envía ningún dato"* — **falso** desde que se construyó el backend real en la Fase 5 (los leads sí se guardan en D1, sí se envía email de verificación real). Esto contradecía directamente la Política de Privacidad recién escrita (ADR 0013), que sí describe un tratamiento de datos real. Se corrigió el contenido en los 7 idiomas para reflejar el estado real: formulario con persistencia y verificación reales, cabeceras de seguridad básicas, panel de administración ya protegido con Cloudflare Access; y se movió "Turnstile en producción" a "previsto" (hoy solo en modo de pruebas, dato real).

## Verificado

Build + typecheck reales (0 errores) y revisión visual real en Chrome de: soluciones, sector individual (immobiliàries), precios, funcionalitats, seguretat, demo (incluyendo la interacción de marcar un documento como recibido, verificando que el icono cambia de reloj a check sin romper el script), contacte.
