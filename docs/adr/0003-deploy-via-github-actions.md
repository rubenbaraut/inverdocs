# ADR 0003 — Despliegue vía GitHub Actions en lugar de Cloudflare Workers Builds

- Estado: aceptado
- Fecha: 2026-12-04

## Contexto

Se conectó inicialmente Cloudflare Workers Builds (la integración Git nativa de Cloudflare) para desplegar `apps/web` en cada push a `main`. Durante la sesión se encontraron varios problemas, diagnosticados a través de logs pegados manualmente por el propietario (el agente no tiene acceso al dashboard de Cloudflare ni a la cuenta de GitHub):

1. Deploy inicial falló por `Root directory` sin configurar (Wrangler se ejecutó en la raíz del monorepo).
2. Tras corregirlo, un build automático quedó con la versión en 0% de tráfico sin causa clara.
3. Un push posterior (dentro de `apps/web`, debería haber disparado build según "Build watch paths") **no generó ninguna entrada de build**, ni exitosa ni fallida.
4. El GitHub App de Cloudflare no aparece en GitHub → Settings → GitHub Apps del repositorio, lo que impide diagnosticar entregas de webhook desde ese lado.
5. Hubo un aviso de Wrangler sobre un posible desajuste de nombre de Worker ("inverdocs-web" en `wrangler.jsonc` vs "inverdocs", el Worker realmente existente en el dashboard). En su momento no se le dio importancia porque Workers Builds lo resolvía solo sobreescribiendo el nombre; al pasar a GitHub Actions con un token acotado a un único Worker, el mismo desajuste causó un fallo explícito (`No access to the specified resource` al intentar actuar sobre el script `inverdocs-web`, que no existe / el token no tiene acceso a él). **Sí era la causa raíz** — se corrigió cambiando `"name"` en `wrangler.jsonc` de `inverdocs-web` a `inverdocs`.

En paralelo, el propietario confirmó que otro proyecto suyo (`baraut-cat`, mismo repositorio de GitHub, misma cuenta) despliega de forma fiable sin usar la integración Git de Cloudflare en absoluto — usando en su lugar un token de API de Cloudflare acotado a un único Worker, consumido desde un pipeline de CI externo (GitHub Actions).

## Decisión

Se abandona Cloudflare Workers Builds como mecanismo de despliegue para `inverdocs`. Se adopta el mismo patrón que ya funciona en `baraut-cat`:

- Job `deploy` en `.github/workflows/ci.yml`, dependiente de `build`, que corre solo en push a `main` (no en pull requests).
- Ejecuta `pnpm run build` y después `npx wrangler deploy` con working directory `apps/web` (donde vive `wrangler.jsonc`).
- Autenticación vía `CLOUDFLARE_API_TOKEN` (GitHub Actions secret), un token creado desde el botón "Create token" bajo "API token for external CI/CD" en la configuración del Worker — acotado a desplegar únicamente ese Worker, no un token de cuenta completo.
- La integración Git de Cloudflare para `inverdocs` se desconectó explícitamente (Settings → Builds → Git repository → Disconnect) para que no compitan dos sistemas de despliegue sobre el mismo Worker.

Esto también alinea mejor con `TECHNICAL_SPEC.md`, que especifica GitHub Actions (`ci`, `deploy-staging`, `deploy-production`, etc.) como el mecanismo de CI/CD, no una integración nativa de Cloudflare.

## Consecuencias

- Los despliegues son ahora visibles y depurables en los logs de GitHub Actions, en lugar de depender de un sistema de Cloudflare al que el agente no tiene acceso ni visibilidad.
- Si en el futuro se necesita un split staging/producción (`TECHNICAL_SPEC.md`), se puede extender el mismo job con una condición de rama o un segundo job, en vez de depender de la configuración de entornos de Cloudflare Workers Builds.
- Pendiente de verificar en una próxima iteración: ejecución real de este workflow tras el siguiente push; si `wrangler deploy` reclama `CLOUDFLARE_ACCOUNT_ID` a pesar del token acotado a un Worker, añadirlo como secret adicional.
- No se investigó la causa raíz exacta del build "perdido" (punto 3 del contexto) — queda sin explicar, pero ya no es relevante al abandonar este mecanismo.
