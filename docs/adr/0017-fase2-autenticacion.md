# ADR 0017 — Fase 2: autenticación (email/contraseña, Google OAuth, MFA, allowlist)

Fecha: 2026-12-11
Estado: Aceptado (continuación autorizada del plan maestro de pivote, "Continua")

## Contexto

Con la landing del pivote a patrimonio/calendario ya hecha (fase 1, ADR implícito en `docs/plan-inverdocs/PROGRESO.md`), tocaba la fase 2 según `docs/plan-inverdocs/fases/02-auth.md`: "Evalúa auth existente y Better Auth con D1. Implementa email/password, Google, verificación, recuperación, sesiones, MFA opcional y obligatorio admin. Allowlist privada y flag de registro público cerrado." No existía ninguna auth previa en el repo (confirmado en la auditoría de fase 0): terreno limpio.

## Decisión: auth propia sobre D1 + KV, no Better Auth

Se evaluó Better Auth (como pedía la fase) y se descartó para esta primera versión: añadir una librería de ese tamaño con su propio modelo de adaptadores habría significado más superficie que verificar en el runtime de Workers que construir la pieza concreta necesaria. El repo ya tenía, desde la fase 5, el patrón exacto que hace falta — tokens opacos de 256 bits hasheados en D1 (`packages/security/src/tokens.ts`), verificación de JWT con `jose` (`packages/security/src/access.ts` para Cloudflare Access) — así que se extendió ese mismo patrón en un paquete nuevo, `packages/auth`, en vez de sustituirlo por una dependencia externa. Si en una fase posterior aparece una necesidad real que esta base no cubre (SSO empresarial, WebAuthn, etc.), se puede reconsiderar.

## Qué se ha construido

- **`packages/auth`** (nuevo paquete): `password.ts` (PBKDF2-SHA256, 210.000 iteraciones, Web Crypto — ni bcrypt ni argon2 tienen binding nativo en Workers), `totp.ts` (RFC 6238 completo: HMAC-SHA1, base32, tolerancia de ±30s), `field-crypto.ts` (AES-256-GCM para cifrar el secreto TOTP en reposo con una clave de Worker separada, `MFA_ENCRYPTION_KEY`), `session.ts` (sesiones en el binding KV `SESSION` ya aprovisionado, con índice por usuario para poder revocarlas todas), `allowlist.ts`, `google-oauth.ts` (Authorization Code + PKCE, verificación del `id_token` OIDC con el JWKS de Google vía `jose`, sin llamada aparte a userinfo).
- **Esquema D1** (migración `0003_needy_jamie_braddock.sql`, aplicada en local): `users`, `oauth_accounts`, `user_tokens` (mismo patrón que `verification_tokens` de leads, pero para cuentas), `allowlist`, `auth_events` (auditoría mínima de accesos, sin copiar contraseñas ni tokens).
- **Registro cerrado con allowlist** (DECISIONES.md bloque 1): `POST /api/v1/auth/register` rechaza cualquier email que no esté en `allowlist`, salvo que `REGISTRATION_OPEN=true` (flag de entorno temporal — no existe aún el sistema genérico de feature flags de la Fase 6 admin, y crearlo ahora sería anticipar esa fase). El primer usuario que se registra en todo el sistema se convierte automáticamente en `owner` (app personal de un único propietario en esta versión).
- **Verificación de email y recuperación de contraseña**: mismo patrón de token opaco + hash que ya existía para leads, con sus propias plantillas de correo (`packages/email/src/templates/user-auth.ts`, 7 idiomas).
- **MFA (TOTP)**: opcional para usuarios normales, **obligatorio para el propietario** — se aplica no bloqueando el login (el propietario necesita poder entrar la primera vez para activarlo) sino redirigiendo cualquier página de `/app` a `/app/security?required=1` hasta que lo active. `POST /api/v1/auth/mfa/disable` rechaza explícitamente la petición si `session.role === 'owner'`.
- **Google OAuth**: implementado por completo (`/api/v1/auth/google/start` y `/callback`), pero **inactivo mientras no haya credenciales reales** (`GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET` sin configurar en `.dev.vars`/secretos de Worker) — las páginas ocultan el botón y los endpoints devuelven 503. No se han inventado credenciales (CLAUDE.md: "si falta credencial, usa mock y documenta configuración; no inventes valores").
- **Páginas nuevas** (7 idiomas, nuevas claves en `packages/i18n` bajo `dict.auth`): `/login`, `/register`, `/forgot-password` (con Header/Footer de la web, como cualquier página de marketing), `/verify-account/[token]` y `/reset-password/[token]` (chrome mínimo, igual que `/verify/[token]` de leads), y el área privada `/app` + `/app/security` (sin Header/Footer de marketing — es la app, no la landing; de momento solo sirve de placeholder con el patrimonio/calendario reales llegando en fases 3–4).
- **Rutas nuevas** (`packages/i18n/src/routes.ts`): `login`/`register`/`forgot-password` con slug localizado por idioma, igual que el resto del sitio. `/app` y las rutas con token (`verify-account`, `reset-password`) no se registran como `RouteId` — mismo criterio que `/playground/[token]`, que ya quedaba fuera de ese sistema.
- **Middleware**: `/app/*`, `/verify-account/*` y `/reset-password/*` reciben `Cache-Control: no-store` y `X-Robots-Tag: noindex, nofollow`, igual que el resto de rutas sensibles del sitio.
- **Fuerza bruta y abuso**: límite de tasa por IP y por email en login (10/min cada uno) y registro (5/min/IP), reutilizando `checkRateLimit` ya existente.

## Simplificaciones conscientes (qué falta y por qué)

- **Sin panel de administración para la allowlist**: se gestiona con un `INSERT` directo en D1 (`wrangler d1 execute`) hasta que la Fase 6 adapte el panel admin existente. Construir una UI para esto ahora sería anticipar esa fase.
- **Sin código QR para el secreto TOTP**: la pantalla de MFA muestra el secreto en texto para introducción manual en la app de autenticación, con el hint de que basta con pegarlo. Generar un QR real (SVG) es una mejora cosmética aplazable.
- **`/app` es un placeholder**: solo demuestra el ciclo completo de sesión (login, guardia de ruta, MFA obligatorio, logout). El patrimonio, el calendario y los documentos reales llegan en las fases 3–6.
- **Revocación de sesiones sin bloqueo optimista**: el índice de sesiones por usuario en KV no usa escritura atómica — aceptable para el volumen de esta primera versión privada (un propietario, pocos invitados); documentado como límite, no como bug.
- **`/me` (endpoint de sesión actual para JS del cliente) no se ha construido**: no hacía falta para los flujos probados; se añadirá si una página futura lo necesita.

## Verificado

- `pnpm run typecheck` (0 errores en `apps/web` y `apps/admin`), `pnpm run lint` (sin incidencias), `pnpm run test` (11 tests nuevos en `packages/auth` — hash de contraseña con contraseña correcta/incorrecta/sal aleatoria/hash corrupto, TOTP generar/verificar/rechazar secreto distinto/tolerancia de ventana/URL `otpauth://` — más los 19 ya existentes, todos en verde).
- `pnpm run build:docker` end-to-end: build completo del Worker sin errores, 112 páginas estáticas (igual que en fase 1; `login`/`register`/`forgot-password` quedan fuera del prerenderizado genérico a propósito, tienen página propia con `prerender = false`).
- **E2E real contra `astro dev` en Docker con D1 y KV locales** (criterio de salida de la fase, "E2E de acceso, recuperación, MFA... pruebas negativas de acceso cruzado"), vía `curl`:
  - Registro rechazado para email fuera de la allowlist (`not_allowlisted`) y aceptado para uno en la allowlist, con el primer usuario promovido automáticamente a `owner`.
  - Verificación de email: token inválido rechazado, token válido aceptado, reintento del mismo token idempotente (igual que el flujo de leads).
  - Login: contraseña incorrecta rechazada con el mismo error genérico que "usuario no existe" (no se revela cuál); con MFA activo, login sin código devuelve `mfa_required`, con código TOTP correcto (calculado de forma independiente en Python a partir del secreto) entra correctamente.
  - **Acceso cruzado negativo**: `/app` sin cookie de sesión redirige a `/login`; con sesión pero sin MFA activo (siendo `owner`), redirige a `/app/security?required=1` en vez de mostrar el contenido.
  - MFA: activación con código incorrecto rechazada, con código correcto aceptada y persistida (cifrada); intento de desactivarla como `owner` rechazado (`mfa_required_for_role`).
  - `forgot-password`: misma respuesta genérica exista o no la cuenta.
  - Límite de tasa de login: bloquea en el décimo intento dentro de la ventana de 1 minuto, tal como está configurado.
  - OAuth de Google no se ha podido probar end-to-end por no haber credenciales reales (ver más arriba); el código se revisó manualmente y pasa el `typecheck`, pero queda pendiente de prueba real cuando el propietario cree las credenciales en Google Cloud Console.
- **No se ha podido verificar visualmente en navegador** (Chrome no disponible en esta sesión, mismo límite ya documentado en tareas anteriores) — las páginas (`/login`, `/register`, `/app/security`, etc.) se han verificado solo por su HTML/comportamiento de red vía `curl`, no por su aspecto visual.

## Pendiente antes de dar por cerrada la fase

Ver "Fase 2 (auth)" en `docs/known-issues.md` para el detalle completo. Resumen: credenciales de Google OAuth, panel de allowlist, QR de MFA, verificación visual en navegador, y evaluar si el volumen de usuarios de esta primera versión privada hace necesario un bloqueo optimista en el índice de sesiones de KV.
