# Fase 05 — Migración personal

Leer DECISIONES.md y aplicar gates comunes de PLAN.md.

## Trabajo
Identifica cuenta origen y destino con propietario. Acceso Supabase solo lectura, alcance por usuario y relaciones; no exportar credenciales ni otros usuarios. Dry-run sin escritura productiva, staging con datos sintéticos, mapa de IDs estable, validación y backup destino. Solicita aprobación específica antes de importar datos reales. Importa de forma idempotente, compara conteos, valores, deuda, neto, histórico, movimientos y relaciones; informa discrepancias sin exponer datos en logs. Limpia temporales seguros. No borres origen.

## Criterios de salida
Autorización registrada, reconciliación sin discrepancias no explicadas, rollback probado, acceso privado y smoke test del patrimonio/calendario. Si faltan credenciales o autorización, no simules migración.

## Cierre
Actualizar PROGRESO.md con evidencia, pruebas, commit, riesgos y siguiente acción. No declarar completado si hay bloqueos.
