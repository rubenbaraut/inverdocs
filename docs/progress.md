# Progreso

## 2026-12-04 — Fase 0 y Fase 1 (parcial)

### Hecho y comprobado

- **Fase 0 (inspección):** directorio de trabajo estaba vacío, sin git. Se recibieron 6 documentos de especificación (`CLAUDE.md`, `MASTER_PROMPT.md`, `PRODUCT_SPEC.md`, `TECHNICAL_SPEC.md`, `DESIGN_SYSTEM.md`, `IMPLEMENTATION_PLAN.md`) y se colocaron en la raíz del repo. `git init`, rama `main`. Remoto `origin` configurado hacia `https://github.com/rubenbaraut/inverdocs.git` (sin push — ver ADR 0002).
- **Fase 1 (monorepo):**
  - `pnpm-workspace.yaml` + `package.json` raíz con scripts (`dev`, `build`, `typecheck`, `lint`, `test`, `check`, y variantes `:docker`).
  - `apps/web`: proyecto Astro (`^7.4.14`) con adaptador `@astrojs/cloudflare` (`^14.4.10`), TypeScript strict (`^6.0.3` — ver known-issues), salida estática, `wrangler.jsonc` mínimo.
  - **Build verificado realmente:** `pnpm build:docker` ejecutado de extremo a extremo, genera `apps/web/dist/` correctamente (1 página, `/index.html`).
  - **Dev server verificado realmente:** `pnpm dev:docker` levantado, `curl http://localhost:4321/` → `200`, HTML servido correctamente.
  - **Typecheck verificado realmente:** `pnpm --filter @inverdocs/web typecheck` → 0 errores, 0 warnings, 0 hints (4 archivos).
  - **Build/dev nativos en esta máquina (macOS 12.7.6): fallan** por incompatibilidad de `workerd` con el SO — ver `docs/known-issues.md` y ADR 0001. No se ocultó este fallo; se mitigó con un flujo Docker documentado y probado.
  - CI inicial (`.github/workflows/ci.yml`): typecheck + lint + build en `ubuntu-latest`, con pnpm/Node vía Corepack y `.nvmrc`, acciones de terceros fijadas por SHA. **No ejecutado todavía en GitHub real** (no se ha hecho push) — solo validado el razonamiento de que un runner Linux reciente no debería sufrir el mismo bloqueo de `workerd`.
  - Documentación de gobierno creada: `README.md`, `CONTRIBUTING.md`, `SECURITY.md`, `CHANGELOG.md`, `AGENTS.md`, `docs/known-issues.md`, `docs/adr/0001-*.md`, `docs/adr/0002-*.md`.

### No hecho todavía (siguiente, Fase 2 — requiere checkpoint de marca)

- Propuesta visual (paleta, tipografía Geist autoalojada, logo/monograma SVG) — `DESIGN_SYSTEM.md` exige mostrar la propuesta en un checkpoint antes de extenderla a componentes. **No implementado aún.**
- Componentes base (header, footer, hero, etc.) — dependen del checkpoint anterior.
- Tailwind 4 todavía no instalado en `apps/web` (se añadirá junto con la propuesta visual, no antes, para no fijar decisiones de diseño sin aprobación).

### Decisiones pendientes de confirmación del propietario

1. **Push a GitHub:** ¿autorizado ya, o se espera confirmación explícita cada vez? (ADR 0002.) Importante: si Cloudflare ya tiene integración de deploy automático sobre ese repo, un push a `main` podría disparar un despliegue real — hay que confirmar esto antes de cualquier push.
2. **Checkpoint de marca (Fase 2):** antes de generar el logo/monograma SVG y la paleta definitiva, ¿se quiere ver una propuesta primero (bocetos/opciones) o continuar directo con la paleta ya fijada en `DESIGN_SYSTEM.md` (mediterranean-green) y solo el logo como propuesta?
3. Sin credenciales reales de Resend/Turnstile/Cloudflare D1/Access todavía — se usarán mocks locales en fases posteriores según el plan; no se ha pedido nada de esto aún porque no hace falta en Fase 0/1.

## 2026-12-04 — Push manual y Cloudflare Workers Builds

- El propietario hizo `git push` manualmente (bloqueado para el agente por el clasificador de permisos del entorno, al apuntar a una cuenta GitHub distinta a la configurada en la sesión — ver ADR 0002 actualizado).
- Decisión: un único entorno/Worker por ahora (sin split staging/producción todavía), consistente con el `wrangler.jsonc` actual (`inverdocs-web`, sin bindings). El split staging/producción de `TECHNICAL_SPEC.md` se revisará más adelante, no es necesario para este andamiaje inicial.
- Conexión de Cloudflare Workers Builds (Git integration) al repositorio **debe hacerla el propietario en el dashboard de Cloudflare** — requiere autorizar la GitHub App de Cloudflare con su propia cuenta; el agente no tiene ni debe intentar tener acceso a esa cuenta. Pasos indicados: Root directory `apps/web`, build command `pnpm install && pnpm run build`, deploy command por defecto (`npx wrangler deploy`).
- Pendiente de confirmar: resultado del primer build en Cloudflare (no verificado por el agente, al no tener acceso al dashboard).
- **Primer intento de deploy falló:** build correcto (genera `apps/web/dist/`), pero `npx wrangler deploy` se ejecutó desde la raíz del monorepo (workspace pnpm) en lugar de `apps/web`, y Wrangler rechazó continuar ("application detection logic has been run in the root of a workspace"). Causa: el **Root directory** del proyecto en Cloudflare Workers Builds no estaba fijado a `apps/web` (ese ajuste determina el cwd tanto del build como del deploy command). El propietario corrigió el ajuste en el dashboard (Settings → Builds → Build configuration → Root directory: `apps/web`).
- El agente no tiene credenciales de Cloudflare en esta sesión (ni API token ni acceso al dashboard), por lo que no pudo diagnosticar ni corregir esto directamente — se hizo por log pegado manualmente por el propietario. Pendiente: si se quiere que el agente inspeccione/corrija Cloudflare directamente en el futuro, el propietario debe proporcionar un API token con los scopes mínimos necesarios (Workers Scripts:Edit, Workers Builds:Edit).
- **Segundo intento (tras corregir Root directory):** un push con cambios solo fuera de `apps/web` (`docs/progress.md`) no disparó ningún build — Cloudflare Workers Builds, en modo monorepo, solo vigila cambios dentro del Root directory configurado. Se confirmó la hipótesis con un commit de prueba dentro de `apps/web` (marcador temporal de texto en `index.astro`), que sí disparó un build automático (`77deff11`, "Ready" en 44s).
- **Build automático quedó en 0% de tráfico:** el build se completó y quedó "Ready", pero la versión no se sirvió en la URL en vivo (se verificó visitando el sitio: seguía mostrando el contenido anterior sin el marcador). Causa probable: despliegues manuales previos desde el dashboard (`cc122b69`, `5380e6a5`) habían fijado el reparto de tráfico. **Resuelto** disparando manualmente un nuevo build desde el dashboard con los Build settings ya corregidos (Root directory `apps/web`, build/deploy commands correctos) — ese build sí quedó servido al 100%; verificado visitando la URL en vivo, que mostró el marcador de prueba correctamente.
- **Marcador de prueba retirado** de `apps/web/src/pages/index.astro` tras confirmar que el pipeline funciona de extremo a extremo (push a `main` dentro de `apps/web` → build → deploy → visible en la URL en vivo). Pendiente de verificar en una futura iteración: si un push normal (sin intervención manual en el dashboard) vuelve a quedar al 100% de tráfico automáticamente, o si el reparto manual previo sigue interfiriendo — vigilar el próximo deploy automático real.
- **Siguiente push (quitar marcador) no disparó ningún build**, ni exitoso ni fallido — a diferencia de los intentos anteriores, que siempre generaban una entrada (aunque fuese fallida). Se comprobó: el commit está en GitHub, toca `apps/web`, "Build watch paths → Include paths" tenía `*` (todo incluido), por lo que no era un problema de paths. Se investigó si el GitHub App de Cloudflare estaba realmente instalado en el repo (GitHub → Settings → GitHub Apps) y **no aparecía ninguno** (solo Vercel, de otro proyecto) — indicio de que la integración Git de Cloudflare no usa el modelo estándar de GitHub Apps visible ahí, o de un fallo de entrega del webhook no diagnosticable sin acceso a Cloudflare.
- **Decisión (propietario):** abandonar Cloudflare Workers Builds (Git integration) como método de despliegue — ha sido inconsistente/opaco durante toda esta sesión (builds no disparados, versiones en 0% de tráfico con causa poco clara, nombre de Worker mal emparejado). Se adoptó en su lugar el mismo patrón ya usado con éxito en otro proyecto del propietario (`baraut-cat`, mismo repositorio de GitHub pero sin conexión Git en Cloudflare): **GitHub Actions ejecutando `wrangler deploy` directamente**, autenticado con un token de API de Cloudflare acotado a un único Worker (botón "Create token" bajo "API token for external CI/CD" en Settings del Worker, no un token de cuenta completo).
  - El propietario creó el token y lo añadió como secret de GitHub Actions `CLOUDFLARE_API_TOKEN`, y desconectó la integración Git de Cloudflare para `inverdocs` (evita que dos sistemas compitan por desplegar el mismo Worker).
  - Se añadió un job `deploy` a `.github/workflows/ci.yml`, dependiente de que `build` pase, solo en push a `main` (no en PRs), que hace `pnpm run build` y luego `npx wrangler deploy` con cwd `apps/web`, usando `secrets.CLOUDFLARE_API_TOKEN` (y `secrets.CLOUDFLARE_ACCOUNT_ID` si hiciera falta — no añadido todavía porque el token está acotado a un Worker específico y podría no necesitarlo; revisar si `wrangler deploy` lo reclama).
  - **Pendiente de verificar:** ejecución real de este workflow en GitHub Actions tras el próximo push (no comprobado todavía en el momento de escribir esto).

### Próxima tarea

Fase 2: propuesta de marca (paleta ya definida en `DESIGN_SYSTEM.md`, falta wordmark/monograma SVG) + instalación de Tailwind 4 + primeros componentes base, con checkpoint visual antes de extender a todas las páginas.
