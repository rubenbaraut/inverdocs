# ADR 0016 — Playground funcional (demo real de dos lados, no el SaaS)

Fecha: 2026-12-09
Estado: Aceptado (encargo explícito del propietario, plan previo aprobado con "si")

## Contexto

El propietario pidió sustituir la demo interactiva (`DemoSection.astro`), que era 100% simulada en el cliente sin ninguna llamada de red, por un expediente real persistido en D1 con dos lados funcionales: el profesional crea un expediente y el cliente adjunta documentos, todo con datos ficticios. Explícitamente **no** es el SaaS definitivo: sin cuentas, sin subida real de archivos, sin pago. El encargo pedía además un plan previo con archivos afectados, cambios de base de datos y estimación de esfuerzo antes de implementar, y un objetivo orientativo de completarlo en una sesión (~4h).

## Decisión

- **Acceso por token de capacidad, sin cuentas ni cookies de sesión**: cada expediente tiene un `ownerTokenHash` y un `clientTokenHash` (solo el hash SHA-256 se guarda en D1, igual que `verification_tokens` — `packages/security/src/tokens.ts`). El token en claro solo existe una vez, en la respuesta de creación; **no se puede volver a mostrar** si se pierde. Se eligió esto en vez de una sesión con cookie porque el profesional necesita acceder desde varios dispositivos sin flujo de login, que es justo lo que el encargo permitía explícitamente ("o un mecanismo equivalente").
- **Caducidad de 24h con borrado perezoso**, sin cron nuevo: cada lectura de un token primero borra expedientes caducados (`DELETE ... WHERE expires_at < now()`), igual que la limpieza pendiente de `rate_limit_events`.
- **Esquema nuevo** en `packages/database/src/schema.ts`: `playground_cases` (token hashes, plantilla, título, locale, caducidad) y `playground_documents` (etiqueta, estado, motivo de rechazo), con `onDelete: 'cascade'`. Migración `0002_overconfident_kinsey_walden.sql` generada con `drizzle-kit generate` y aplicada en local.
- **Catálogo de 4 plantillas** (alquiler, compraventa, intermediación hipotecaria, gestoría) con su checklist de documentos por defecto, embebido en el `Dictionary` de `packages/i18n` (sección `playground`) en los 7 idiomas — no en un fichero de datos aparte, porque las etiquetas necesitan traducción y el tipo `Dictionary` ya obliga a paridad de claves entre idiomas.
- **3 PDFs ficticios genéricos** (`apps/web/public/playground-samples/`) con texto de marca de agua, reutilizados para cualquier documento — no una biblioteca realista por tipo.
- **Rutas nuevas**: `apps/web/src/pages/[locale]/playground/[token].astro` (panel de gestión del profesional) y `apps/web/src/pages/d/[token].astro` (portal del cliente, deliberadamente fuera del prefijo de idioma, igual que el enlace de ejemplo `inverdocs.com/d/...` que ya mostraba la demo anterior; el idioma se elige con `?lang=`). Ambas siguen el patrón ya establecido por `verify/[token].astro`: `prerender = false`, cabecera mínima propia, `noindex`, `<script define:vars>` con `fetch()` — sin React ni ningún otro framework de islas.
- **5 endpoints** bajo `apps/web/src/pages/api/v1/playground/`: crear expediente, estado, adjuntar documento (solo rol cliente), revisar documento (solo rol propietario), eliminar expediente (solo rol propietario). Mismo patrón que `verify.ts` (`jsonResponse` local, `createDb(env.DB)`, Zod).
- **Simplificaciones acordadas explícitamente en el plan** (recortes frente al encargo original, para caber en una sesión):
  - Sin polling automático: solo botón "Actualizar"/"Refresh" (el encargo lo condicionaba a "si resulta sencillo").
  - Sin Turnstile al crear un expediente: compensado con límite de tasa de 5/10min/IP (el encargo lo condicionaba a "si resulta necesario"; un captcha además choca con "sin registro").
  - Sin analítica: no existe infraestructura de analítica en el repositorio todavía (solo mencionada como hipótesis en `MASTER_PROMPT.md`), así que la sección 13 del encargo no aplicaba.
  - Tests automatizados limitados a lógica pura (ver más abajo), el resto verificado manualmente.
- **Primeros tests automatizados del repositorio**: se añadió Vitest (no existía ninguna suite de tests en todo el monorepo hasta ahora) en `packages/validation` (esquemas Zod del playground) y `apps/web` (`playgroundCaseExpired`), y un paso `Test` nuevo en el job `build` de `.github/workflows/ci.yml`.
- **Middleware y `robots.txt`**: `Cache-Control: no-store` y `X-Robots-Tag: noindex, nofollow` para `/d/*` y `/*/playground/*` vía `middleware.ts`; entradas `Disallow` explícitas en `robots.txt.ts` como defensa en profundidad (hoy redundante porque `SITE_INDEXABLE` ya bloquea todo el sitio).

## Verificado

`astro check` (0 errores), `astro build` real vía Docker (el único camino posible en esta máquina, macOS 12.6 sin soporte de `workerd` nativo), `pnpm run test` (14 tests, todos pasan), y el flujo completo end-to-end con `curl` contra `wrangler`/`astro dev` real en Docker con D1 local: creación de expediente, lectura de estado por ambos roles, adjuntar documento como cliente, aprobar/rechazar como propietario, rechazo cruzado de permisos (cliente no puede revisar, propietario no puede adjuntar), límite de tasa (bloquea al 6º intento en 10 minutos), borrado de expediente, cabeceras `no-store`/`noindex` en `/d/:token`. **No se pudo verificar visualmente con Chrome** (extensión desconectada en esta sesión, mismo problema ya documentado en una tarea anterior) — pendiente de una verificación visual cuando la extensión esté disponible.

## Pendiente

Ver "Playground funcional" en `docs/known-issues.md` para el detalle completo de los recortes y sus consecuencias. No se ha hecho push ni desplegado a producción — queda pendiente de autorización explícita del propietario, igual que el resto de esta sesión.
