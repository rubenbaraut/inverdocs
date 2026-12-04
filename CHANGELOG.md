# Changelog

Formato basado en [Keep a Changelog](https://keepachangelog.com/) y [Conventional Commits](https://www.conventionalcommits.org/). Este proyecto no ha tenido ningún release todavía (prelanzamiento).

## [Unreleased]

### Added

- Andamiaje inicial del monorepo (pnpm workspaces, Node 22, TypeScript strict).
- `apps/web`: proyecto Astro con adaptador `@astrojs/cloudflare`, salida estática.
- Flujo de desarrollo local containerizado (`pnpm dev:docker`, `pnpm build:docker`) para hosts donde el runtime `workerd` no puede ejecutarse nativamente.
- CI inicial en GitHub Actions (typecheck, lint, build) en runner Linux.
- Documentación de gobierno: README, CONTRIBUTING, SECURITY, CHANGELOG, AGENTS.md, ADR, progreso y known issues.
