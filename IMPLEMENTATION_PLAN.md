# InverDocs — Plan de implementación

P0 primero: web comercial completa esencial (home, cuatro sectores, features/how/integrations/security/pricing/about/contact, acceso anticipado, demo), siete idiomas, captación, administración básica segura y privacidad, consentimiento, SEO, legal, pruebas y staging. P1: dashboard avanzado y marketing, 10 artículos, 6 plantillas, 4 herramientas, infraestructura comparativas/A-B/offline conversions sin activar. P2 excluido: SaaS documental, OAuth, firma, pagos, IA. No retrasar validación por P1. No publicar páginas incompletas; ocultar enlaces a recursos aún no disponibles.

| Fase | Entregable | Aceptación |
|---|---|---|
| 0 | Inspección repo, documentación oficial, plan, riesgos, ADR | Identificar archivos existentes, compatibilidad, decisiones pendientes; checkpoint antes de cambios mayores |
| 1 | Monorepo, Astro, Workers, TS, pnpm, CI inicial | Build y dev local reproducibles, sin secretos |
| 2 | Marca y componentes | Propuesta visual y logo SVG, revisión responsive; checkpoint visual |
| 3 | i18n y registro rutas | 7 idiomas, equivalencias, sugerencia CA, paridad de claves |
| 4 | Web comercial y demo | Copy sectorial, precios provisionales, demo ficticia, CTA funcional |
| 5 | Backend | D1 local, migraciones, dos pasos, dedup, Turnstile, email mock/Resend configurable, verificación |
| 6 | Admin básico y privacidad | Access JWT, CRUD autorizado, export seguro, derechos, auditoría |
| 7 | SEO/GEO, analítica y legal | Sitemap/hreflang, llms, CMP bloquea etiquetas, borradores y gates |
| 8 | QA P0 y staging | Tests críticos, revisión visual, seguridad, recuperación, informe; checkpoint de lanzamiento |
| 9 | P1 recursos | 10 artículos, 6 plantillas, 4 herramientas localizadas y sin registro |
| 10 | P1 marketing | Dashboard completo, costes CSV, UTM, A/B y offline preparados, comparativas no publicadas |
| 11 | QA final | Repetir controles, documentación, pendientes y handoff |

Seguridad, SEO, accesibilidad y tests desde fase 1, no solo al final. Autonomía técnica reversible; consultar cambios de stack, arquitectura importante, precios, proveedores de pago, nuevos datos personales, legal, operaciones destructivas, publicación, push/merge y despliegues. No crear cuentas ni gastar dinero. Si no hay acceso a documentación externa, indicar qué no se verificó. No declarar tests ejecutados si no lo fueron. No detenerse por credenciales de producción: mocks locales y checklist, pero bloquear lanzamiento real.

## Pruebas de aceptación
- Rutas equivalentes y navegación en 7 idiomas, sin textos faltantes, canonicals y hreflang correctos, no enlaces rotos.
- Demo sin red ni documentos reales; precios no contratables; formulario primer paso persistido aun abandonando segundo; segundo paso autorizado; duplicados y concurrencia; errores de email no pierden lead; verificación GET no consume, POST idempotente, expiración/reenvío.
- Rechazo de cookies bloquea tags, formulario sigue funcionando; retirada efectiva; eventos sin PII, conversión solo éxito y no duplicada.
- Admin no accesible sin JWT válido, comprobar issuer/audience/exp/firma, CSRF, rutas alternativas, export CSV seguro, rectificación/borrado/auditoría, cron dry-run y retención.
- D1 migraciones local/staging y restauración probada sin datos reales; no secretos; tests seguridad y dependencias.
- Móvil/tablet/desktop, alemán largo, teclado, foco, contraste, reduced motion, axe y screenshots; Lighthouse objetivos documentados con resultados reales.
- Recursos P1 libres, cálculos correctos, no persistencia, contenido revisado; métricas dashboard coherentes, cero denominador N/A.

## Definition of Done
Funcional, TS/lint/formato/build correctos, tests relevantes ejecutados, 90% objetivo lógica crítica, traducciones completas, responsive/accesibilidad/SEO revisados, sin secretos ni PII logs, sin vulnerabilidades críticas explotables, docs actualizadas, limitaciones explícitas. Cada fase registra archivos, decisiones, comandos y resultados, riesgos, siguiente tarea. Si un control falla, no ocultarlo ni desactivarlo para pasar CI.

## Gate de producción
Identidad legal real y aprobación profesional de textos; DPA/transferencias/retención revisados; dominios y DNS, Access/MFA, D1 jurisdicción y bindings, secretos, Resend sender/DNS, Turnstile, observabilidad, backups, consentimiento y tags verificados; aprobación explícita del propietario. No exigir IDs Google si analítica desactivada. No desplegar ni activar campañas por iniciativa propia. Documentar configuración pendiente y costes no verificados.
