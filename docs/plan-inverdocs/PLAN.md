# Plan de ejecución
Leer PROMPT-MAESTRO.md y DECISIONES.md. Cada fase tiene criterios de salida; mantener PROGRESO.md. La seguridad y los tests son transversales. No esperar al final para implementarlos. La landing precede a la aplicación privada; el hito de uso personal es la fase 5. Las fases restantes siguen después sin retrasar ese hito. No publicar páginas o botones que prometan funciones aún no disponibles.

| Fase | Entrega | Archivo |
|---|---|---|
| 0 | Auditoría | fases/00-auditoria.md |
| 1 | Landing y demo | fases/01-landing.md |
| 2 | Autenticación | fases/02-auth.md |
| 3 | Patrimonio | fases/03-patrimonio.md |
| 4 | Calendario | fases/04-calendario.md |
| 5 | Migración personal | fases/05-migracion.md |
| 6 | Objetivos y documentos | fases/06-documentos.md |
| 7 | IA | fases/07-ia.md |
| 8 | Colaboradores | fases/08-colaboradores.md |
| 9 | Administración y apertura | fases/09-lanzamiento.md |

## Gates comunes
Build, lint, typecheck, pruebas relevantes, revisión de seguridad y cambios de esquema, smoke test en staging, regresión visual cuando corresponda, traducciones completas de las pantallas entregadas, rollback documentado. Antes de producción ejecutar suite completa y comprobar autorización inicial y destino. No ocultar fallos ni usar mocks como prueba de integración real. Si falta una credencial, mantener módulo desactivado y documentar bloqueo. El lanzamiento público exige revisión legal, seguridad y aprobación expresa de apertura, aunque los despliegues técnicos sean automáticos.
