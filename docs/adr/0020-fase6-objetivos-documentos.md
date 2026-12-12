# ADR 0020 — Fase 6 del plan maestro: objetivos, documentos, onboarding e importación/exportación

- Estado: aceptado
- Fecha: 2026-12-12

## Contexto

`docs/plan-inverdocs/fases/06-documentos.md` pide: objetivos financieros con
simulaciones basadas en hipótesis explícitas (no inventadas); onboarding
guiado y saltable; documentos privados en R2 con metadatos en D1; importación
y exportación en CSV/XLSX/JSON; PWA sin caché privada. La Fase 5 (migración
de datos reales de Invertools) quedó explícitamente saltada por decisión del
propietario — ver `docs/known-issues.md` — y no se retoma aquí.

## Decisiones

**`startCents` fijado al crear el objetivo, nunca recalculado.** Es el valor
real de la métrica (patrimonio neto, deuda total o manual) en el momento de
creación. El progreso se mide siempre como avance desde esa línea base, no
desde cero ni desde una meta arbitraria.

**`metric` como enumeración explícita (`net_worth` | `total_debt` |
`manual`), nunca una fórmula de "libertad financiera" inventada.** Las dos
primeras se resuelven en vivo contra `packages/wealth` (los mismos activos y
pasivos que alimentan el dashboard); `manual` exige que el propio usuario
escriba su progreso. Esto evita inventar un ratio tipo "25x gasto anual" que
el propietario no ha pedido ni confirmado.

**`projectMonthsToGoal` por defecto con crecimiento 0, nunca un retorno de
mercado asumido.** `monthlyContributionCents` y `monthlyGrowthPermille` son
siempre hipótesis explícitas que el usuario introduce; si no las introduce,
la proyección es una simple progresión lineal por aportación, o `null` si no
hay aportación con la que proyectar — nunca un número inventado con una tasa
de rentabilidad que no se ha pactado.

**Documentos: metadatos en D1, bytes en R2, eliminación siempre coherente.**
`documents.r2Key` es la única referencia entre ambos; `DELETE
/api/v1/documents/[id]` borra primero la fila D1 (ya aislada por `userId`,
así que una condición de carrera nunca deja una referencia visible a datos de
otro) y después el objeto R2, nunca al revés — si el borrado R2 fallara tras
el D1, quedaría un objeto huérfano invisible para cualquier usuario, un fallo
mucho más seguro que una fila D1 que apunta a un objeto ya borrado.

**Subida: tipo de contenido y tamaño se validan contra `ALLOWED_DOCUMENT_MIME_TYPES`/`MAX_DOCUMENT_SIZE_BYTES` (15 MB) antes de tocar R2**, y la
propiedad de cualquier `assetId`/`liabilityId` enlazado se verifica contra la
sesión antes de aceptar la subida — nunca se confía en un id que el cliente
afirma que es suyo. No hay antivirus ni escaneo de contenido (ver
`docs/known-issues.md`): la única defensa es la lista blanca de tipo MIME y
el tamaño máximo.

**Clave R2 con prefijo `users/{userId}/documents/{id}`:** aunque el acceso ya
pasa siempre por sesión + comprobación `userId` en D1, el prefijo hace
imposible una colisión de claves entre usuarios y deja trazable a quién
pertenece cada objeto si se inspecciona el bucket directamente.

**Importación CSV restringida a `income`/`expense`/`contribution`/`withdrawal`.**
`transfer` y `mortgage_payment` necesitan campos adicionales (cuenta de
destino, o el split amortización/interés que `packages/wealth` exige que sume
el importe total) que un CSV plano de una sola columna de importe no puede
expresar con garantías; permitirlos habría creado movimientos inválidos para
el motor de patrimonio. Esos dos tipos se introducen desde el formulario de
movimientos, no desde el importador.

**Idempotencia de importación mediante un hash de contenido (`movements.importHash`), no un ticket de importación ni una transacción con
`ON CONFLICT`.** El hash se deriva de `userId` + fecha + tipo + importe +
categoría + nota; reimportar el mismo CSV para el mismo usuario reproduce los
mismos hashes, así que las filas ya presentes se detectan con un `SELECT`
antes de cada `INSERT` y se cuentan como `skippedDuplicates` en vez de
duplicarse. Es una idempotencia de mejor esfuerzo (sin índice único que la
haga atómica a nivel de base de datos): suficiente para la importación manual
de un usuario único que esta fase cubre, documentado como simplificación.

**Errores de importación por fila, nunca abortando el archivo entero.**
`parseMovementsCsv` devuelve `{ rows, errors }`: una fecha imposible
(`2026-02-30`) o un tipo no admitido no impiden importar el resto de filas
válidas del mismo CSV.

**Protección frente a CSV injection en la exportación (DECISIONES.md bloque
5).** Cualquier celda que empiece por `=`, `+`, `-`, `@` o tabulador se
antepone con un apóstrofo antes de escribirla, igual que hace Google Sheets
al exportar — una fórmula maliciosa guardada como nota de un movimiento
(`=cmd|'/c calc'!A1`) no se ejecuta al abrir el CSV en Excel/Sheets. La
importación revierte ese apóstrofo de guarda al reconocer su propio formato,
para no guardarlo como parte del dato.

**Exportación JSON completa, archivados incluidos.** El endpoint de
exportación trae activos, pasivos (con todo su histórico de valoraciones),
movimientos y objetivos del usuario sin filtrar por `archivedAt`: archivar no
es borrar, así que una copia de seguridad fiel debe conservarlo.

**Onboarding como registro de estado explícito (`onboarding_state`), no una
cookie ni un flag en sesión.** Se muestra una sola vez en el primer acceso al
dashboard, y solo mientras ni `completedAt` ni `skippedAt` tengan valor;
ambas acciones son indistinguibles a efectos de "no volver a mostrarlo": la
fase pide que sea saltable sin fricción, no que el usuario tenga que
completarlo para dejar de verlo.

## Verificación

- 15 pruebas unitarias de `packages/goals` (progreso y proyección), sin
  dependencias de Drizzle/Workers.
- `astro check` y `astro build` limpios sobre las 3 páginas nuevas
  (`goals`, `documents`, `onboarding`) y la sección añadida al dashboard.
- E2E en vivo contra `astro dev` con D1/R2 locales (Docker):
  - Alta de objetivo `manual` con aportación mensual → progreso y meses
    proyectados calculados correctamente contra los valores introducidos.
  - Alta de objetivo `net_worth` sin activos reales → progreso y valor
    actual en 0, nunca un número inventado.
  - Archivado de objetivo → desaparece del listado; patch/delete de un
    objetivo ajeno → `404`.
  - Subida de un PDF válido → descarga byte a byte idéntica al original.
  - Subida de un `.exe` → rechazada (`unsupported_type`) antes de tocar R2.
  - Aislamiento cruzado: el usuario 2 no ve, descarga ni borra el documento
    ni el objetivo del usuario 1 (`404`/lista vacía).
  - Borrado de documento → `404` posterior en D1 y en el objeto R2
    (comprobado directamente con `wrangler r2 object get --local`): ninguno
    sobrevive al otro.
  - Importación de un CSV con 4 filas (una fecha imposible, un tipo no
    admitido) → 2 importadas, 2 errores por fila reportados individualmente.
  - Reimportación exacta del mismo CSV → 0 nuevas, 2 `skippedDuplicates`.
  - Exportación CSV de ese movimiento con nota `=cmd|'/c calc'!A1` → sale
    como `'=cmd|'/c calc'!A1` (neutralizada).
  - Exportación JSON completa → incluye el objetivo archivado.
  - Dashboard sin `onboarding_state` → redirige a `/app/onboarding`;
    `POST /api/v1/onboarding {action:"skip"}` → el dashboard deja de
    redirigir.

Durante la verificación se detectó y corrigió un fallo real: la validación
de fecha del importador solo comprobaba la forma (`\d{4}-\d{2}-\d{2}`), no
que fuera una fecha de calendario real, así que `2026-02-30` se aceptaba e
insertaba. Corregido construyendo la fecha con `Date.UTC` y comprobando que
año/mes/día sobrevivan al redondeo.

## Simplificaciones conscientes (ver `docs/known-issues.md`)

- Sin importación/exportación XLSX (solo CSV y JSON).
- Idempotencia de importación por hash con `SELECT` previo, no un índice
  único transaccional: correcta para uso de un solo usuario sin
  concurrencia, no para importaciones paralelas del mismo archivo.
- Sin antivirus ni escaneo de contenido de documentos: solo lista blanca de
  tipo MIME y tamaño máximo.
- PWA no implementada en esta fase: no existe `manifest.json` ni service
  worker en el proyecto. Queda pendiente para una fase posterior; cuando se
  añada, el requisito ya decidido es que no cachee ninguna página ni
  respuesta autenticada del área privada.
- Fase 5 (migración de datos reales) sigue explícitamente saltada.
