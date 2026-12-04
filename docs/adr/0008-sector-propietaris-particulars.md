# ADR 0008 — Nuevo segmento: propietarios particulares

## Estado

Aceptado.

## Contexto

El propietario pidió explícitamente añadir un quinto perfil/sector: *"el propietari de pis que vols posar el seu pis a llogar i que vol recopilar la informació dels possibles inquilins que apliquen al seu anunci als portals immobiliaris, ell només els hi respondrà amb un missatge genèric i redirigirà a cada usuari a inverdocs, en aquest cas crearà només un expedient, que el podrà compartir amb molts inquilins, cada un amb el seu enllaç particular"*.

A diferencia de los 4 sectores existentes (inmobiliarias, intermediarios hipotecarios, administradores de fincas, gestorías), todos profesionales B2B con el modelo "un enlace por expediente", este perfil es un particular que publica un único anuncio y recibe múltiples solicitudes: el flujo descrito es **un expediente, múltiples enlaces individuales** (uno por cada inquilino interesado), no un enlace único por expediente.

## Decisión

- Nuevo `SectorId` `landlord` y `RouteId` `sector-landlord`, con slug localizado en los 7 idiomas (`propietaris-particulars` / `propietarios-particulares` / `private-landlords` / `proprietaires-particuliers` / `private-vermieter` / `proprietari-privati` / `proprietarios-particulares`).
- Como `SECTOR_ROUTE_IDS` ya se itera dinámicamente en la home, el hub de soluciones y el formulario de acceso anticipado, añadir esta entrada a `routes.ts` propaga el sector a toda la web automáticamente ("afegir a tot arreu" tal como pidió el propietario), sin tocar cada página una por una.
- Contenido redactado siguiendo el mismo formato que los demás sectores (nombre, eslogan, introducción, 3 puntos de dolor, CTA), sin inventar datos: el eslogan y la introducción reflejan literalmente el mecanismo descrito por el propietario (un mensaje genérico, un expediente, un enlace individual por interesado).
- Se registra en `PRODUCT_SPEC.md` la distinción de mecanismo de este sector frente a los demás (un expediente → múltiples enlaces, en vez de un expediente → un enlace), para que quede como decisión de producto confirmada y no se pierda en futuras fases de implementación del backend real (Fase 5+).
- Como en esta fase no hay backend real, la página de este sector es solo contenido de marketing (igual que los otros 4): no se ha implementado la capacidad técnica de generar múltiples enlaces por expediente, solo se describe como comportamiento previsto del futuro producto.

## Consecuencias

- Ningún cambio de arquitectura en el sitio actual más allá de añadir una entrada al registro de rutas/diccionarios ya existente — la extensibilidad del diseño original (`SECTOR_ROUTE_IDS` como fuente única de verdad) se confirma como acertada.
- Cuando se construya el backend real (Fase 5+), el equipo deberá tener en cuenta que el modelo de datos no puede asumir "un enlace = un expediente" de forma rígida: al menos este segmento necesita "un expediente, N enlaces, cada uno asociado a un solicitante distinto". Queda anotado aquí para no perderlo.
- Verificado con build real (112 páginas, antes 105), typecheck (0 errores tras corregir el mapa de títulos en `[slug].astro`) y revisión visual real en Chrome (página del sector, hub de soluciones, teaser de la home y opción nueva en el desplegable del formulario de acceso anticipado).
