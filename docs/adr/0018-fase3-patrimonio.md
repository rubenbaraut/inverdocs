# ADR 0018 — Fase 3: motor de patrimonio

## Contexto

`docs/plan-inverdocs/fases/03-patrimonio.md` pide extraer el módulo de
patrimonio de Invertools (`~/dev/flat-profitabillity`) y adaptar su
persistencia a D1, implementando activos/pasivos, porcentajes de
titularidad, EUR, histórico híbrido, movimientos, gráficas, dashboard
configurable y modo privacidad, con paridad funcional demostrada por
fixtures sintéticos y pruebas de transferencias, aportaciones, deuda,
titularidad, histórico, redondeo y aislamiento (ver `PROGRESO.md`,
hallazgos de la Fase 0).

## El modelo de Invertools no es apto para reutilización directa

Invertools persiste el patrimonio como un **snapshot JSON por fecha**
(`net_worth_snapshots.data`: un blob `{ assets: [...], liabilities: [...] }`
sin tipado relacional, sin titularidad por activo — solo un selector de
categoría libre), y no tiene ninguna tabla de movimientos: todo el cálculo
de patrimonio neto se hace en el cliente (React) a partir del snapshot más
reciente.

Esto no cumple los requisitos explícitos del mandato (DECISIONES.md bloque 2):
titularidad por activo/pasivo, evitar doble cómputo de deuda y valor,
movimientos completos (transferencias, aportaciones, amortización vs.
interés), histórico auditable. Se reutiliza el modelo **conceptual**
(categorías de activo/pasivo, captura periódica, modo privacidad, donut de
distribución) pero el esquema de datos es nuevo, relacional, sobre D1.

## Decisiones de esquema

- **Entidades persistentes, no un blob por fecha.** `assets` y
  `liabilities` son filas estables con un `id` propio; cada movimiento o
  valoración referencia ese `id`. Esto permite un histórico real por activo
  y evita que renombrar/editar un activo duplique entradas.
- **Céntimos enteros, nunca `number` en euros.** Todo importe es un entero
  de céntimos (`*_cents`). `packages/wealth/src/money.ts` centraliza el
  único punto de redondeo (half-up determinista) para aplicar titularidad.
- **Titularidad en milésimas (0–1000), no en float.** Evita el error de
  redondeo de porcentajes con decimales (p.ej. 33,3 % repetido). Activo y
  pasivo prorratean su propia titularidad de forma independiente — un
  inmueble al 50 % con una hipoteca también al 50 % no duplica ni anula el
  cómputo de deuda (ver `packages/wealth/src/net-worth.test.ts`).
- **Histórico híbrido por filas de solo-inserción.** `asset_valuations` y
  `liability_valuations` nunca se actualizan ni se borran: una "edición
  retroactiva" es una fila nueva con `asOfDate` anterior a `enteredAt`. La
  propia tabla es la auditoría — no se necesita una tabla de log aparte.
  `packages/wealth/src/history.ts` resuelve "valor a fecha X" como la
  valoración con mayor `asOfDate` ≤ X, y entre empates en `asOfDate` gana la
  de mayor `enteredAt` (la corrección más reciente).
- **Movimientos con tipos que distinguen cashflow real de capital propio.**
  `transfer`, `contribution` y `withdrawal` nunca se suman como
  ingreso/gasto (DECISIONES.md bloque 2 lo exige explícitamente).
  `mortgage_payment` separa `principalCents` (amortización, reduce deuda,
  no es gasto) de `interestCents` (sí es gasto); la validación
  (`createMovementSchema` en `packages/validation/src/wealth.ts`) rechaza
  cualquier envío donde `principal + interest != amount`.
- **"Archivar", nunca borrar.** Los endpoints `DELETE` de activos/pasivos
  solo marcan `archivedAt`: el histórico de valoraciones y los movimientos
  ligados se conservan, y desaparecen del patrimonio actual.

## Cálculos aislados en un paquete puro, sin Workers ni D1

`packages/wealth` (`money.ts`, `history.ts`, `net-worth.ts`, `cashflow.ts`)
no importa Drizzle ni `cloudflare:workers`: son funciones puras sobre tipos
planos, testeadas con Vitest sin mocks de infraestructura. Las rutas API
(`apps/web/src/pages/api/v1/wealth/**`) son las únicas que tocan D1 y
alimentan esas funciones con filas ya resueltas. Esto permite probar la
aritmética (redondeo, titularidad, clasificación de movimientos) sin
depender de Docker/D1, y sí depender de ellos solo para las pruebas E2E de
aislamiento.

## Gráficas sin React ni librería nueva

El stack de InverDocs no tiene React (Invertools usa ApexCharts vía React).
En vez de añadir una dependencia de gráficos, `apps/web/src/lib/donut.ts`
genera un anillo SVG apilando `<circle>` con `stroke-dasharray` — la técnica
estándar para un donut sin arcos ni canvas, renderizado en servidor (Astro),
sin JavaScript de cliente para dibujarlo.

## Simplificaciones conscientes (documentadas, no complejidad por anticipación)

- **Sin movimientos recurrentes ni generación automática.** Cada movimiento
  se registra manualmente; las plantillas de recurrencia y la generación
  automática de eventos pertenecen al calendario (Fase 4,
  `fases/04-calendario.md`), que todavía no se ha construido.
- **Sin importación CSV/Excel/JSON.** Pertenece a Documentación e IA
  (DECISIONES.md bloque 5, Fase 6/7), no a esta fase.
- **Dashboard configurable mínimo.** Se implementa el modo privacidad
  (oculta importes, persistido por usuario en `dashboard_preferences`) y los
  widgets de distribución están siempre visibles — no hay aún
  reordenación/ocultación de widgets individual. El esquema
  (`widgetsJson`) ya tiene el campo preparado para cuando se necesite, pero
  no se ha construido la UI de reordenación sin un caso de uso real todavía
  (hay un solo usuario, el propietario).
- **Sin motor de rentabilidad por período en el dashboard.** La función
  `computeReturn` existe y está probada (descuenta aportaciones de la
  ganancia), pero no hay todavía una pantalla que la invoque sobre un rango
  de fechas — se añadirá cuando el calendario (Fase 4) aporte el contexto
  temporal (1/3/6/12 meses) que pide DECISIONES.md bloque 3.
- **Sin UI de edición de movimientos ni de activos existentes** (solo
  crear y archivar): editar nombre/titularidad de un activo ya es posible
  por API (`PATCH /api/v1/wealth/assets/:id`) pero no tiene formulario en la
  página todavía.

## Verificación realizada

- `pnpm run typecheck` (0 errores, `apps/web` + `apps/admin`).
- `pnpm run test`: 28 tests nuevos en `packages/wealth` (redondeo,
  titularidad y doble cómputo, histórico híbrido/retroactivo,
  clasificación de movimientos, rentabilidad) + toda la suite previa en
  verde.
- `pnpm run build:docker`: build completo en verde, 112 páginas estáticas
  (las páginas `/app/*` son SSR, no estáticas, como ya ocurría con
  `/app/security`).
- Migración `0004_big_penance.sql` generada y aplicada en D1 **local**
  (no en remoto).
- E2E real por `curl` contra `astro dev` en Docker con D1/KV locales:
  - Creación de activo con titularidad al 50 % + pasivo vinculado también
    al 50 %: el patrimonio neto resultante prorratea cada uno por separado
    (sin doble cómputo), confirmado contra el cálculo esperado a mano.
  - Movimiento `transfer` sin `transferToAssetId`: rechazado por
    validación. Con ambos extremos: aceptado.
  - Movimiento `mortgage_payment` con `principal + interest != amount`:
    rechazado. Con el split correcto: aceptado.
  - Valoración retroactiva (fecha anterior a la más reciente): aceptada sin
    alterar el valor "actual" (que sigue siendo el de la fecha más
    reciente).
  - Aislamiento negativo: el usuario B recibe `404` al intentar `PATCH` o
    añadir una valoración sobre un activo del usuario A; `400
    liability_not_found` al intentar registrar un movimiento contra un
    pasivo del usuario A; su propio listado de activos permanece vacío.
  - Acceso sin sesión a `/api/v1/wealth/dashboard` y a
    `/app/{assets,liabilities,movements}`: `401` / redirección a `/login`
    respectivamente.
  - Modo privacidad: se persiste por usuario y se refleja en el HTML
    servido en la siguiente carga de página.
  - Archivar un activo lo retira del patrimonio neto en el siguiente
    cálculo, sin borrar su histórico de valoraciones.

## Riesgos y pendientes (ver `docs/known-issues.md`)

- No hay todavía revisión visual en navegador real (solo verificación por
  HTML servido + captura de la estructura, consistente con el resto del
  proyecto en esta fase sin macOS/workerd local).
- No hay edición de movimientos ya creados ni de valoraciones concretas
  (solo alta y archivado).
- El dashboard no distingue aún cashflow/rentabilidad por período — solo
  patrimonio neto a fecha actual.
