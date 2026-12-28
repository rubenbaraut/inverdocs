# Known issues

## Fase 5 (backend de leads): pendientes antes de producción real

Además del dominio de Resend (sección propia más abajo), quedan estos pendientes, ninguno bloquea seguir con Fase 5/6 en desarrollo, pero sí bloquean el gate de producción (`IMPLEMENTATION_PLAN.md`):

- ~~Base D1 remota sin crear~~ **Hecho (2026-12-04)**: creada con autorización explícita del propietario (`wrangler d1 create inverdocs`, región EEUR/Europa) y migraciones aplicadas en remoto (`wrangler d1 migrations apply inverdocs --remote`). `database_id` real ya en `wrangler.jsonc`.
- ~~RESEND_API_KEY sin configurar~~ **Hecho (2026-12-04)**: configurado como secreto remoto (`wrangler secret put`) reutilizando la clave de la misma cuenta de Resend usada en baraut.cat. El dominio `inverdocs.com` sigue sin verificar en Resend, así que `EMAIL_PROVIDER` sigue sin activarse (mock por defecto) — la clave sola no permite enviar hasta verificar el dominio.
- **Causa real del primer fallo de deploy en CI, ya corregida**: no era (solo) el `database_id` placeholder de D1 — el adaptador `@astrojs/cloudflare` añade automáticamente un KV namespace `SESSION` (para sesiones de Astro, que este proyecto no usa) que necesita aprovisionarse en el primer deploy; en el contexto no interactivo de GitHub Actions ese aprovisionamiento no se completaba y el deploy fallaba. Se resolvió desplegando una vez de forma manual (con autorización explícita) para que se aprovisionara, y fijando su `id` real en `wrangler.jsonc` para que los deploys futuros (incluido el de CI) no dependan de aprovisionamiento automático.
- ~~Secretos de producción sin crear: `TURNSTILE_SECRET_KEY`~~ **En curso (2026-12-09)**: el propietario creó el widget real de Turnstile en el dashboard de Cloudflare y pasó la sitekey y la clave secreta. La sitekey (pública por diseño) ya está en `.github/workflows/ci.yml` como `PUBLIC_TURNSTILE_SITE_KEY`. La clave secreta **no** se ha podido configurar desde este entorno (sin sesión de Cloudflare ni `gh` CLI autenticados aquí): se añadió un paso en el job `deploy` de CI que la lee de `secrets.TURNSTILE_SECRET_KEY` y la fija en el Worker con `wrangler secret put` en cada push a `main`, pero **falta que el propietario cree ese secreto una vez** en GitHub → Settings → Secrets and variables → Actions → New repository secret (nombre exacto `TURNSTILE_SECRET_KEY`). Hasta entonces, el formulario de acceso anticipado sigue devolviendo `turnstile_not_configured` (503) en producción — confirmado con una petición de diagnóstico real contra `inverdocs.com` el 2026-12-09.
- `RESEND_API_KEY` ya configurado (ver más abajo), pendiente solo la verificación del dominio.
- **Segundo paso del formulario (perfil ampliado) sin construir.** El formulario solo pide email/sector/plan (primer paso). Los campos de perfil completo (nombre, empresa, volumen mensual, etc.) que `TECHNICAL_SPEC.md` describe como "segundo paso opcional" no tienen todavía ni UI ni endpoint — se construirán cuando se diseñe esa parte del formulario, con su propio token opaco de actualización (ver ADR 0009).
- ~~Cabeceras de seguridad (CSP, HSTS, Referrer-Policy, etc.) sin añadir~~ **Hecho (2026-12-04)**: `public/_headers` para páginas estáticas prerenderizadas + `src/middleware.ts` para rutas dinámicas (API, verificación). CSP permite `'unsafe-inline'` a propósito (varias páginas usan `<script define:vars>` de Astro; pasar a nonces es más infraestructura de la necesaria para esta fase) y `challenges.cloudflare.com` para el widget de Turnstile. Verificado con `wrangler dev` real (Docker): cabeceras presentes tanto en una página estática como en una respuesta de API.
- ~~Sin aviso de nuevo lead al propietario~~ **Hecho (2026-12-04)**: `ADMIN_NOTIFY_EMAIL` (opcional; sin configurar, simplemente no se envía nada, no bloquea el alta del lead) dispara un correo interno breve (no traducido a 7 idiomas, es solo para el propietario) tras cada alta real de lead, reutilizando el `EmailProvider` ya existente. Falta: configurar el secreto `ADMIN_NOTIFY_EMAIL` real en producción (pendiente de que el propietario confirme a qué email quiere recibir los avisos).
- **Sin suite de tests automatizados (Vitest/Playwright).** Esta pasada se verificó funcionalmente con peticiones reales (`curl` contra D1 local) y con Chrome real (formulario, Turnstile, página de verificación en sus tres estados), pero no hay tests automatizados en el repositorio todavía para estos flujos. Pendiente antes del checkpoint de QA (Fase 8).
- **Purga de `rate_limit_events` sin automatizar.** La tabla crece sin límite; la consulta de límite de tasa filtra por ventana de tiempo, así que funciona correctamente, pero no hay cron que borre filas antiguas — pendiente para el cron de retención de la Fase 7.

## Playground funcional (demo de validación, no el SaaS real)

Implementado el 2026-12-09 (ver ADR correspondiente). Pendientes conocidos, consecuencia directa de los recortes acordados con el propietario para completarlo en una sesión:

- **Sin polling automático en el panel ni en el portal**: solo hay un botón "Actualizar"/"Refresh". Si se quiere ver el estado en tiempo real hay que recargar manualmente. Pospuesto a propósito (el propio encargo lo condicionaba a "si resulta sencillo").
- **Sin Turnstile al crear un expediente**: se compensa con un límite de tasa más estricto (5 expedientes/10min/IP) en `/api/v1/playground/cases`. Pospuesto a propósito (el encargo lo condicionaba a "si resulta necesario"; añadir el widget chocaba con "sin registro ni autenticación" en el primer paso del flujo).
- **Expedientes de prueba caducan a las 24h y se borran de forma perezosa** (al siguiente acceso a cualquier token, igual que `rate_limit_events`) — no hay cron de purga nuevo.
- **El enlace del cliente no se puede volver a mostrar**: solo se almacena el hash de cada token (igual que `verification_tokens`), nunca el valor en claro, así que si el profesional pierde el enlace del cliente no hay forma de recuperarlo salvo borrar el expediente y crear uno nuevo. Es intencional, pero vale la pena que el propietario lo sepa si recibe esa pregunta de un usuario real.
- **Documentos ficticios**: solo 3 PDFs de muestra genéricos (`apps/web/public/playground-samples/`) reutilizados para cualquier plantilla/documento, con marca de agua de texto, no una biblioteca realista por tipo de documento.
- **Sin analítica**: no existe infraestructura de analítica en el repositorio (solo mencionada como hipótesis en `MASTER_PROMPT.md`/`TECHNICAL_SPEC.md`); no se ha añadido nada para este encargo.
- **Sin tests automatizados de los dos flujos completos** (crear expediente → gestión → portal de cliente): se verificó manualmente con `curl` y, cuando fue posible, con Chrome. Sí hay tests unitarios de la lógica pura (resolución de token/rol, expiración, transiciones de estado) en `packages/validation` y `apps/web/src/lib`.
- **`manage.clientLinkLabel` queda sin usar** en el diccionario (`packages/i18n`): se escribió pensando en mostrar el enlace del cliente en el panel de gestión, pero no es posible por el punto anterior (solo se guarda el hash). Se deja la clave por si se decide reutilizarla para otra cosa; no afecta a nada en producción.

## Resend: dominio no verificado todavía (Fase 5)

El propietario ha confirmado que el envío real de correos (verificación de email de leads) se hará con Resend, pero la verificación del dominio `inverdocs.com` (SPF/DKIM/DMARC) en el panel de Resend queda pendiente de que la haga él mismo más adelante — no se crea ninguna cuenta ni se configura DNS desde esta sesión sin autorización explícita.

**Mitigación aplicada:** el envío de email está detrás de una abstracción `EmailProvider` (`packages/email`). Por defecto, en todos los entornos, se usa el proveedor "mock" (registra el correo que se habría enviado, no contacta ningún servicio externo) hasta que exista la variable de entorno/secreto `RESEND_API_KEY` **y** se active explícitamente `EMAIL_PROVIDER=resend`. El código del proveedor real de Resend está implementado y lista para usarse, pero no se activa solo.

**Pendiente (bloqueante solo para el envío real, no para el resto de Fase 5):**
- El propietario verifica el dominio en Resend (SPF/DKIM/DMARC).
- Crear el secreto `RESEND_API_KEY` vía `wrangler secret put` (producción/staging) — no se ejecuta sin autorización explícita, es un cambio de configuración remota.
- Activar `EMAIL_PROVIDER=resend` en el entorno correspondiente.
- Mientras tanto, los leads se registran correctamente en D1 pero `email_verified_at` quedará sin rellenar salvo que se reenvíe la verificación una vez el proveedor esté activo, o se marque manualmente desde el futuro panel de administración (Fase 6).

## Entorno de desarrollo local (macOS 12.7.6 / Monterey)

**Problema:** el adaptador `@astrojs/cloudflare` usa el runtime `workerd` (vía `@cloudflare/vite-plugin` / miniflare) tanto en `astro dev` como en `astro build` (fase de prerender). `workerd` requiere macOS 13.5+ o Linux con glibc 2.35+. En esta máquina de desarrollo (macOS 12.7.6), el binario `workerd` falla al iniciar:

```
Unsupported macOS version: The Cloudflare Workers runtime cannot run on the current
version of macOS (12.6.0). The minimum requirement is macOS 13.5.0+.
```

Esto bloquea `pnpm dev` y `pnpm build` nativos en esta máquina. No es un problema del código del proyecto ni de la configuración de Astro/Cloudflare — es una incompatibilidad de plataforma del binario `workerd`.

**Mitigación aplicada:** se añadió un flujo de desarrollo containerizado (Docker, imagen `node:22-bookworm`, Linux/glibc 2.36) que reproduce exactamente el mismo `pnpm install` / `pnpm dev` / `pnpm build`:

```bash
pnpm dev:docker
pnpm build:docker
```

Verificado manualmente: build y dev server arrancan y sirven contenido correctamente dentro del contenedor (`curl http://localhost:4321/` → 200).

**No verificado / pendiente:**
- No se ha probado en macOS 13.5+ nativo (no disponible en esta sesión). Se asume que funcionará nativamente porque es el runtime mínimo soportado documentado por Cloudflare/workerd — pero esto no se ha comprobado directamente.
- CI (GitHub Actions, `ubuntu-latest`) debería funcionar nativamente al tener glibc reciente, pero esto se confirma solo cuando el pipeline corra realmente en GitHub (no simulado localmente más allá del contenedor Docker usado aquí).

**Recomendación para el propietario:** actualizar macOS a 13.5+ (o usar otra máquina) para desarrollo nativo sin Docker, o seguir usando `pnpm dev:docker` / `pnpm build:docker` de forma indefinida — ambos caminos son válidos y reversibles.

## TypeScript 7 vs. `astro check`

`@astrojs/check` (y por tanto `astro check` / `pnpm typecheck`) no soporta todavía TypeScript 7.x (el nuevo compilador, probado en npm en esta sesión como `typescript@7.0.2`). El propio comando lo indica explícitamente y recomienda TypeScript 6.x mientras tanto. Se fijó `typescript@^6.0.3` en `apps/web/package.json` por esta razón — no es un downgrade arbitrario, es el workaround documentado por la propia herramienta. Revisar cuando `@astrojs/check` (o su sucesor `@astrojs/ts-content-mapper`, mencionado en el aviso de deprecación) soporte TS 7.

## Dominio y Cloudflare

No se ha verificado en esta sesión la configuración real de `inverdocs.com` en Cloudflare, DNS, ni la cuenta/organización de GitHub (`rubenbaraut/inverdocs`) — el remoto `origin` se configuró según indicación del propietario, pero no se ha hecho push ni se ha verificado que el repositorio remoto exista o esté vacío.

## Pendiente de verificar (no bloqueante para P0 inicial)

- Compatibilidad real de `wrangler.jsonc` con bindings D1/KV/Turnstile una vez se implemente la fase 5 (backend) — la configuración actual es solo para el sitio estático.
- `compatibility_date` en `wrangler.jsonc` está fijada a `2026-11-30` porque es la fecha más reciente soportada por el binario `workerd` instalado en el momento de este andamiaje; revisar y actualizar cuando se actualicen las dependencias.

## Favicon/app-icon: solo SVG + iconos PWA 192/512, sin `.ico` multi-tamaño ni `apple-touch-icon` todavía

Se sustituyó `apps/web/public/favicon.svg` por el monograma real aprobado en el checkpoint de marca (Fase 2). El `favicon.ico` que generó `create-astro` (placeholder genérico) se dejó tal cual como fallback para navegadores sin soporte de favicon SVG. En la Fase 9 se rasterizó ese mismo SVG con ImageMagick (disponible en el contenedor Docker, no en el host) a `apps/web/public/icons/icon-192.png` e `icon-512.png` para el manifest de la PWA — mismo logotipo real, ningún marcador de posición. **Pendiente:** un `.ico` multi-tamaño y un `apple-touch-icon.png` siguen sin generarse. No bloqueante — los navegadores modernos usan el SVG, y los dos tamaños PWA ya cubren la instalación.

## Fase 6 (panel admin): pendientes antes de producción real

- ~~Cloudflare Access sin configurar~~ **Hecho (2026-12-04)**: aplicación Access creada por el propietario (One-time PIN por email), `ACCESS_TEAM_DOMAIN`/`ACCESS_AUDIENCE` fijados en `apps/admin/wrangler.jsonc`.
- ~~DNS/custom domain de `admin.inverdocs.com`~~ **Hecho (2026-12-04)**: custom domain creado por el propietario, login con Access confirmado funcionando end-to-end (incluido el redirect al login de Access y la entrada al panel).
- ~~Migración 0001 sin aplicar en D1 remoto~~ **Hecho (2026-12-04)**: aplicada en remoto con autorización explícita.
- ~~Sin primer deploy real de `apps/admin`~~ **Hecho (2026-12-04)**: desplegado dos veces (alta inicial y fix de CSRF), ambas con autorización explícita.
- **Desactivación de la URL pública `*.workers.dev`** del Worker `inverdocs-admin`: pendiente (acción de cuenta). Hoy esa URL sigue respondiendo, aunque bloqueada por el propio guard JWT fail-closed (Access no la protege, solo protege `admin.inverdocs.com`).
- **`apps/admin` no está en el pipeline de CI** (`.github/workflows/ci.yml`) — añadir cuando el flujo manual de deploy lleve un tiempo estable.
- **Centro de privacidad incompleto**: "retirar consentimiento" y su historial no implementados (dependen de un sistema de consentimiento que es Fase 7). Localizar/exportar/rectificar/eliminar sí están implementados.
- **Sin estadísticas de campaña (coste manual/CSV)**: solo hay estadísticas por estado/sector/idioma/plan.
- **Sin tests automatizados** para el panel (mismo pendiente que Fase 5).
- **Purga de `rate_limit_events` sin automatizar** (pendiente heredado de Fase 5, también relevante aquí si el panel llega a tener su propio rate limiting de login).

## Páginas legales: identidad del responsable pendiente

Aviso legal y Política de privacidad (`/legal-notice`, `/privacy`) están escritas y publicadas en las 7 traducciones, pero `LEGAL_CONFIG.controllerName`/`taxId`/`registeredAddress` en `packages/i18n/src/legal.ts` siguen en `null` — el propietario aún no ha decidido la forma jurídica de InverDocs. Mientras tanto, `LEGAL_IDENTITY_COMPLETE` es `false` y ambas páginas fuerzan `noindex,nofollow` con independencia del interruptor global `SITE_INDEXABLE`. **Acción pendiente del propietario:** confirmar nombre/razón social, NIF y domicilio; rellenar esos tres campos es el único cambio necesario para destrabarlo. No se han implementado páginas de cookies ni condiciones de acceso anticipado (pospuestas explícitamente, ver ADR 0012).

## Pivote 2026-12-11: código del antiguo SaaS B2B aún presente pero desenlazado

Tras sustituir la IA de sectores/precios por la de patrimonio/calendario (fase 1 del plan maestro, ver `docs/plan-inverdocs/PROGRESO.md`), el playground interactivo de recogida de documentos (`apps/web/src/components/DemoSection.astro`, rutas `[locale]/playground/[token].astro`, `[locale]/d/[token].astro`, `apps/web/src/pages/api/v1/playground/*` y sus tablas D1) sigue en el repositorio y funcionando, pero ya no tiene ningún enlace público desde la navegación ni las páginas de tema. No afecta a usuarios porque nadie puede llegar a él desde la web pública, pero es código muerto hasta que se decida su destino (reutilizar parte de su UI para la fase 6 de "documentos", o eliminarlo junto con sus rutas y tablas). El panel de administración (`apps/admin`) sigue leyendo la columna `leads.sector` como texto libre (ahora siempre `'personal'` para altas nuevas) sin necesitar ningún cambio de esquema.

## Fase 2 (auth): pendientes antes de producción real

- **Credenciales de Google OAuth**: `GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET` no configuradas (pendiente de que el propietario cree un proyecto en Google Cloud Console). El código completo (PKCE + verificación de `id_token`) está escrito y pasa el typecheck, pero no se ha probado contra Google real. Mientras tanto, el botón "Continuar con Google" está oculto y los endpoints `/api/v1/auth/google/*` devuelven 503.
- **`MFA_ENCRYPTION_KEY` sin fijar en remoto**: en local se generó una clave de prueba (ver `.dev.vars`, ignorado por git); en producción hay que fijarla con `wrangler secret put MFA_ENCRYPTION_KEY` antes de que nadie pueda activar MFA de verdad.
- **Allowlist sin panel**: añadir un email se hace con un `INSERT` directo en D1 (`wrangler d1 execute`); no hay UI hasta que la Fase 6 adapte `apps/admin`.
- **Sin código QR para MFA**: la pantalla de configuración solo muestra el secreto en texto para introducción manual, no un QR escaneable.
- **Revocación de sesiones en KV sin bloqueo optimista**: el índice de sesiones por usuario (`user-sessions:<id>`) se lee y reescribe sin transacción — con pocos usuarios concurrentes (la situación actual) el riesgo de condición de carrera es bajo, pero no está probado bajo concurrencia real.
- **Sin endpoint `/me`**: no hay forma de que JavaScript del cliente consulte "¿quién ha iniciado sesión?" fuera de las páginas que ya lo comprueban en el servidor. Se añadirá si una página futura lo necesita.
- **Verificación visual en navegador pendiente**: igual que en fases anteriores, no se ha podido abrir `/login`, `/register` ni `/app/security` en Chrome real en esta sesión — solo se ha probado por HTTP con `curl` contra `astro dev` en Docker con D1/KV locales.
- ~~Migración `0003_needy_jamie_braddock.sql` sin aplicar en D1 remoto~~ **Hecho (2026-12-12)**: aplicada en remoto junto con 0004–0010, con autorización explícita.

## Fase 3 (patrimonio): pendientes antes de producción real

- **Sin movimientos recurrentes ni generación automática**: cada movimiento se da de alta a mano; la recurrencia y la generación automática de eventos (hipoteca, IBI, dividendos...) pertenecen al calendario (Fase 4), que todavía no existe.
- **Sin importación/exportación CSV/Excel/JSON**: pertenece a Documentación e IA (Fase 6/7), no a esta fase.
- **Dashboard configurable mínimo**: el modo privacidad (ocultar importes) sí está implementado y persistido por usuario; no hay todavía reordenación u ocultación individual de widgets (el campo `widgetsJson` existe en el esquema para cuando haga falta, sin UI aún con un solo usuario).
- **Sin pantalla de rentabilidad por período**: `computeReturn` existe y está probada, pero no hay una vista de 1/3/6/12 meses que la use todavía — necesita el contexto temporal que aporta el calendario (Fase 4).
- **Sin edición de movimientos ni de valoraciones concretas tras crearlos**: solo alta y archivado; editar nombre/titularidad de un activo ya existente es posible por API (`PATCH`) pero no tiene formulario en la página.
- **Verificación visual en navegador pendiente**: igual que en fases anteriores, no se ha podido abrir `/app`, `/app/assets`, `/app/liabilities` ni `/app/movements` en Chrome real en esta sesión — solo se ha probado por HTTP con `curl` contra `astro dev` en Docker con D1/KV locales, más la lectura del HTML servido.
- ~~Migración `0004_big_penance.sql` sin aplicar en D1 remoto~~ **Hecho (2026-12-12)**: aplicada en remoto, con autorización explícita.

## Fase 4 (calendario): pendientes antes de producción real

- **Sin plantillas oficiales de obligaciones por país/municipio**: la fase pide plantillas para España con fuentes oficiales, fecha de revisión y confirmación explícita (IBI, plazos fiscales, renovaciones...). Esto requiere investigación legal real por fuente verificada; no se ha inventado ninguna obligación ni fecha. Solo existe el mecanismo de sugerencia (editable, trazable por `templateKey`), limitado a una cuota periódica derivada de los propios pasivos del usuario (hipoteca/préstamo), nunca de un dato externo no verificado.
- **Vistas mes/semana/año de solo lectura**: muestran un recuento de eventos por día y enlazan a la agenda filtrada; no hay arrastrar/soltar, ni edición inline, ni distinción visual por estado/categoría dentro de la cuadrícula. Toda la interacción (filtros, confirmar, cancelar, crear) vive en las vistas agenda/timeline.
- **Recordatorios disparados manualmente, no por un Cron Trigger real**: `POST /api/v1/calendar/reminders/run` procesa los recordatorios del usuario de la sesión que lo invoca; un job nocturno real sobre todos los usuarios necesitaría un Cron Trigger desplegado en `wrangler.jsonc`, lo que requiere autorización explícita de despliegue remoto (CLAUDE.md). La lógica de deduplicación/reintentos/zona horaria es la misma que usaría ese job.
- **Reintentos de envío no forzados en vivo**: `shouldRetryReminder` está probado por unidad; el proveedor de email mock nunca falla, así que el camino de reintento real (tercer intento tras dos fallos) no se ha podido demostrar end-to-end sin un proveedor que falle a propósito.
- **Sin colaboradores vinculados a eventos**: pertenece al bloque 4 de DECISIONES.md (gestión de colaboradores), fuera del alcance de esta fase.
- **Sin edición de la lista de movimientos/valoraciones desde el calendario**: confirmar una ocurrencia crea o concilia un movimiento, pero no hay UI para revisar/corregir ese movimiento después desde el calendario (sí desde `/app/movements`, Fase 3).
- **Verificación visual en navegador pendiente**: igual que en fases anteriores, solo se ha probado por HTTP con `curl` contra `astro dev` en Docker con D1/KV locales, más la lectura del HTML servido (5 vistas, 2 locales).
- ~~Migración `0005_petite_falcon.sql` sin aplicar en D1 remoto~~ **Hecho (2026-12-12)**: aplicada en remoto, con autorización explícita.

## Fase 5 (migración): saltada explícitamente por decisión del propietario

No se ha hecho ningún intento de leer ni simular datos de la Supabase real de
Invertools. Requiere acceso de solo lectura real y autorización explícita
para tratar datos personales reales, que el propietario decidió no dar por
ahora (eligió "saltar fase 5 por ahora" cuando se le preguntó). No reabrir sin
una decisión explícita y nueva del propietario.

## Fase 6 (objetivos, documentos, onboarding, importación/exportación): pendientes antes de producción real

- **Sin importación/exportación XLSX**: solo CSV (movimientos) y JSON
  (exportación completa de patrimonio/calendario/objetivos).
- **Idempotencia de importación CSV por hash con `SELECT` previo al
  `INSERT`, no un índice único transaccional**: correcta para la
  importación manual de un único usuario sin concurrencia; dos importaciones
  simultáneas del mismo archivo por el mismo usuario podrían, en teoría,
  duplicar una fila si ambas leen antes de que la otra escriba. No es un
  riesgo real con el patrón de uso actual (un usuario, importación manual
  desde el dashboard).
- **Documentos sin antivirus ni escaneo de contenido**: la única defensa
  frente a un archivo malicioso es la lista blanca de tipo MIME
  (`ALLOWED_DOCUMENT_MIME_TYPES`) y el tamaño máximo (15 MB). No hay forma de
  detectar un PDF con contenido malicioso válido según su cabecera.
- **PWA no implementada**: no existe `manifest.json` ni service worker en el
  proyecto; la fase lo pedía ("PWA sin caché privada") pero no se ha
  construido en esta sesión. Cuando se añada, el requisito ya decidido es que
  nunca cachee una página o respuesta autenticada.
- **R2 retirado temporalmente de `apps/web/wrangler.jsonc` (2026-12-12),
  rompiendo documentos/IA/purga de cuenta**: el binding `DOCUMENTS`
  (`inverdocs-documents`) llevaba declarado desde la fase 6 sin que el
  bucket existiera, y además **R2 ni siquiera está habilitado en la cuenta
  de Cloudflare** (lo exige el dashboard, acción del propietario). Esto hacía
  fallar `wrangler deploy` del Worker entero — no solo documentos — y
  explica por qué `inverdocs.com` seguía sirviendo la web antigua (anterior
  al pivote) después de varios pushes con CI en verde hasta el paso de
  despliegue. Con autorización explícita se quitó el binding de
  `wrangler.jsonc` para desbloquear el despliegue del resto de la
  aplicación. **Mientras no se restaure**: subir/descargar/borrar un
  documento, la extracción de IA sobre un documento, y la purga de datos al
  borrar una cuenta (`purgeUserData` intenta listar/borrar objetos R2) fallan
  con 500 en vez de con un error claro. Pendiente: que el propietario
  habilite R2 en el dashboard de Cloudflare, crear el bucket real
  (`wrangler r2 bucket create inverdocs-documents`), devolver el binding a
  `wrangler.jsonc` y volver a desplegar.
- **Sin edición de un objetivo ya creado desde la UI**: `PATCH
  /api/v1/goals/[id]` existe y está probado, pero la página `/app/goals` solo
  tiene alta y archivado, no un formulario de edición.
- **Sin carpetas reales para documentos**: el campo `folder` existe en el
  esquema y se guarda, pero no hay navegación por carpeta en la UI — todos los
  documentos del usuario se listan juntos, filtrables solo por categoría vía
  API.
- **Verificación visual en navegador pendiente**: igual que en fases
  anteriores, no se ha podido abrir `/app/goals`, `/app/documents` ni
  `/app/onboarding` en Chrome real en esta sesión — solo se ha probado por
  HTTP con `curl` contra `astro dev` en Docker con D1/R2 locales (incluida
  verificación directa de que el objeto R2 se borra junto con la fila D1 con
  `wrangler r2 object get --local`).
- ~~Migraciones `0006_massive_marvex.sql` y `0007_breezy_eternity.sql` sin
  aplicar en D1 remoto~~ **Hecho (2026-12-12)**: aplicadas en remoto, con autorización explícita.

## Fase 7 (IA): pendientes antes de producción real

- **Ningún proveedor de IA real contratado**: solo existe `MockAIProvider`
  (`packages/ai`), determinista y sin red, usado para probar todo el
  pipeline sin coste ni envío real de datos a un tercero. Activar un
  proveedor real (Anthropic, OpenAI u otro) requiere: decisión explícita del
  propietario sobre cuál, verificación de su tratamiento/retención/
  transferencias/ausencia de entrenamiento con datos del usuario, la
  credencial correspondiente fijada como secreto (nunca en `wrangler.jsonc`
  ni en el repositorio), y cambiar `ai_settings.provider` + habilitar los
  interruptores — todo detrás de la misma interfaz `AIProvider`, sin
  rediseñar el módulo.
- **`ai_settings` desactivado por defecto** (`enabled = false`): el módulo
  no hace nada hasta que alguien lo encienda explícitamente con un `UPDATE`
  directo en D1 (no hay panel de administración todavía).
- **Sin OCR ni lectura real de PDF/imagen**: `readDocumentTextForExtraction`
  solo lee contenido real de `text/csv`/`application/json`; para el resto
  (PDF, imágenes — la mayoría de pólizas/facturas reales) solo se dispone
  del nombre de archivo, lo que da intencionadamente una extracción de baja
  confianza en vez de inventar contenido no leído.
- **Asistente sin memoria de conversación**: cada mensaje se procesa de
  forma independiente, sin contexto de mensajes anteriores en la misma
  sesión de chat.
- **Sin panel visual de administración para IA** (cerrado parcialmente en
  la Fase 9): `GET`/`PATCH /api/v1/admin/ai-settings` ya permite cambiar
  los interruptores y el presupuesto sin tocar D1 directamente, pero sigue
  sin existir ninguna interfaz visual en `apps/admin` — se opera por API.
- **Verificación visual en navegador pendiente**: igual que en fases
  anteriores, solo se ha probado por HTTP con `curl` contra `astro dev` en
  Docker con D1/R2 locales.
- ~~Migración `0008_cute_mother_askani.sql` sin aplicar en D1 remoto~~
  **Hecho (2026-12-12)**: aplicada en remoto, con autorización explícita.

## Fase 8 (colaboradores): pendientes antes de producción real

- **Ningún colaborador, acuerdo ni código de atribución real existe en
  ningún entorno**: la única fila usada para verificar esta fase
  ("Seguros Demo S.L.") vive solo en la base de datos local de desarrollo.
  Crear un colaborador real exige: negociación del acuerdo por el
  propietario, revisión comercial y jurídica, y solo entonces activarlo
  (`collaborators.active = true`) — el módulo no hace nada por sí solo.
- **Sin panel de administración dedicado**: crear colaboradores, acuerdos,
  reglas de visibilidad y códigos de atribución, y mover el estado de una
  solicitud, se hace por API (`POST`/`PATCH` bajo `/api/v1/collaborators/*`,
  exigiendo rol `owner`) o con `wrangler d1 execute` directo — igual que
  `ai_settings` en la fase 7. El bloque de admin de DECISIONES.md
  pertenece a una fase posterior de adaptación de `apps/admin`.
- **La página de usuario no filtra por activo/pasivo concreto**: muestra
  todos los colaboradores activos visibles en cualquier contexto porque
  todavía no existe una vista de detalle de un activo/pasivo individual
  desde la que enlazar con ese contexto ya fijado; el usuario elige el
  activo/pasivo dentro del propio formulario de solicitud.
- **Atribución de captación sin seguimiento de clics**: solo se guarda si
  el usuario llegó a registrarse con un código válido
  (`users.referred_by_collaborator_code`); no hay analítica de cuántas
  veces se usó un enlace ni de conversión.
- **Verificación visual en navegador pendiente**: igual que en fases
  anteriores, solo se ha probado por HTTP con `curl` contra `astro dev` en
  Docker con D1/R2 locales.
- ~~Migración `0009_dark_stick.sql` sin aplicar en D1 remoto~~ **Hecho
  (2026-12-12)**: aplicada en remoto, con autorización explícita.

## Fase 9 (administración y lanzamiento): pendientes antes de producción real

- **Registro público sigue cerrado**: el criterio de salida de esta fase exige
  "autorización expresa para abrir registro público" (`docs/plan-inverdocs/fases/09-lanzamiento.md`).
  No se ha tocado `REGISTRATION_OPEN` ni la lógica de allowlist en este
  trabajo; sigue siendo una decisión pendiente y explícita del propietario.
- **Las nuevas páginas de `apps/admin` (IA, feature flags, auditoría) de esta
  fase no se han desplegado ni verificado en producción todavía**: Cloudflare
  Access para `apps/admin` ya está configurado y funcionando en producción
  desde la fase 6 (`ACCESS_TEAM_DOMAIN`/`ACCESS_AUDIENCE` fijados en
  `apps/admin/wrangler.jsonc`, login confirmado por el propietario) — lo
  que falta no es Access, sino desplegar el nuevo código, que requiere
  autorización explícita de `wrangler deploy` igual que cualquier otro
  despliegue.
- **Sin prueba de restauración de backup real**: D1 tiene recuperación
  nativa de punto en el tiempo, pero probarla de verdad exige tocar la
  base de datos remota, prohibido sin autorización explícita.
- **Textos legales sin revisión profesional**: siguen en borrador
  (`legalDraftNotice`), tal como ya se documentó en fases anteriores.
- **Sin auditoría de seguridad por terceros.**
- **Purga de cuenta perezosa, no por reloj**: la cuenta se borra en el
  siguiente intento de inicio de sesión con ese email tras 30 días
  desactivada, no en un instante garantizado — mismo criterio que
  `rate_limit_events`, sin un Cron Trigger nuevo (requeriría desplegar).
  Si el titular nunca vuelve a intentar entrar, la cuenta permanece
  desactivada indefinidamente sin purgarse sola.
- **Sin panel visual de administración**: colaboradores, feature flags,
  `ai_settings` y auditoría se gestionan por API (`/api/v1/admin/*`,
  `/api/v1/feature-flags`, `/api/v1/collaborators/*`) o `wrangler d1
  execute` directo; el bloque de admin de DECISIONES.md ("panel existente
  adaptado") sigue sin una interfaz visual propia en `apps/admin`.
- **Feature flags sin alcance "grupo"**: solo `global` y `user`
  implementados — no existe ningún concepto de grupo de usuarios en la
  aplicación al que atar ese tercer alcance.
- **Verificación visual en navegador pendiente**: igual que en fases
  anteriores, solo se ha probado por HTTP con `curl` contra `astro dev` en
  Docker con D1/R2 locales. Además, se detectó que `astro dev` (no
  `astro build`) enruta peticiones a rutas estáticas de `public/`
  (`/favicon.svg`, `/manifest.webmanifest`, `/sw.js`, `/icons/*`) hacia la
  página dinámica `[locale]/index.astro` en lugar de servirlas — confirmado
  que es solo del servidor de desarrollo: `astro build` genera esos
  archivos correctamente en `dist/client/`. No bloqueante para producción,
  pero impide comprobar la PWA con `curl` contra `astro dev`.
- ~~Migración `0010_worried_silver_sable.sql` sin aplicar en D1 remoto~~
  **Hecho (2026-12-12)**: aplicada en remoto, con autorización explícita. Se
  descubrió durante este trabajo que la base remota llevaba desde la fase 2
  sin las migraciones 0003–0010 aplicadas, pese a que `apps/web` se despliega
  automáticamente en cada push a `main` — corregido aplicando las 8 de golpe.

## Marca "InverDocs": disponibilidad no verificada

No se ha comprobado registro de marca (OEPM/EUIPO) ni colisión con marcas de terceros para el nombre "InverDocs" ni para el monograma. Esto es una decisión de negocio/legal del propietario, fuera del alcance del checkpoint de diseño de Fase 2 — no afirmar en ningún sitio que la marca está "libre" o "comprobada".

## Evolución del patrimonio: titularidad no historizada

La gráfica de evolución del patrimonio (`[locale]/app/history.astro`, tarjeta en el resumen) recalcula `computeNetWorth` en cada fecha con valoración registrada, pero usa el `ownershipPermille` ACTUAL de cada activo/pasivo, no el que tenía en esa fecha pasada. Si el usuario cambia su porcentaje de titularidad, toda la evolución pasada se recalcula retroactivamente con el nuevo porcentaje, en vez de reflejar el que tenía entonces. Los movimientos (ingresos, gastos, transferencias) tampoco generan una valoración automática: el histórico depende de que el usuario siga registrando valoraciones a lo largo del tiempo, igual que antes de esta funcionalidad.

## Pasivos con seguimiento automático: limitaciones de la amortización

Desde el 2026-12-20, un pasivo puede seguirse en modo "automático" (saldo calculado por amortización francesa a partir de capital, tipo y plazo, ver `packages/wealth/src/amortization.ts`) o "manual" (como antes, valoraciones registradas a mano). En modo automático:

- **El tipo de interés se asume constante**: si el préstamo es variable o mixto y cambia el índice de referencia (p. ej. el Euríbor), el usuario tiene que actualizar manualmente `interestRateBasisPoints` en el pasivo; no hay ninguna integración con un índice externo que lo actualice solo.
- **No contempla amortizaciones anticipadas**: un pago extra que reduzca capital fuera de la cuota calculada no tiene forma de registrarse en modo automático; haría falta pasar el pasivo a modo manual para reflejar un saldo real distinto del calculado.
- **Las bonificaciones no tienen histórico propio**: el campo `active` es un on/off del estado actual; no queda constancia de desde cuándo se cumple o se dejó de cumplir un requisito (nómina, seguros, etc.), así que la evolución pasada del tipo efectivo con bonificaciones no es del todo exacta si el usuario activó/desactivó alguna bonificación en el pasado sin que quede registrado cuándo.
- La migración `0011_burly_carmella_unuscione.sql` (tablas/columnas nuevas de este bloque) está generada pero **no aplicada** ni en D1 local ni en remoto: el runtime de D1 local necesita Docker (workerd no corre en este macOS 12.6.0 sin él), y a producción solo se aplicará con autorización explícita del propietario. 
## Alquiler de inmuebles y pólizas de seguro (2026-12-28, implementado de forma autónoma durante la noche, pendiente de revisión del propietario)

Encargo del propietario: que el alquiler de un inmueble y las pólizas de seguro tuvieran su propia sección en la ficha del activo, y que ambas generasen las entradas de calendario necesarias (cobro/pago recurrente + aviso de vencimiento/renovación, antes de la fecha). Implementado reutilizando el patrón ya existente de "sugerencias automáticas editables" (como la cuota de una hipoteca): nunca se crea nada en el calendario sin que el usuario lo confirme explícitamente desde la pestaña Calendario.

- **Alquiler**: nuevos campos en la propia ficha del inmueble (`propertyIsRented`, tipo, importe, día de cobro, fecha de firma del contrato, cada cuántos meses se renueva). Al activarlo y guardar, aparecen dos sugerencias en Calendario: cobro mensual (día 1-28 configurable, no limitado a 1-5 como mencionó el propietario de pasada — se dejó configurable en vez de fijo) y renovación del contrato (cada N meses desde la fecha de firma).
- **Seguros**: tabla propia `insurance_policies` (varias pólizas por activo), con nombre, aseguradora, número de póliza, prima, frecuencia de pago (mensual/anual), fecha de vencimiento/renovación y si se renueva automáticamente. Genera dos sugerencias: pago de la prima (recurrente) y vencimiento/renovación.
- **Aviso con antelación configurable (versión inicial, superada, ver más abajo)**: la primera versión reutilizó la preferencia global `reminderDaysBefore` para todo. Sustituido por el sistema de plantillas de aviso (ver "Plantillas de aviso" más abajo), pedido explícitamente por el propietario el mismo día.
- **Corrección (misma noche):** la primera versión usaba el patrón de "sugerencia a confirmar" (igual que la cuota de una hipoteca) para el alquiler y el seguro — el propietario indicó explícitamente que no era lo pedido: las entradas de calendario se crean ahora **directamente** al guardar el alquiler de un inmueble o al dar de alta una póliza (ver `syncRentalCalendarEntries`/`createInsuranceCalendarEntries` en `apps/web/src/lib/calendar.ts`), sin paso de confirmación aparte en Calendario. Si se desactiva el alquiler o se archiva una póliza, sus series de calendario se archivan automáticamente (nunca se borran). La hipoteca sigue usando el patrón de sugerencia a confirmar, sin cambios.
- **Si cambias el importe, el día de cobro o la fecha de renovación después de haberlo creado, no se actualiza solo**: la creación es idempotente (no duplica si ya existe una serie activa para ese alquiler/póliza), pero editar esos datos no regenera la serie ya creada — hay que archivarla manualmente en Calendario y dejar que se vuelva a crear (desactivando y reactivando el alquiler, o archivando y dando de alta la póliza de nuevo).
- **No se tocó la subida de documentos** (`documents`/`poliza`): la póliza como PDF sigue siendo un documento suelto de la ficha (sección 📎), sin enlace formal al nuevo registro estructurado de `insurance_policies` — son dos cosas independientes que conviven, no una sustituye a la otra.
- **Sin UI de edición de una póliza ya creada**: solo alta y archivado (borrado lógico); para cambiar la prima o la fecha de vencimiento hay que archivar y crear una nueva. El endpoint `PATCH /api/v1/wealth/insurance-policies/:id` ya existe y acepta estos cambios, pero el formulario de la ficha del activo no lo usa todavía.
- Hecho sin confirmación del propietario en cada paso (autorizado explícitamente a trabajar de forma autónoma hasta la mañana siguiente): revisar especialmente los nombres de campo y las traducciones (7 idiomas) antes de darlo por bueno.

## Plantillas de aviso (2026-12-28)

Encargo del propietario: en vez de una única anticipación global, poder definir cuántos días antes avisar por tipo de evento, por tipo de activo (p. ej. inmueble) o por categoría de póliza de seguro (hogar, vida...), con valores por defecto ya creados para todos los usuarios y editables después si las fechas no les cuadran.

- Tabla nueva `reminder_templates` (una fila por usuario + tipo de evento): `scope` ('asset_type' | 'insurance_category'), `scopeValue` ('inmueble' | 'hogar' | 'vida' | ...), `eventType` ('rental_contract_end' | 'rental_price_review' | 'ibi_payment' | 'insurance_renewal'), `leadDays`, `active`. Se crean perezosamente con los valores por defecto (`ensureDefaultReminderTemplates` en `apps/web/src/lib/calendar.ts`) la primera vez que hacen falta (al guardar un alquiler/IBI, al crear una póliza, o al abrir Calendario), nunca de golpe para todos los usuarios vía migración — así cada uno edita las suyas sin tocar las de los demás.
- Valores por defecto pedidos por el propietario: inmueble → fin de contrato de alquiler (60 días), revisar precio del alquiler (60 días), pago del IBI (7 días); seguro de hogar y de vida → renovación (45 días).
- `calendarSeries.reminderLeadDays` (nuevo, nullable): al crear la serie se copia el `leadDays` de la plantilla que encaje; si es null, el job de recordatorios (`/api/v1/calendar/reminders/run`) usa el valor global `calendarPreferences.reminderDaysBefore` como antes. El usuario ajusta esto desde Calendario → "Plantillas de aviso" (cambia la plantilla, no la serie ya creada — ver limitación de abajo).
- **Nuevo campo `propertyIbiPaymentDate`** en la ficha del inmueble (fecha en que toca pagar el IBI): sin él no existía ninguna fecha ancla para poder avisar del pago; el propietario solo tenía el importe anual (`propertyIbiCents`). Crea una serie anual propia (`syncPropertyIbiCalendarEntries`), independiente de si el inmueble está alquilado.
- **Nuevo campo `category`** en `insurance_policies` (hogar/vida/coche/salud/decesos/otro): determina qué plantilla de "insurance_renewal" se le aplica. Sin categoría, la póliza no tiene aviso con antelación propia (usa el global).
- **Nueva serie "revisar el precio del alquiler"** (`alquiler_revision_precio_${assetId}`, categoría `preaviso`): antes solo se creaba la de renovación del contrato; el propietario pidió también un aviso aparte para acordarse de subir el precio, en la misma fecha.
- **Ajustar una plantilla no regenera las series ya creadas**: cambiar `leadDays`/`active` en Calendario solo afecta a series que se creen o se vuelvan a crear a partir de ahora (p. ej. desactivando y reactivando el alquiler); una serie ya existente conserva el `reminderLeadDays` que tenía al crearse. Mismo tipo de limitación que ya existía para los propios datos del alquiler/póliza (ver más arriba).
- Sin UI para crear plantillas nuevas (p. ej. una categoría de seguro distinta de hogar/vida, u otro tipo de activo): solo se pueden editar `leadDays`/`active` de las 5 que trae por defecto cada usuario. Ampliarlo (añadir/quitar filas) se dejó fuera por alcance, al no haberse pedido explícitamente.
