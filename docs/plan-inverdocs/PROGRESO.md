# Progreso persistente

| Fase | Estado | Commit / evidencia |
|---|---|---|
| 0 — Auditoría | Hecho (2026-12-11) | ver Hallazgos verificados; sin commit de código, solo este documento |
| 1–9 | Pendiente | — |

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
1. **Decisión de producto pendiente sobre `document-share`/`tenant-management`** (ver hallazgo crítico arriba) — no bloquea el inicio de la fase 1 (landing), pero sí debería resolverse antes de la fase 6.
2. Migración de stack Next.js+Supabase → Astro+D1+Workers para cualquier lógica reutilizada de Invertools: no hay atajo, cada pieza reutilizada se reescribe, no se importa.
3. `r2_buckets` no configurado aún en `wrangler.jsonc` — necesario antes de la fase 6, no bloquea fases 1–5.
4. No se ha verificado disponibilidad de credenciales de Google OAuth ni de un proveedor de IA — se documentará como bloqueo puntual si aparece al llegar a esas fases, sin imprimir secretos.

## Siguiente acción
Iniciar fase 1 (landing y demo) según `fases/01-landing.md`, mantiendo intacta la infraestructura actual (dominio, DNS, Cloudflare, CI) y sin prometer funcionalidades todavía no construidas.

Actualizar este archivo con fecha, fase, commits, pruebas reales, resultados, bloqueos y siguiente acción. No registrar secretos ni datos personales.
