# ADR 0022 — Fase 8: Colaboradores

## Contexto

`docs/plan-inverdocs/fases/08-colaboradores.md` y `DECISIONES.md` bloque 4 piden: proveedores y servicios externos (seguros, financiación, inversión, jurídico, fiscal, mantenimiento, inmobiliario, alquiler), cobertura por país/región, reglas de aparición contextual, acuerdos comerciales negociados por el propietario, solicitudes internas voluntarias con consentimiento granular y minimización de datos, seguimiento de estado, comisiones y atribución transparente de captación. Explícitamente: "administración interna, sin portal de proveedor", "sin ranking por comisión", "no inventar acuerdos, proveedores o conversiones" y "mantener servicios desactivados hasta aprobación comercial y jurídica".

## Decisiones

1. **Cero colaboradores reales, activación manual por el propietario.** `collaborators.active` nace en `false`; solo un `PATCH` que únicamente el rol `owner` puede llamar lo cambia. No se ha creado ni se creará ningún colaborador real en este trabajo — la fila de prueba usada en la verificación E2E ("Seguros Demo S.L.") se creó y se mantiene solo en la base de datos local de desarrollo, nunca en remoto. Esto satisface literalmente "ningún proveedor ficticio en producción; activación solo tras aprobación" sin necesitar negociar nada real para completar la fase.

2. **Administración interna real, no un portal.** Todas las mutaciones sobre `collaborators`, `collaboratorAgreements`, `collaboratorRules`, `collaboratorAttributionCodes` y las transiciones de estado de `collaboratorRequests` exigen `role === 'owner'` (`requireOwnerSession`, nuevo helper en `apps/web/src/lib/api.ts`). El colaborador en sí no tiene cuenta, login ni API propia — coincide con "sin portal de proveedor".

3. **Sin ranking por comisión, por construcción.** El endpoint y la página que calculan qué colaboradores mostrar a un usuario (`GET /api/v1/collaborators`, `collaborators.astro`) nunca consultan `collaboratorAgreements`; el único criterio de orden es `displayOrder` (fijado a mano en `collaboratorRules`) y el nombre como desempate. La función pura `sortByDisplayOrder` (`packages/collaborators`) no recibe ningún dato de acuerdo, así que no hay ninguna ruta de código por la que una comisión más alta pueda cambiar el orden — no es solo una promesa, es una imposibilidad estructural mientras esa función siga siendo la única que ordena.

4. **Visibilidad contextual vía reglas, con "visible por defecto".** `collaboratorRules` vincula un colaborador a un `assetType`/`liabilityType` concreto (o a ninguno = sin restricción) y puede marcarse `hidden`. Un colaborador sin ninguna regla es visible en cualquier contexto (fallback deliberado: no bloquear por la ausencia de configuración todavía inexistente). La función pura `ruleMatchesContext` decide esto sin tocar la base de datos, así que es trivial de testear exhaustivamente (`packages/collaborators/src/visibility.test.ts`).

5. **Consentimiento y minimización: snapshot, nunca enlace vivo.** `collaboratorRequests.sharedFieldsJson` es una copia de los campos exactos que el usuario marcó al crear la solicitud, tomada en ese instante de `assets`/`liabilities` (`buildSharedFieldsSnapshot`). Borrar o modificar el activo después no cambia lo ya compartido, y el colaborador nunca obtiene una consulta ni un token que le permita volver a leer el patrimonio del usuario. `isMinimizedSelection` (whitelist de 6 campos, sin duplicados, sin selección vacía) impide tanto "comparto todo" como un campo fuera de la lista (p. ej. ningún identificador fiscal). El esquema de validación obliga además a enlazar la solicitud a un `assetId` o `liabilityId` real y propio del usuario — sin eso no hay nada "concreto" que compartir, coincidiendo con la redacción literal de DECISIONES.md.

6. **Seguimiento de estado como máquina de estados explícita, de un solo sentido.** `solicitado → contactado → oferta → contratado|rechazado`, implementado en `isValidStatusTransition` (`packages/collaborators/src/transitions.ts`): ningún salto de paso, ninguna vuelta atrás, y ninguna transición posible una vez alcanzado un estado terminal (`contratado`/`rechazado`). Verificado en vivo: saltar de `solicitado` a `oferta` devuelve `409 invalid_transition`; intentar cambiar un `contratado` ya cerrado también. La comisión (`commissionCents`) solo se registra junto con la transición a `contratado`, y solo el propietario la introduce — nunca se calcula a partir del acuerdo.

7. **Acuerdos solo registran lo ya negociado.** `collaboratorAgreements` no tiene ninguna lógica de cálculo; es una tabla de hechos (tipo, importe o porcentaje, vigencia, condiciones) que el propietario rellena tras negociar fuera del sistema. Ningún endpoint deriva ni sugiere una comisión.

8. **Atribución transparente, capturada una sola vez.** `collaboratorAttributionCodes` almacena códigos de captación que el propietario crea por colaborador. `registerSchema` acepta un `referralCode` opcional; si coincide con un código existente, se copia a `users.referredByCollaboratorCode` en el momento del alta — nunca se reconstruye después, y un código inexistente o vacío simplemente no se guarda (sin error, sin bloquear el registro). Verificado en vivo: alta con `referralCode` válido deja la columna rellena.

## Verificación

- 16 tests nuevos en `packages/collaborators` (visibilidad contextual, minimización, máquina de estados) — los 3 son funciones puras, sin base de datos.
- `astro check` y `pnpm -r run test`: 0 errores, 0 warnings, todos los tests de todos los paquetes en verde (incluye los de fases anteriores).
- E2E en vivo contra `astro dev` + D1/R2 locales en Docker:
  - Colaborador inactivo invisible en `GET /api/v1/collaborators`; visible tras `PATCH active:true`.
  - Regla contextual (`assetType=cuenta`) visible con ese contexto, invisible con otro (`assetType=inmueble`).
  - Solicitud rechazada con `sharedFields` vacío y con un campo fuera de la whitelist; aceptada con campos válidos.
  - Solicitud sin `assetId`/`liabilityId` rechazada tras el `refine` añadido en esta misma verificación.
  - Snapshot de datos compartidos verificado campo a campo contra el activo real del usuario.
  - Aislamiento entre usuarios: el usuario B no ve las solicitudes del usuario A, y un no-propietario recibe `403 forbidden` al intentar cambiar un estado.
  - Máquina de estados: paso válido aceptado, salto de paso rechazado (`409`), cambio tras estado terminal rechazado (`409`).
  - Atribución: registro con `referralCode` real deja `users.referredByCollaboratorCode` rellenado.
  - Migración `0009_dark_stick.sql` aplicada solo en local (`--local`), nunca en remoto.

## Simplificaciones conscientes

- No hay página de administración dedicada para el propietario (crear colaboradores, acuerdos, reglas, códigos, cambiar estados): se gestiona por API/D1 directo, igual que `ai_settings` en la fase 7. Documentado como pendiente en `docs/known-issues.md`.
- La página de usuario `/app/collaborators` no filtra por tipo de activo/pasivo seleccionado (porque no existe todavía una vista de detalle de un activo/pasivo concreto desde la que enlazar) — muestra todos los colaboradores activos visibles en cualquier contexto y deja elegir el activo/pasivo dentro del propio formulario de solicitud.
- `collaboratorAttributionCodes` no registra un seguimiento de clics ni de conversión más allá del campo `referred_by_collaborator_code` en `users` — suficiente para que el propietario pueda calcular una comisión de captación manualmente, no para informes.
- No existe ningún colaborador real, acuerdo real ni código de atribución real en ningún entorno: todo lo usado para verificar esta fase es exclusivamente de prueba, en la base de datos local.
