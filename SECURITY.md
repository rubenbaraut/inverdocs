# Seguridad

## Alcance actual

Este repositorio contiene la web comercial de validación de InverDocs (prelanzamiento). No procesa documentos reales de clientes, no tiene pagos activos y no implementa el futuro SaaS documental.

## Reportar una vulnerabilidad

Si encuentras una vulnerabilidad de seguridad, por favor contacta directamente al propietario del repositorio en lugar de abrir un issue público. (Canal de contacto pendiente de definir — ver `docs/known-issues.md`; no inventar un email de seguridad hasta que exista uno real configurado.)

## Prácticas vigentes

- Sin secretos en el repositorio; configuración sensible vía Wrangler/GitHub Secrets.
- `.env` y variantes están en `.gitignore`; usar `.env.example` sin valores reales.
- Dependencias instaladas con lockfile congelado en CI (`pnpm install --frozen-lockfile`).
- Mínimos privilegios en GitHub Actions (`permissions: contents: read` por defecto).
- Acciones de terceros fijadas por SHA de commit, no por tag mutable.

## Pendiente (ver IMPLEMENTATION_PLAN.md, fase 7-8)

CSP, cabeceras de seguridad, rate limiting, Turnstile, autenticación de admin (Cloudflare Access + JWT), retención de datos, Gitleaks/CodeQL/pnpm audit en CI, y gate de producción con revisión legal.
