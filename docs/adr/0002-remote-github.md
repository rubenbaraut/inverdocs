# ADR 0002 — Remoto GitHub

- Estado: aceptado
- Fecha: 2026-12-04

## Contexto

El propietario indicó durante la sesión: "lo metere todo en este github https://github.com/rubenbaraut/inverdocs.git que es el que sincronizara con cloudflare".

## Decisión

Se configuró `origin` apuntando a `https://github.com/rubenbaraut/inverdocs.git`. **No se ha hecho push.** Según `CLAUDE.md`/`MASTER_PROMPT.md`, push, merge y despliegue remoto requieren autorización explícita separada; añadir el remoto es una operación local reversible (`git remote add`), distinta de publicar contenido en él.

## Pendiente de confirmar con el propietario antes de cualquier push

- Si el repositorio remoto ya existe, está vacío, y en qué estado (rama por defecto, protecciones ya configuradas).
- Si Cloudflare Pages/Workers ya tiene una integración de Git configurada apuntando a ese repositorio (lo que podría disparar un deploy automático en el primer push a `main`).
- Confirmación explícita de "adelante, haz push" antes de ejecutarlo.
