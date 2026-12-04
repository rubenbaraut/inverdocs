# InverDocs

Web comercial de validación de demanda para InverDocs, una plataforma de recopilación documental B2B pensada para profesionales en Catalunya/Europa.

**Este repositorio NO construye el SaaS documental.** Es una web de prelanzamiento (landing multilingüe, captación de leads, demo ficticia, admin básico) para validar demanda y disposición a pagar. Ver `PRODUCT_SPEC.md`, `TECHNICAL_SPEC.md`, `DESIGN_SYSTEM.md`, `IMPLEMENTATION_PLAN.md` y `MASTER_PROMPT.md` para la especificación completa, y `CLAUDE.md` / `AGENTS.md` para las reglas de trabajo persistentes.

## Estado

Fase 0/1 (andamiaje de infraestructura). Ver `docs/progress.md` para el estado comprobado y `docs/known-issues.md` para limitaciones conocidas del entorno.

## Estructura

```
apps/web/        Sitio Astro + adaptador Cloudflare Workers (público)
packages/        Paquetes compartidos (se crean según necesidad real, no de antemano)
docs/            Progreso, issues conocidos, ADR
docker/          Entorno de desarrollo containerizado (ver "Desarrollo local" abajo)
```

## Requisitos

- Node.js (ver `.nvmrc`) — `nvm use`
- pnpm, gestionado vía Corepack (`corepack enable pnpm`)
- Docker (opcional pero recomendado — ver más abajo)

## Desarrollo local

```bash
pnpm install
pnpm dev        # servidor de desarrollo Astro
pnpm build      # build de producción
pnpm typecheck
pnpm check      # typecheck + lint + test
```

### Nota sobre macOS y el runtime de Cloudflare

El adaptador `@astrojs/cloudflare` necesita el runtime `workerd` tanto para `astro dev` como para `astro build` (prerender). `workerd` requiere **macOS 13.5+** o Linux con glibc 2.35+. En máquinas con macOS más antiguo (ej. Monterey 12.x), `pnpm dev` y `pnpm build` fallarán nativamente. Ver `docs/known-issues.md` para el detalle.

Alternativa reproducible vía Docker (Linux, funciona en cualquier host con Docker):

```bash
pnpm dev:docker     # equivalente a `pnpm dev`, dentro de un contenedor Linux
pnpm build:docker   # equivalente a `pnpm build`, dentro de un contenedor Linux
```

## Despliegue

`apps/web` se despliega a Cloudflare Workers mediante GitHub Actions (`.github/workflows/ci.yml`, job `deploy`): en cada push a `main` que pase typecheck/lint/build, se ejecuta `npx wrangler deploy` autenticado con el secret `CLOUDFLARE_API_TOKEN` (token acotado a este único Worker). Ver ADR 0003 para el porqué (se abandonó la integración Git nativa de Cloudflare Workers Builds por inconsistente).

Esto es un único entorno (sin split staging/producción todavía — ver ADR y `docs/progress.md`). No implica aprobación de lanzamiento comercial: ver el "Gate de producción" en `IMPLEMENTATION_PLAN.md` — requiere aprobación explícita del propietario y verificación legal/técnica antes de cualquier publicación real orientada a usuarios finales.

## Documentación

- `CONTRIBUTING.md` — flujo de trabajo, commits, PRs.
- `SECURITY.md` — reporte de vulnerabilidades y prácticas de seguridad.
- `CHANGELOG.md` — historial de cambios (Conventional Commits / Keep a Changelog).
- `docs/adr/` — decisiones de arquitectura registradas.
