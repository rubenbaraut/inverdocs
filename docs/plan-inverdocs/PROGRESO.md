# Progreso persistente

| Fase | Estado | Commit / evidencia |
|---|---|---|
| 0 — Auditoría | Hecho (2026-12-11) | ver Hallazgos verificados; sin commit de código, solo este documento |
| 1 — Landing y demo | Hecho (2026-12-11) | ver "Fase 1" abajo; commit local pendiente de push |
| 2 — Autenticación | Hecho con pendientes documentados (2026-12-11) | ver "Fase 2" abajo y `docs/adr/0017-fase2-autenticacion.md`; commit local pendiente de push |
| 3 — Patrimonio | Hecho con pendientes documentados (2026-12-12) | ver "Fase 3" abajo y `docs/adr/0018-fase3-patrimonio.md`; commit local pendiente de push |
| 4 — Calendario | Hecho con pendientes documentados (2026-12-12) | ver "Fase 4" abajo y `docs/adr/0019-fase4-calendario.md`; commit local pendiente de push |
| 5–9 | Pendiente | — |

## Hallazgos verificados (2026-12-11)

**"Invertools" = `~/dev/flat-profitabillity`** (nombre interno/paquete `rentabilitat-pisos`; nombre comercial "InverTools" según `PLAN_MARKETING_INVERTOOLS.md`). Confirmado con el propietario, no estaba en la ruta esperada.

### Repositorio InverDocs (este repo, destino del mandato)
- Stack real: Astro 7.4.14 + `@astrojs/cloudflare` (Workers), TypeScript estricto, pnpm workspaces, Tailwind 4, Drizzle + D1, Vitest. **Sin React** (todo con `<script>` inline en `.astro`). CI en GitHub Actions, deploy a Cloudflare ya funcionando (dominio `inverdocs.com` en producción).
- `wrangler.jsonc`: `d1_databases` y `kv_namespaces` configurados y en uso; **sin `r2_buckets` todavía** (fase 6 del plan necesitará añadir uno).
- Auth: **no existe ninguna** (ni rutas, ni Supabase, ni Better Auth). Todo lo construido hasta ahora (ver commits previos) es un playground 100% anónimo con tokens de capacidad (owner/client) sin cuenta de usuario — no hay nada que migrar de auth, es terreno limpio para la fase 2.
- Producto actual en producción: SaaS B2B de recopilación de documentos (landings sectoriales + playground ficticio). **No existe ningún módulo de patrimonio, calendario, colaboradores ni IA.** El mandato nuevo sustituye la dirección de producto, no la extiende.
- i18n: 7 idiomas (ca/es/en/fr/de/it/pt) ya implementados con paridad de claves forzada por tipos (`satisfies Dictionary`) — reutilizable directamente para las pantallas nuevas.

### Repositorio Invertools (`flat-profitabillity`, solo lectura)
- Stack real: Next.js **13.4.5** (Pages Router, no App Router) + Supabase (`@supabase/auth-helpers-nextjs`, `@supabase/supabase-js`) + Radix UI + Tailwind + ApexCharts. Sin Cloudflare, sin D1, sin R2, sin CI en GitHub Actions (`find .github` vacío) — el stack es completamente distinto al de InverDocs; no hay nada que se pueda importar directamente, todo requiere reescritura sobre D1/Drizzle/Workers según exige el mandato.
- **Módulo de patrimonio ya existe y es reutilizable como base conceptual:** `src/pages/admin/net-worth/{index,categories,evolution}.tsx` + migraciones `net_worth_settings`, `net_worth_categories` (activo/pasivo, categorías por usuario con RLS) y `net_worth_snapshots` (capturas periódicas — coincide con el "histórico híbrido" que pide `PLAN.md`). Es el punto de partida más directo para la fase 3.
- **`property-manager`** (gestión de inmuebles, inquilinos, contactos, seguros) y **`contract-manager`** (alertas/vencimientos de contratos) son el precedente más cercano a "calendario por activo" — sin ser un calendario genérico todavía.
- Calculadoras existentes y potencialmente reutilizables (lógica, no UI): `mortgage-manager`, `mortgage-affordability`, `mortgage-bonus`, `profitability-calculator`, `compound-interest`, `retirement-calculator`, `loan-simulator`, `deposit-calculator`, `euribor-stress-test`, `cashflow-stress-test`, `rent-update-calculator`, `investment-velocity`, `reform-estimator`, `portfolio-planner`.
- Auth real ya en producción: Supabase Auth (email/contraseña + helpers de Next; no confirmado si Google OAuth está activo sin revisar variables de entorno/paneles). Sirve de referencia de requisitos, pero el mandato pide evaluar Better Auth sobre D1 antes de adoptar nada — no se reutiliza el motor de auth de Supabase, solo su modelo de flujos.
- **Hallazgo crítico para decisión del propietario:** `src/document-share/**` (+ migraciones `document_share_*`, `signature_position`) es un módulo de **recopilación de documentos con firma electrónica e integración con Google Drive ya en producción**, y `src/tenant-management/**` es una herramienta de gestión de inquilinos añadida muy recientemente (commit `8ec421c`, el último del repo). Ambos se solapan conceptualmente con el "InverDocs" que se ha estado construyendo desde cero este mes en el otro repositorio (playground de recogida de documentos, sin firma ni Drive, con datos ficticios). **Esto no es parte de las fases 0–9 tal como están escritas (que no mencionan document-share ni tenant-management), pero es information relevante que el propietario debería conocer antes de seguir invirtiendo en reconstruir desde cero algo que ya funciona en producción en Invertools.** No se ha tocado nada de Invertools; solo lectura, como exige el mandato.

## Mapa de dependencias (resumen)
- Patrimonio (fase 3): adaptar modelo conceptual de `net_worth_*` (Supabase) a tablas D1/Drizzle nuevas en InverDocs; sin motor multidivisa, solo EUR, según `PLAN.md`.
- Calendario (fase 4): no hay equivalente directo reutilizable; construcción nueva, informada por `contract-manager` (vencimientos) y los campos de evento ya listados en `PLAN.md`.
- Documentos (fase 6): decisión pendiente — reescribir de cero sobre R2+D1, o evaluar si alguna pieza de `document-share` (firma, integración Drive) debería migrarse/reimplementarse en vez de omitirse. **Bloqueo de producto, no técnico.**
- IA (fase 7) y Colaboradores (fase 8): sin precedente reutilizable en Invertools; construcción nueva según `PLAN.md`.

## Autorizaciones
Despliegue automático: pendiente de autorización inicial concreta (destino, alcance, estrategia de recuperación).
Migración de datos reales (patrimonio personal del propietario): pendiente de autorización específica.
Apertura pública: pendiente de revisión legal y aprobación expresa.

## Bloqueos y riesgos
1. ~~Decisión de producto pendiente sobre `document-share`/`tenant-management`~~ — **resuelto por el propietario (2026-12-11): abandonar el SaaS B2B, seguir el plan nuevo.** No se reutiliza ni se migra `document-share`/`tenant-management`; quedan intactos y de solo lectura en Invertools.
2. Migración de stack Next.js+Supabase → Astro+D1+Workers para cualquier lógica reutilizada de Invertools: no hay atajo, cada pieza reutilizada se reescribe, no se importa.
3. `r2_buckets` no configurado aún en `wrangler.jsonc` — necesario antes de la fase 6, no bloquea fases 1–5.
4. No se ha verificado disponibilidad de credenciales de Google OAuth ni de un proveedor de IA — se documentará como bloqueo puntual si aparece al llegar a esas fases, sin imprimir secretos.
5. El antiguo playground interactivo de recogida de documentos (`DemoSection.astro`, rutas `/playground/[token]`, `/api/v1/playground/*`, tablas D1 asociadas) **se ha desenlazado de la navegación pública pero no se ha borrado** — queda como código muerto hasta que se decida su destino (reutilizar parte de su UI para "documentos" en una fase posterior, o eliminarlo). No afecta a usuarios porque ya no hay enlaces públicos hacia él.

## Fase 1 — Landing y demo (2026-12-11)

**Qué cambió** (commit local, pendiente de `git push` hasta confirmación explícita):
- **IA de contenido**: sustituidos los 5 sectores B2B (inmobiliarias, hipotecario, fincas, gestorías, propietarios) y las páginas `/solutions`, `/pricing`, `/features`, `/how-it-works`, `/integrations` por **6 páginas de tema**: Patrimonio, Calendario, Inmobiliario, Libertad financiera, Documentos, Automatización — mismo patrón de contenido (hero, casos de uso, cómo funciona, beneficios, FAQ, CTA final) reutilizando `SectorSection.astro` renombrado a `TopicSection.astro`.
- **Tipos e i18n**: `packages/i18n/src/types.ts` reemplaza `SectorId`/`SectorContent`/`PlanId`/`PricingPlan` por `TopicId`/`TopicContent`; los 7 diccionarios (`ca/es/en/fr/de/it/pt`) tienen contenido nuevo y completo para los 6 temas, con paridad de claves comprobada por `satisfies Dictionary` (typecheck en verde).
- **Rutas**: `packages/i18n/src/routes.ts` tiene 6 slugs de tema localizados por idioma; se retiran los slugs de sector/solutions/pricing/features/how-it-works/integrations. `apps/web/public/_redirects` añade 301 desde cada slug antiguo (en los 7 idiomas) hacia su equivalente más cercano en la IA nueva.
- **Home**: la cuadrícula de sectores pasa a cuadrícula de temas; la sección de integraciones (Google Drive/OneDrive/Dropbox) pasa a una sección de "automatización prevista"; se retira el teaser de precios (no hay página de precios).
- **Demo**: la ruta `/demo` deja de mostrar el playground interactivo de documentos (B2B) y pasa a un mockup estático (`PatrimonioDemoSection.astro`) con patrimonio neto ficticio + próximos vencimientos ficticios en un calendario, sin backend ni registro de datos. El mockup de la portada (`DocMockup.astro`) se repropone igual.
- **Acceso**: el formulario de alta (`EarlyAccessSection.astro`) pierde los selectores de sector y plan (ya no existen sectores B2B ni planes de precio); el backend (`packages/validation/src/leads.ts`, `apps/web/src/pages/api/v1/leads.ts`) deja de requerir `sector`/`interestedPlan` del cliente y usa un valor fijo `'personal'` en la columna `sector` (TEXT sin restricción, sin migración de base de datos). El panel admin (`apps/admin`) no se ha tocado — sigue funcionando igual porque lee el valor como texto libre, no como enum.
- **CTA**: "Accés anticipat" → "Accés privat" (y equivalentes en los 7 idiomas), acorde a la nueva naturaleza de acceso privado antes del lanzamiento público.
- **Legal**: `legalNotice`/`privacyPolicy`/`about` actualizados en los 7 idiomas para describir el nuevo producto (plataforma personal de patrimonio y calendario) en vez del SaaS B2B de documentos, y para reflejar que el formulario ya no pide sector ni plan.
- **Google Analytics**: comprobado que no existe ninguna referencia en el código (`grep` sin resultados) — no había nada que retirar.
- **Calculadoras**: no se ha implementado ninguna, conforme a la instrucción explícita de la fase.

**Pruebas realizadas**: `pnpm run typecheck` (0 errores, web + admin), `pnpm run lint` (sin errores), `pnpm run test` (19 tests, todos en verde), `pnpm run build:docker` (build completo en verde: 112 páginas estáticas generadas correctamente para los 7 idiomas, incluidas las 6 páginas de tema, demo, acceso privado y legales; 71 reglas de redirección parseadas sin error). No se ha probado visualmente en navegador en esta fase (verificación por build + typecheck + lint + test, consistente con el resto del proyecto).

**Riesgos conocidos**: el playground interactivo (documentos B2B) queda como código muerto sin enlaces (ver bloqueo 5). Las traducciones de las 6 páginas de tema en 7 idiomas se han escrito en una sola pasada; conviene una revisión editorial humana antes de un lanzamiento público real.

## Fase 2 — Autenticación (2026-12-11)

Detalle completo, decisiones y verificación E2E en `docs/adr/0017-fase2-autenticacion.md`. Resumen:

- Auth propia sobre D1 + KV (no Better Auth: justificación en el ADR), con email/contraseña, verificación de email, recuperación de contraseña, sesiones, MFA por TOTP (obligatorio para el propietario) y Google OAuth con PKCE (código completo, inactivo hasta tener credenciales reales).
- Registro cerrado con allowlist privada (`REGISTRATION_OPEN=false` por defecto); el primer usuario registrado se convierte automáticamente en propietario.
- Nuevo paquete `packages/auth` (11 tests), nuevas tablas D1 (migración `0003`, aplicada en local, no en remoto), páginas nuevas en los 7 idiomas (`/login`, `/register`, `/forgot-password`, `/verify-account/[token]`, `/reset-password/[token]`, `/app`, `/app/security`).
- Verificado: typecheck/lint/test en verde, build Docker completo, E2E real por `curl` contra `astro dev` con D1/KV locales (registro, verificación, login con/sin MFA, acceso cruzado negativo, límite de tasa, bloqueo de desactivación de MFA para el propietario).
- **No se declara 100% cerrada**: faltan credenciales de Google OAuth (bloqueo externo, no técnico), panel de allowlist (correspondiente a la Fase 6, no anticipado), QR de MFA, verificación visual en navegador, y aplicar la migración en D1 remoto. Todo en `docs/known-issues.md`.

## Fase 3 — Patrimonio (2026-12-12)

Detalle completo, decisiones de esquema y verificación E2E en `docs/adr/0018-fase3-patrimonio.md`. Resumen:

- Modelo relacional nuevo sobre D1 (no el blob JSON por fecha de Invertools): activos/pasivos persistentes con titularidad en milésimas, histórico híbrido por filas de solo-inserción (auditable), movimientos con tipos que distinguen cashflow real (ingreso/gasto) de capital propio (transferencia/aportación/retirada), cuota de hipoteca con split amortización/interés validado.
- Nuevo paquete `packages/wealth` (28 tests): aritmética monetaria en céntimos con redondeo determinista, resolución de histórico híbrido, cálculo de patrimonio neto y clasificación de cashflow — funciones puras, sin D1 ni Workers.
- Nuevas tablas D1 (migración `0004`, aplicada en local, no en remoto) y endpoints `/api/v1/wealth/*` con aislamiento por usuario.
- Páginas nuevas en los 7 idiomas: `/app` (dashboard real con donut SVG y modo privacidad), `/app/assets`, `/app/liabilities`, `/app/movements`.
- Verificado: typecheck/lint/test en verde, build Docker completo, E2E real por `curl` contra `astro dev` con D1/KV locales — incluida la paridad funcional pedida por el criterio de salida: transferencias y aportaciones nunca cuentan como ingreso/gasto, titularidad parcial de activo y pasivo sin doble cómputo de deuda, histórico retroactivo sin alterar el valor actual, redondeo determinista, y aislamiento negativo entre dos usuarios de prueba.
- **No se declara 100% cerrada**: faltan movimientos recurrentes (dependen del calendario, Fase 4), importación/exportación (Fase 6/7), reordenación de widgets del dashboard, vista de rentabilidad por período, edición de movimientos/valoraciones ya creados, verificación visual en navegador real, y aplicar la migración en D1 remoto. Todo en `docs/known-issues.md`.

## Fase 4 — Calendario (2026-12-12)

Detalle completo, decisiones de esquema y verificación E2E en `docs/adr/0019-fase4-calendario.md`. Resumen:

- Series + ocurrencias materializadas sobre D1: recurrencia diaria/semanal/mensual/anual recalculada siempre desde la fecha ancla (recorte correcto de fin de mes y 29 de febrero, sin arrastrar el recorte), excepciones individuales protegidas al regenerar la serie, 8 estados con "vencido" derivado en lectura.
- Nuevo paquete `packages/calendar` (37 tests): fechas por día-época, generación/regeneración de ocurrencias, previsión 1/3/6/12 meses, reglas de recordatorio — funciones puras, sin D1 ni Workers.
- Nuevas tablas D1 (migración `0005`, aplicada en local, no en remoto) y endpoints `/api/v1/calendar/*` con aislamiento por usuario.
- Confirmación explícita de ocurrencia → movimiento (o conciliación) con unicidad transaccional real (se detectó y corrigió un `FOREIGN KEY constraint failed` en vivo por el orden de inserción).
- Sugerencias automáticas editables basadas en los pasivos propios del usuario (sin inventar obligaciones legales/fiscales); recordatorios con zona horaria del usuario, deduplicación y reintentos.
- Página nueva `/app/calendar` en los 7 idiomas, 5 vistas (mes/semana/año de solo lectura; agenda/timeline con todas las acciones).
- Verificado: typecheck/lint/test en verde (95 tests en todo el monorepo), build Docker completo, E2E real por `curl` contra `astro dev` con D1/KV locales — fin de mes/bisiesto, edición de serie sin duplicar, confirmación de transferencia/hipoteca con validación, doble confirmación rechazada, previsión verificada a mano, cancelación de serie sin tocar histórico, aislamiento negativo entre dos usuarios, deduplicación de recordatorio.
- **No se declara 100% cerrada**: sin plantillas oficiales de obligaciones por país (requiere fuentes legales verificadas), vistas mes/semana/año de solo lectura, recordatorios disparados manualmente (no por un Cron Trigger real desplegado), reintentos no forzados en vivo, sin colaboradores en eventos, sin verificación visual en navegador real, migración sin aplicar en remoto. Todo en `docs/known-issues.md`.

## Fase 5 — Migración (2026-12-12): saltada explícitamente por decisión del propietario

Requiere acceso real de solo lectura a la Supabase de Invertools y autorización específica para tratar datos personales reales del propietario. Preguntado explícitamente, el propietario eligió "Saltar fase 5 por ahora". No se ha leído, simulado ni inventado ningún dato de migración. Ver `docs/known-issues.md`. No retomar sin una decisión explícita y nueva.

## Fase 6 — Objetivos, documentos, onboarding e importación/exportación (2026-12-12)

Detalle completo, decisiones de esquema y verificación E2E en `docs/adr/0020-fase6-objetivos-documentos.md`. Resumen:

- Objetivos financieros (`goals`) con línea base fijada al crear (`startCents`), métrica explícita (`net_worth`/`total_debt` resueltos en vivo contra `packages/wealth`, o `manual`) y proyección por hipótesis explícitas del usuario (aportación y crecimiento mensual; por defecto crecimiento 0, nunca una rentabilidad de mercado asumida).
- Nuevo paquete `packages/goals` (15 tests): progreso y proyección a meses — funciones puras, sin D1 ni Workers.
- Documentos privados: metadatos en D1 (`documents`), bytes en R2 (binding `DOCUMENTS`, nuevo en `wrangler.jsonc`, emulado en local sin tocar la cuenta real de Cloudflare), lista blanca de tipo MIME y tamaño máximo (15 MB), eliminación siempre coherente entre D1 y R2.
- Onboarding guiado y saltable (`onboarding_state`): se muestra una vez en el primer acceso al dashboard, deja de mostrarse tanto si se completa como si se salta.
- Importación CSV idempotente de movimientos (`income`/`expense`/`contribution`/`withdrawal`, nunca `transfer`/`mortgage_payment`, que necesitan campos que un CSV plano no puede expresar con garantías) mediante un hash de contenido; errores reportados por fila sin abortar el archivo. Exportación completa en JSON (patrimonio, histórico, movimientos, objetivos, archivados incluidos) y de movimientos en CSV, con protección frente a CSV injection.
- Nuevas tablas D1 (`goals`, `documents`, `onboarding_state` en la migración `0006`; `movements.importHash` en la `0007`), ambas aplicadas en local, no en remoto. Endpoints `/api/v1/goals/*`, `/api/v1/documents/*`, `/api/v1/onboarding`, `/api/v1/export/*`, `/api/v1/import/movements`, todos con aislamiento por usuario.
- Páginas nuevas `/app/goals`, `/app/documents`, `/app/onboarding`, más una sección de importación/exportación añadida al dashboard — en los 7 idiomas.
- Verificado: typecheck/build Docker en verde, 110 tests en todo el monorepo, E2E real por `curl` contra `astro dev` con D1/R2 locales: alta/progreso/proyección/archivado de objetivos, subida/descarga/rechazo de tipo/borrado coherente de documentos (confirmado con `wrangler r2 object get --local` que el objeto desaparece junto con la fila D1), aislamiento negativo entre dos usuarios en ambos recursos, importación con errores por fila, reimportación idéntica sin duplicar, exportación CSV con nota maliciosa neutralizada y JSON completo con archivados incluidos, redirección de onboarding y persistencia de "saltar". Se detectó y corrigió en vivo un fallo real: la validación de fecha del importador aceptaba `2026-02-30` (solo comprobaba la forma, no que fuera una fecha de calendario real).
- **No se declara 100% cerrada**: sin importación/exportación XLSX, idempotencia de importación de mejor esfuerzo (no un índice único transaccional), documentos sin antivirus, PWA no implementada (ni manifest ni service worker), sin edición de objetivo desde la UI, sin navegación por carpeta de documentos, sin verificación visual en navegador real, bucket R2 real no creado en Cloudflare, migraciones sin aplicar en remoto. Todo en `docs/known-issues.md`.

## Fase 7 — IA (2026-12-12)

Detalle completo, decisiones y verificación E2E en `docs/adr/0021-fase7-ia.md`. Resumen:

- Extracción de documentos con evidencia e incertidumbre, y asistente web con propuestas estructuradas: ninguno de los dos escribe nunca directamente en `movements`; ambos exigen confirmación explícita, revalidada por el servidor con el mismo esquema que el alta manual. Esta revalidación es también la defensa frente a una instrucción incrustada en un documento o un mensaje: como mucho produce un campo propuesto más pendiente de revisión, nunca una acción ejecutada, y el esquema de movimiento no tiene ningún campo de destinatario externo al que una inyección pudiera apuntar.
- Proveedor de IA intercambiable mediante una interfaz pequeña (`packages/ai`, 12 tests), implementado por ahora solo con un proveedor local determinista sin red ni coste real (`MockAIProvider`) — **no hay ningún proveedor de IA real contratado**. Activarlo requiere que el propietario decida cuál, verifique su tratamiento/retención/entrenamiento y dé autorización explícita; mientras tanto el módulo permanece desactivado por defecto (`ai_settings.enabled = false`), mismo patrón ya usado para Google OAuth en la Fase 2.
- Interruptores globales y corte de gasto mensual configurable (nunca por cuota individual), nuevas tablas D1 (migración `0008`, aplicada en local, no en remoto) y endpoints `/api/v1/ai/*` con aislamiento por usuario.
- Página nueva `/app/assistant` y un botón de extracción añadido a `/app/documents`, en los 7 idiomas.
- Verificado: typecheck/build Docker en verde, 134 tests en todo el monorepo, E2E real con dos cuentas cubriendo: módulo apagado por defecto sin credencial, activación manual con confirmación/doble-confirmación, corte de gasto real (presupuesto de 1 céntimo bloqueando la segunda llamada), fallo de proveedor simulado sin filas a medias, extracción de alta/baja confianza según el contenido real disponible, deduplicación por reextracción, un documento con instrucción imperativa incrustada extraído solo como dato citado sin ejecutar nada, y aislamiento negativo entre dos usuarios en documentos/extracciones/propuestas.
- **No se declara 100% cerrada**: sin proveedor de IA real, sin OCR/lectura real de PDF o imagen (solo texto plano), asistente sin memoria de conversación, sin panel de administración para los interruptores, sin verificación visual en navegador real, migración sin aplicar en remoto. Todo en `docs/known-issues.md`.

## Fase 8 — Colaboradores (2026-12-12)

Detalle completo, decisiones y verificación E2E en `docs/adr/0022-fase8-colaboradores.md`. Resumen:

- Colaboradores externos (seguros, financiación, inversión, jurídico, fiscal, mantenimiento, inmobiliario, alquiler) gestionados internamente: ningún proveedor tiene cuenta ni portal propio, y solo el rol `owner` puede crearlos, activarlos o cambiar el estado de una solicitud. **Ningún colaborador real existe en ningún entorno** — la única fila usada para verificar esta fase vive solo en la base de datos local.
- Visibilidad contextual sin ranking por comisión: la consulta y la función pura que deciden qué colaboradores mostrar (`packages/collaborators`, 16 tests) nunca leen `collaboratorAgreements`; el único orden es `displayOrder` fijado a mano.
- Solicitud interna voluntaria con minimización real: el usuario elige qué campos compartir de una whitelist fija, y lo compartido queda como una copia fija tomada en ese instante, nunca un enlace vivo al activo/pasivo — borrarlo o editarlo después no cambia lo ya compartido, y el colaborador no obtiene ningún acceso permanente al patrimonio.
- Seguimiento de estado como máquina de un solo sentido (`solicitado→contactado→oferta→contratado|rechazado`), sin saltos de paso ni cambios tras un estado terminal; la comisión solo se registra junto con `contratado`, nunca calculada por el sistema.
- Acuerdos comerciales (`collaboratorAgreements`) solo registran lo ya negociado por el propietario fuera del sistema; ningún endpoint calcula ni sugiere una comisión.
- Atribución transparente: un código de captación por colaborador, capturado una sola vez en `users.referred_by_collaborator_code` si el registro lo incluía.
- Página nueva `/app/collaborators` en los 7 idiomas, con enlace añadido a las 8 páginas de la app.
- Verificado: `astro check` y 150 tests del monorepo en verde, E2E real con dos cuentas cubriendo: colaborador invisible hasta activarlo, regla contextual visible/invisible según el tipo de activo, solicitud rechazada por campos vacíos/fuera de whitelist/sin activo-pasivo enlazado (bug detectado y corregido en la propia verificación), snapshot de datos compartidos exacto, aislamiento entre usuarios, máquina de estados completa con rechazo de salto de paso y de cambio tras estado terminal, y atribución de captación de extremo a extremo.
- **No se declara 100% cerrada**: sin colaborador/acuerdo/código real, sin panel de administración dedicado (gestión por API/D1 directo), página de usuario sin filtrar por activo/pasivo concreto, sin seguimiento de clics de atribución, sin verificación visual en navegador real, migración sin aplicar en remoto. Todo en `docs/known-issues.md`.

## Fase 9 — Administración y lanzamiento (2026-12-12)

Detalle completo, decisiones y verificación E2E en `docs/adr/0023-fase9-administracion-lanzamiento.md`. Resumen:

- CSRF compartido (`isSameOrigin`) aplicado también a `apps/web`, no solo a `apps/admin` como hasta ahora.
- Baja de cuenta con recuperación de 30 días, reactivación automática al reiniciar sesión dentro del plazo, borrado definitivo inmediato ("opción anticipada") y purga perezosa tras la ventana — sin cron nuevo, mismo criterio que `rate_limit_events`.
- Auditoría genérica de la aplicación (`audit_log`), conectada a cuentas, feature flags, `ai_settings` y toda la administración de colaboradores de la Fase 8.
- Feature flags global/usuario (sin "grupo": no existe ese concepto todavía en la aplicación).
- `GET`/`PATCH /api/v1/admin/ai-settings` cierra el hueco de administración que dejó abierto la Fase 7.
- PWA instalable: manifest, iconos reales rasterizados del logotipo existente, y un service worker que nunca cachea nada de `/app` ni `/api`.
- **No se abre el registro público**: el criterio de salida de esta fase lo exige como autorización expresa del propietario, no asumible de un "continúa" genérico — igual que el proveedor de IA real (Fase 7) o un colaborador real (Fase 8).
- Verificado: `astro check` en verde en `apps/web` y `apps/admin`, 154 tests del monorepo en verde, `astro build` confirma los archivos de la PWA en `dist/client/`, y E2E real cubriendo CSRF, baja/reactivación/purga de cuenta, feature flags, administración de IA y auditoría.
- **No se declara 100% cerrada**: sin autorización para abrir registro público, sin prueba de restauración de backup remoto, sin revisión legal profesional ni auditoría de seguridad externa, purga de cuenta perezosa no garantizada por reloj. Todo en `docs/known-issues.md`. (Cloudflare Access para `apps/admin` ya está configurado en producción desde la fase 6 — no era un pendiente real; corregido tras un error de documentación.)

## Panel visual de administración + migraciones remotas al día (2026-12-12)

Construidas `/ai-settings`, `/feature-flags` y `/audit-log` en `apps/admin`, sobre las tablas de la fase 9 — cierra el hueco "sin panel visual de administración". Protegidas por el Cloudflare Access real ya configurado en producción. `astro check`/`astro build` en verde.

**Hallazgo crítico corregido con autorización explícita:** la base D1 remota solo tenía aplicada la migración `0002` — llevaba desde la fase 2 sin `0003`–`0010` (prácticamente todas las tablas de las fases 2 a 9), aunque `apps/web` se despliega automáticamente en cada push a `main`. Las 8 migraciones pendientes eran puramente aditivas (`CREATE TABLE`/`CREATE INDEX`/`ALTER TABLE ADD` columna); se aplicaron todas en remoto con autorización explícita del propietario. Todas las entradas "migración sin aplicar en remoto" de fases anteriores en `docs/known-issues.md` quedan cerradas por este mismo trabajo.

**Desplegado a producción con autorización explícita:** `git push` de los commits de las fases 1–4, 6–9 (fase 5 saltada) y `wrangler deploy` de `apps/admin`. Verificado con `curl` real: `https://admin.inverdocs.com/{ai-settings,feature-flags,audit-log}` devuelven `302` al login de Cloudflare Access, igual que el resto del panel.

## Siguiente acción
El plan maestro (fases 1–4, 6–9) está construido, probado, documentado y ahora desplegado con una base de datos remota consistente. Lo que queda para un lanzamiento real sigue siendo decisión o recurso exclusivo del propietario: autorización expresa de registro público, un proveedor de IA real, una prueba real de restauración de backup, y revisión legal y de seguridad profesionales. Verificación visual en navegador real (entrando con la identidad real del propietario) sigue pendiente porque esta sesión no tiene esa identidad.

Actualizar este archivo con fecha, fase, commits, pruebas reales, resultados, bloqueos y siguiente acción. No registrar secretos ni datos personales.
