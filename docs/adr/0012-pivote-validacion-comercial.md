# ADR 0012 — Pivote: alcance reducido para validación comercial

Fecha: 2026-12-04
Estado: Aceptado (decisión explícita del propietario)

## Contexto

El propietario indicó un cambio de prioridades: el objetivo inmediato es validar comercialmente InverDocs, no completar toda la arquitectura/funcionalidad de `IMPLEMENTATION_PLAN.md`. Pide reducir el alcance del primer lanzamiento a lo estrictamente imprescindible y posponer todo lo demás, priorizando simplicidad y velocidad de lanzamiento sobre "perfección técnica". Pide explícitamente no añadir dependencias/paquetes/infraestructura salvo que sean imprescindibles, y conservar todo el trabajo ya hecho (no refactorizar sin necesidad).

## Alcance mínimo de lanzamiento (dado literalmente por el propietario)

Landing principal; landings de inmobiliarias y brokers hipotecarios; i18n; precios; demo interactiva; formulario de acceso anticipado funcional; persistencia segura de leads; notificaciones de nuevos leads; requisitos legales/privacidad/seguridad imprescindibles; medición de conversiones.

## Decisión

Se revisó el repositorio real contra esta lista. Ya estaba cubierto (se conserva sin tocar): landing, los 5 sectores (incluye los 2 pedidos), 7 idiomas, precios, demo, formulario + backend real de Fase 5, panel de administración de Fase 6, SEO técnico de Fase 7 parte 1.

Huecos reales identificados y resueltos en esta misma sesión:
1. **Notificación de nuevo lead al propietario** — no existía. Añadido `ADMIN_NOTIFY_EMAIL` (opcional) + plantilla interna (`packages/email/src/templates/admin-notification.ts`), disparada tras cada alta real de lead en `apps/web/src/pages/api/v1/leads.ts`, reutilizando el `EmailProvider` ya existente (ningún paquete nuevo).
2. **Cabeceras de seguridad básicas** — no existían. Añadidas vía `apps/web/public/_headers` (páginas estáticas, sin invocar el Worker) + `apps/web/src/middleware.ts` (rutas dinámicas), sin nueva dependencia.

Huecos que siguen bloqueando el lanzamiento real, fuera del control de quien escribe (dependen de decisiones/acciones del propietario, documentados en `docs/known-issues.md`):
- **Identidad legal**: el propietario confirmó que la forma jurídica de InverDocs todavía no está decidida. Sin esto no se pueden redactar el aviso legal ni la política de privacidad reales (`CLAUDE.md`: no inventar datos legales). Bloquea poder recoger datos de formulario de forma legal en producción real; no bloquea seguir desarrollando/probando.
- **Turnstile de producción**: sigue con la clave de pruebas oficial de Cloudflare. Pendiente de que el propietario cree un sitio real (acción de su cuenta) y me pase las claves.
- **Dominio de Resend sin verificar**: ya conocido desde Fase 5; ahora bloquea también que lleguen de verdad tanto el correo de verificación del lead como el aviso al propietario.

## Explícitamente pospuesto (no se construye en esta sesión salvo petición en contra)

CMP de consentimiento + paquete de analítica (GTM/GA4): no se considera imprescindible para esta validación porque D1 ya registra cada lead con su atribución UTM/gclid real (fuente de verdad suficiente para medir conversiones sin campañas de pago activas, que de todos modos siguen prohibidas por `IMPLEMENTATION_PLAN.md` sin autorización explícita). Resto de páginas legales más allá de aviso legal/privacidad (cookies, condiciones de acceso anticipado), SEO más allá de lo ya construido, recursos P1 (artículos/plantillas/herramientas), dashboard de marketing avanzado, estadísticas de campaña, suite de tests automatizados completa.

## Verificación realizada

Build/typecheck reales (0 errores). Verificación funcional real con `curl` contra el dev server: alta de lead dispara el envío (simulado, logueado sin PII) del aviso al propietario. Verificación real con `wrangler dev` en Docker (Linux, ya que `wrangler dev` no funciona en macOS 12.6 de esta máquina): cabeceras de seguridad presentes tanto en una página estática prerenderizada como en una respuesta dinámica de API.
