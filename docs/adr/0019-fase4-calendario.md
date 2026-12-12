# ADR 0019 — Fase 4 del plan maestro: calendario patrimonial

- Estado: aceptado
- Fecha: 2026-12-12

## Contexto

`docs/plan-inverdocs/fases/04-calendario.md` y `DECISIONES.md` bloque 3 piden
un calendario global y por activo/pasivo con: vistas mensual, semanal, anual,
agenda y timeline; creación manual, automática y sugerencias inteligentes
editables; recurrencias configurables con excepciones y edición de una
ocurrencia o de la serie; nueve estados operativos separando certeza de
fecha/importe del estado y derivando "vencido"; generación de eventos según
datos reales (alquiler, IBI, hipoteca, seguros, aportaciones...); plantillas
oficiales por país (España primero); previsiones 1/3/6/12 meses vs real sin
contar transferencias dos veces; confirmación explícita para convertir un
evento en movimiento con conciliación y unicidad transaccional; recordatorios
internos y por email con zona horaria, reintentos y deduplicación.

Invertools (`~/dev/flat-profitabillity`) no tiene ningún concepto de
calendario: no hay nada que extraer o adaptar de ahí para esta fase.

## Decisiones

**Series + ocurrencias materializadas, no un único patrón de recurrencia
evaluado al vuelo.** `calendar_series` guarda la regla (fecha de inicio,
frecuencia, intervalo, fin); `calendar_occurrences` tiene una fila por fecha
materializada, con su propio estado, importe (puede sobrescribir el de la
serie) y, si procede, el `movement_id` que la confirmó. Esto permite que cada
ocurrencia tenga su propio ciclo de vida (previsto → confirmado → completado,
o pospuesto, o cancelado) sin reinterpretar la regla en cada lectura, y que
"editar una ocurrencia" y "editar la serie" sean operaciones claramente
distintas, tal y como pide la fase.

**Recálculo siempre desde el ancla, nunca desde la ocurrencia anterior.**
`packages/calendar/src/dates.ts` calcula cada ocurrencia mensual/anual sumando
`n` meses/años a la fecha de inicio original, recortando el día al último del
mes si no existe (31 de enero → 28/29 de febrero). Si se recalculara desde la
ocurrencia anterior, el recorte de un mes corto se arrastraría a los
siguientes (31→28→28→28...), un error clásico de las implementaciones de
recurrencia naive. Verificado con tests de fin de mes y de 29 de febrero en
años bisiestos/no bisiestos.

**Regeneración protege histórico, excepciones y estados terminales.**
`planRegeneration` (packages/calendar/src/recurrence.ts) decide, al editar la
regla de una serie, qué ocurrencias futuras "normales" se sustituyen por las
de la regla nueva, sin tocar: ocurrencias pasadas, completadas, canceladas o
editadas individualmente (excepción). Esto cumple literalmente "actualizar
ocurrencias futuras sin alterar histórico ni duplicar". Verificado en vivo:
tras posponer una ocurrencia futura y luego cambiar el importe de la serie, la
ocurrencia pospuesta conservó su fecha/importe originales y no se duplicó.

**"Vencido" se deriva en lectura, no se reescribe por un job.**
`effectiveStatus` compara la fecha de la ocurrencia con "hoy": si el estado
guardado es uno de los no-terminales (previsto/confirmado/pendiente) y la
fecha ya pasó, se muestra como vencido sin necesidad de un cron que recorra
todas las filas cada medianoche. Los estados que son una decisión manual del
usuario (completado, cancelado, en_curso, pospuesto, o un vencido guardado
explícitamente por un resumen) nunca se sobrescriben. Esto separa la certeza
operativa del estado guardado, tal y como pide la fase.

**`cashflowKind` explícito en la serie, no derivado de la categoría.** Se
consideró inferir si un evento es ingreso/gasto/aportación a partir de su
`category` (alquiler → ingreso, IBI → gasto...), pero categorías como
"mantenimiento" o "libre" no tienen un signo único y asumirlo sería inventar
una regla no verificada. En su lugar, la serie declara su propio
`cashflowKind` ('income' | 'expense' | 'contribution' | 'none'), usado tanto
para la previsión como para el tipo de movimiento por defecto al confirmar.

**Confirmación con unicidad transaccional real, respetando la FK.** La
primera versión reclamaba la ocurrencia (`UPDATE ... WHERE movement_id IS
NULL`) antes de crear el movimiento, pensando en evitar un movimiento huérfano
si la petición perdía una carrera. Esto falló en vivo con
`FOREIGN KEY constraint failed`: `calendar_occurrences.movement_id` referencia
`movements.id`, así que el movimiento debe existir primero. La versión final
inserta el movimiento, reclama la ocurrencia con una condición atómica
(`movement_id IS NULL`) y, si pierde la carrera, borra el movimiento que
acababa de insertar — así nunca queda un movimiento sin ocurrencia que lo
originó, y como mucho una de dos peticiones concurrentes gana. El índice único
sobre `movement_id` impide además que la misma ocurrencia quede conciliada dos
veces.

**Sugerencias automáticas basadas solo en datos propios del usuario, sin
plantillas legales/fiscales inventadas.** La fase pide "generar eventos según
datos reales" y "plantillas por país... no inventar obligaciones ni asumir
que idioma implica jurisdicción". Construir una tabla real de plazos de IBI,
impuestos o renovaciones de seguro por municipio requeriría fuentes oficiales
verificadas que esta sesión no puede investigar ni confirmar sin inventar
datos (prohibido por CLAUDE.md). Se implementó en su lugar el mecanismo de
sugerencia (editable, con `templateKey` y `source: 'suggested'` para
trazabilidad) limitado a lo que sí es un dato propio verificable: una cuota
periódica por cada hipoteca/préstamo activo sin serie ya enlazada, con el
importe que el propio usuario introduce. La librería real de plantillas
oficiales por país queda pendiente (ver `docs/known-issues.md`).

**D1 limita a 100 variables ligadas por sentencia: inserciones en lotes.**
Una serie "never" con recurrencia diaria/semanal genera fácilmente más de 100
variables en un único `INSERT ... VALUES` multifila (8 columnas ligadas ×
filas). Se detectó en vivo al crear una hipoteca mensual a 35 meses (280
variables). `apps/web/src/lib/calendar.ts` trocea las inserciones y borrados
de ocurrencias en lotes de 12/50 filas.

**Vistas mes/semana/año como resúmenes de solo lectura; agenda/timeline con
todas las acciones.** Construir una cuadrícula mensual totalmente interactiva
(arrastrar para mover, editar inline) con el tiempo disponible habría sacrificado
la profundidad de la lógica de negocio (recurrencia, excepciones, previsión,
confirmación). Se priorizó esa lógica: mes/semana/año muestran recuentos por
día y enlazan a la agenda filtrada; agenda y timeline muestran el listado
completo con filtros, confirmación, cancelación y el formulario de creación.
Documentado como simplificación consciente.

**Recordatorios: job disparable manualmente por el usuario de la sesión, no
un Cron Trigger real.** Desplegar un Cron Trigger a Cloudflare requiere
autorización explícita de despliegue remoto (CLAUDE.md). Se implementó toda
la lógica real (zona horaria del usuario vía `Intl.DateTimeFormat`,
anticipación configurable, deduplicación por índice único
`(userId, kind, occurrenceId, scheduledFor)`, reintentos hasta 3 intentos) en
un endpoint `POST /api/v1/calendar/reminders/run` que procesa los
recordatorios del usuario autenticado. La misma lógica serviría sin cambios
para un job nocturno sobre todos los usuarios; solo cambiaría el disparador.

## Verificación

- `pnpm --filter @inverdocs/calendar test`: 37 tests (fin de mes, 29 de
  febrero, planRegeneration con histórico/excepciones/cancelación,
  `effectiveStatus`, previsión con transferencias/aportaciones excluidas y
  cuota de hipoteca solo por interés, deduplicación de lunes/día 1 y
  reintentos).
- `pnpm -r run test`: 95 tests en todo el monorepo (28 wealth + 37 calendar +
  11 auth + 15 validation + 4 web), todos en verde.
- `astro check` (apps/web): 0 errores, 86 archivos, incluidas las 7
  traducciones del diccionario `calendar`.
- `astro build` (Docker): 112+ páginas generadas sin error.
- Migración `0005_petite_falcon.sql` generada con Drizzle Kit y aplicada solo
  en local (`wrangler d1 migrations apply inverdocs --local`); NO aplicada a
  D1 remoto.
- E2E en vivo contra `astro dev` con D1/KV locales, dos cuentas
  (`calendar-user-1/2@example.com`):
  - Sugerencia automática de cuota de hipoteca generada a partir de un pasivo
    real del usuario; aceptada con fecha de inicio 31 de enero → ocurrencias
    verificadas en D1 con el recorte de fin de mes correcto mes a mes,
    incluido 2028-02-29 (bisiesto).
  - Confirmación de una ocurrencia con split de hipoteca incorrecto → 400;
    con split correcto → 200 y movimiento `mortgage_payment` creado con
    `principalCents`/`interestCents` correctos; segunda confirmación → 409
    `already_confirmed` sin movimiento huérfano.
  - Edición individual de una ocurrencia (posponer fecha y estado) seguida de
    una edición de la serie (importe): la ocurrencia pospuesta conservó su
    fecha/importe/estado, las demás ocurrencias futuras tomaron el importe
    nuevo, ninguna se duplicó.
  - Previsión 1/3/6/12 meses verificada a mano contra las ocurrencias
    materializadas (80.000€ × 1/3/6/12 según la ventana).
  - Filtro por categoría sobre el listado de ocurrencias.
  - Cancelación de la serie: ocurrencias futuras abiertas → `cancelado`; la
    ya completada (con movimiento real) y las pasadas, sin tocar.
  - Aislamiento cruzado: usuario 2 no puede editar, cancelar, confirmar ni ver
    la serie/ocurrencias del usuario 1 (`404`/lista vacía); acceso sin sesión
    → `401`/`302`.
  - Recordatorio de ocurrencia el mismo día (anticipación 0): primer
    `POST /reminders/run` envía (mock) y registra en `calendar_reminder_log`;
    segunda ejecución lo omite por deduplicación.
  - Las 5 vistas (`month`, `week`, `agenda`, `year`, `timeline`) y la página en
    `ca`/`en` devuelven `200`; sin sesión, `302`.

## Simplificaciones conscientes (ver `docs/known-issues.md`)

- Sin plantillas oficiales de obligaciones por país/municipio (requiere
  investigación legal real, no se inventa).
- Vistas mes/semana/año de solo lectura (recuento por día); toda la
  interacción vive en agenda/timeline.
- Recordatorios disparados manualmente por el usuario, no por un Cron
  Trigger real desplegado.
- Reintentos de envío implementados y probados por unidad
  (`shouldRetryReminder`), pero no forzados en vivo (el proveedor mock nunca
  falla).
- Sin colaboradores vinculados a eventos (pertenece al bloque 4 de
  DECISIONES.md, fuera del alcance de esta fase).
- Sin arrastrar/soltar ni edición inline en las vistas de calendario.
