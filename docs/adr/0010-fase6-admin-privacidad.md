# ADR 0010 — Fase 6: panel de administración básico y privacidad

Fecha: 2026-12-04
Estado: Aceptado (implementación base; despliegue y Access pendientes de acciones de cuenta del propietario)

## Contexto

`IMPLEMENTATION_PLAN.md` fase 6 pide un panel de administración separado, protegido con Cloudflare Access + MFA, con CRUD de leads, exportación CSV segura, estadísticas básicas y un centro de privacidad mínimo (localizar, exportar, rectificar, eliminar), más auditoría sin copias de PII.

## Decisiones

1. **Worker propio** (`@inverdocs/admin`, `apps/admin`), Astro 7 en modo `server`, igual que `apps/web` pero sin ninguna página prerenderizada (todo el contenido es privado y por petición). Nombre del Worker: `inverdocs-admin`.
2. **Sin sesiones de Astro ni Cloudflare Images**: `session: false` e `imageService: 'compile'` en `astro.config.mjs`. En Fase 5 el binding KV `SESSION` se auto-inyectó sin pedirlo y rompió el primer deploy en CI (ver ADR 0009); aquí se desactiva desde el principio para no repetir el problema, en lugar de aprovisionar un recurso que el panel no usa.
3. **Autenticación: Cloudflare Access con One-time PIN por email**, decisión explícita del propietario (sin IdP externo que configurar). La validación del JWT (`Cf-Access-Jwt-Assertion`) se hace en un middleware de Astro (`src/middleware.ts`) usando `jose` contra el JWKS del team domain (`https://<team-domain>/cdn-cgi/access/certs`), comprobando firma, `issuer`, `audience` y `exp`. **Fail closed**: sin `ACCESS_TEAM_DOMAIN`/`ACCESS_AUDIENCE` configurados, o sin JWT válido, toda petición se rechaza (503 o 403) antes de tocar la base de datos. Ninguna respuesta se cachea (`Cache-Control: no-store` en cada petición).
4. **Creación de la aplicación Access en Zero Trust, DNS de `admin.inverdocs.com` y desactivación de la URL `*.workers.dev`**: pendientes, porque requieren acciones en el dashboard/cuenta de Cloudflare (el token local no tiene alcance para gestionar Access) — el propietario debe crearla y pasar el team domain + AUD tag.
5. **Esquema**: se añaden `leads.notes` (notas internas) y la tabla `admin_audit` (acción, lead_id, actor, detalle breve no-PII, timestamp) vía migración `0001_young_nightmare.sql`, aplicada en local (web y admin) y pendiente en remoto hasta la autorización explícita de turno.
6. **CRUD de leads**: listado con búsqueda (email/nombre/empresa), filtros (sector/estado/idioma), paginación (25/página), estadísticas por estado/sector/idioma/plan. Edición de estado y notas vía `PATCH /api/leads/[id]`. Eliminación vía `DELETE /api/leads/[id]` (cascada por FK existente a `lead_attributions`, `verification_tokens`, `email_deliveries`).
7. **Exportación**: CSV completo del listado filtrado (`GET /api/leads/export.csv`) y JSON de un lead individual (`GET /api/leads/[id]/export`, centro de privacidad). El CSV neutraliza inyección de fórmulas (`apps/admin/src/lib/csv.ts`: antepone `'` a celdas que empiezan por `= + - @` o tab/CR) — requisito explícito de `TECHNICAL_SPEC.md`.
8. **Auditoría mínima**: cada cambio de estado, edición de notas, exportación (CSV o individual) y borrado se registra en `admin_audit` con el email del actor (de la identidad Access) y un detalle corto no-PII (p. ej. `"new -> qualified"`, nunca el contenido real de las notas ni el email del lead).
9. **Estadísticas de campaña** (coste manual/CSV) y **retirada de consentimiento** del centro de privacidad quedan fuera de este alcance: no existe aún un sistema de consentimiento granular (eso es Fase 7, gestión legal/consentimiento), así que "retirar consentimiento" no tiene aún un dato sobre el que actuar. Documentado como pendiente, no como omisión silenciosa.
10. **Docker**: nuevo servicio `admin` en `docker/docker-compose.dev.yml` (puerto 4322), mismo patrón que `web`.
11. **CSRF**: el propio criterio de aceptación de esta fase en `IMPLEMENTATION_PLAN.md` lo exige explícitamente ("Admin no accesible sin JWT válido... CSRF, rutas alternativas..."). La sesión de Cloudflare Access vive en una cookie (`CF_Authorization`), que el navegador adjunta igual en una petición cross-site maliciosa. Se añadió `apps/admin/src/lib/csrf.ts` (`isSameOrigin`) y el middleware exige, para cualquier método no `GET`/`HEAD`, que la cabecera `Origin` coincida con el host de la petición — fail closed si falta o no coincide.

## Verificación realizada

- `pnpm --filter @inverdocs/admin typecheck` y `build`: sin errores.
- `wrangler deploy --dry-run` en `apps/admin`: únicamente bindings `DB` y `ASSETS` (sin KV/Images sin aprovisionar).
- Prueba funcional real con bypass temporal del middleware (revertido antes de cualquier commit) contra D1 local de `apps/admin`: listado, filtro, CSV (fila real con cabeceras correctas), página de detalle, `PATCH` (cambio de estado + notas), `DELETE` (cascada, 404 posterior confirmado), exportación JSON individual, y verificación de que las 4 acciones quedaron en `admin_audit` con el detalle esperado y sin PII.
- Confirmado fail-closed: con el middleware real repuesto y sin `ACCESS_TEAM_DOMAIN`/`ACCESS_AUDIENCE`, toda petición devuelve 503.
- **CSRF probado funcionalmente** (mismo patrón de bypass temporal solo del guard de identidad, revertido antes de commitear): `PATCH` sin cabecera `Origin` → 403; con `Origin` de otro dominio → 403; con `Origin` del propio host → 200 (`{"ok":true}`).
- **En producción real**: aplicación Access creada (One-time PIN por email), D1 remoto migrado, Worker `inverdocs-admin` desplegado y enrutado a `admin.inverdocs.com` (custom domain), login con Access confirmado por el propietario desde su móvil. Deploy posterior con el fix CSRF también confirmado en producción.

## Pendiente

- Desactivación de la URL pública `*.workers.dev` del Worker `inverdocs-admin` (acción de cuenta): sigue respondiendo (aunque bloqueada por el mismo guard JWT, ya que Access no protege esa URL, solo `admin.inverdocs.com`).
- Añadir `apps/admin` al pipeline de CI (`.github/workflows/ci.yml`) una vez que el flujo manual lleve un tiempo estable.
- Centro de privacidad: "retirar consentimiento" y su historial, dependientes del sistema de consentimiento de Fase 7.
- Estadísticas de campaña con coste manual/CSV (no implementadas; solo estadísticas por sector/idioma/plan/estado).
- Sin tests automatizados para el panel (mismo pendiente que Fase 5).
