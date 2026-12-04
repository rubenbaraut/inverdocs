# ADR 0013 — Aviso legal y Política de privacidad, identidad del responsable pendiente

Fecha: 2026-12-04
Estado: Aceptado (decisión explícita del propietario)

## Contexto

`ADR 0012` identificó "requisitos legales/privacidad imprescindibles" como parte de la lista mínima de lanzamiento, y dejó pendiente la identidad legal del responsable del tratamiento (el propietario aún no ha decidido la forma jurídica de InverDocs).

El propietario dio una instrucción explícita para desbloquear el resto: *"por ahora deja el espacio del nombre y nif ni direccion sin rellenar, pero haz todo lo otro"*. `CLAUDE.md` prohíbe inventar datos legales y exige bloquear la publicación si falta aprobación/datos legales explícitos.

## Decisión

- Se creó `packages/i18n/src/legal.ts` con `LEGAL_CONFIG` (identidad en `null` a propósito) y `LEGAL_IDENTITY_COMPLETE` (se calcula, no se fija a mano).
- Se escribió el resto del contenido legal completo y real (no relleno) en los 7 idiomas: naturaleza del sitio (prellanzamiento), condiciones de uso, propiedad intelectual, responsabilidad sobre la demo ficticia y los precios no contratables, ley aplicable; y en privacidad: qué datos se recogen realmente en el formulario de acceso anticipado, finalidad y base jurídica (consentimiento explícito), conservación (hoy manual vía panel admin — no se promete una purga automática que no existe), destinatarios reales (Cloudflare, Resend, nombrados porque son los que de verdad se usan), transferencias internacionales, derechos + AEPD, seguridad, menores, cambios.
- Email de contacto para ambas páginas: se reutilizó `hola@inverdocs.com`, ya público y en uso en `ContactSection.astro` — no se inventó una dirección nueva.
- **Gate de indexación independiente**: mientras `LEGAL_IDENTITY_COMPLETE` sea `false`, `/legal-notice` y `/privacy` fuerzan `noindex,nofollow` (vía `forceNoindex` en `SeoHead`) con independencia de `SITE_INDEXABLE`. Así, aunque el resto del sitio se apruebe para indexar antes de que el propietario decida su forma jurídica, estas dos páginas no se consideran "publicadas" de verdad.
- Se excluyeron a propósito de `llms.txt`/`llms-full.txt`: no son contenido de producto y hoy son borrador.
- Rutas planas (`legal-notice`, `privacy`) en vez de anidarlas bajo `/legal/`, para no introducir una ruta `[...slug]` solo para dos páginas — consistente con la instrucción del pivote de no añadir abstracciones nuevas.
- No se construyeron páginas de cookies ni de condiciones de acceso anticipado: quedan fuera de la lista mínima de lanzamiento (ver ADR 0012); se añadirán si el propietario las pide.

## Pendiente

Cuando el propietario decida la forma jurídica: rellenar `controllerName`/`taxId`/`registeredAddress` en `packages/i18n/src/legal.ts`. Ese único cambio activa `LEGAL_IDENTITY_COMPLETE` y, junto con la aprobación explícita de `SITE_INDEXABLE` en el gate de producción, permite indexar estas páginas.
