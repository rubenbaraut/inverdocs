# ADR 0001 — Stack y entorno inicial

- Estado: aceptado
- Fecha: 2026-12-04

## Contexto

`TECHNICAL_SPEC.md` especifica Astro + adaptador oficial Cloudflare Workers, TypeScript strict, pnpm workspaces, Tailwind 4, Vitest, Playwright, GitHub Actions, sin fijar versiones exactas (pide verificar documentación oficial y versiones estables reales en el momento de implementar).

## Decisión

Versiones verificadas contra el registro npm el 2026-12-04:

| Paquete | Versión |
|---|---|
| Node.js | 22.23.5 (LTS más reciente disponible vía nvm en esta máquina) |
| pnpm | 12.26.0 (vía Corepack) |
| astro | ^7.4.14 |
| @astrojs/cloudflare | ^14.4.10 |
| typescript | ^6.0.3 (no ^7.x — ver `docs/known-issues.md`) |
| wrangler | ^4.171.0 |

Monorepo con `pnpm-workspace.yaml` (`apps/*`, `packages/*`), sin Turborepo inicial (según spec). Rama por defecto `main` (no `master`).

Astro configurado con `output: 'static'` + adaptador Cloudflare; las rutas dinámicas futuras (fase 5, backend) se marcarán con `export const prerender = false` por página, siguiendo el modelo de renderizado actual de Astro (hybrid se fusionó en `static` desde Astro 5).

`wrangler.jsonc` solo con `assets` (sitio estático) por ahora; sin `main` (Worker con rutas dinámicas) hasta que exista al menos un endpoint real — añadirlo antes causaba un error de resolución en el plugin de Vite de Cloudflare al no existir todavía `dist/_worker.js/index.js`.

No se crean paquetes `packages/*` vacíos todavía (ui, brand, i18n, config, database, email, analytics, validation, security, seo) — se crearán cuando haya contenido real que justifique cada uno, según la propia regla del spec de evitar paquetes vacíos.

## Consecuencias

- El runtime `workerd` que usa el adaptador de Cloudflare no funciona en macOS < 13.5 (esta máquina de desarrollo está en 12.7.6). Se añadió un flujo Docker (`pnpm dev:docker`, `pnpm build:docker`) como mitigación reversible y documentada — ver `docs/known-issues.md`.
- `astro check` no soporta TypeScript 7 todavía; se fijó TypeScript 6.x explícitamente en `apps/web`, no en la raíz, para no bloquear una futura actualización selectiva.
- CI (`ci.yml`) corre en `ubuntu-latest`, donde se espera que `workerd` funcione nativamente sin el workaround de Docker (no verificado todavía porque no se ha ejecutado en GitHub real en esta sesión).
