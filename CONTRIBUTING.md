# Contribuir

Este repositorio sigue trunk-based development con ramas cortas y PR hacia `main`.

## Flujo

1. Rama corta desde `main` (`feat/...`, `fix/...`, `docs/...`, `chore/...`).
2. Commits en formato [Conventional Commits](https://www.conventionalcommits.org/).
3. Abrir PR; CI (`ci.yml`) debe pasar (typecheck, lint, build) antes de mergear.
4. Squash merge a `main`.
5. `main` protegida: ver configuración del repositorio en GitHub (pendiente de activar por el propietario).

## Antes de abrir un PR

- `pnpm check` (typecheck + lint + test) sin errores.
- `pnpm build` (o `pnpm build:docker` si el build nativo falla por limitaciones de plataforma — ver `docs/known-issues.md`) completa sin errores.
- Sin secretos ni PII en el diff.
- Documentación relevante actualizada (`docs/progress.md`, `docs/known-issues.md`, ADR si aplica).
- No declarar comprobado lo que no se ha ejecutado realmente.

## Decisiones de arquitectura

Cambios de stack, arquitectura relevante, precios, proveedores de pago, nuevos datos personales, o cualquier decisión con impacto legal/negocio requieren checkpoint explícito del propietario antes de implementarse. Registrar en `docs/adr/`.

## Qué no hacer sin autorización explícita

Push a remoto, merge, despliegue (staging o producción), compra, alta de cuentas, activación de campañas, migraciones destructivas, o tratamiento de documentos reales.
