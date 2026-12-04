# ADR 0014 — Checkpoint de diseño: rediseño visual de la home (muestra)

Fecha: 2026-12-04
Estado: Propuesto (pendiente de aprobación del propietario)

## Contexto

El propietario dio feedback explícito de diseño: la web se ve "muy muy simple", le falta profesionalidad cercana — iconos, imágenes, tipografía con más carácter, degradados y efectos sutiles. Confirma que la paleta de color (mediterranean-green) le gusta y quiere conservarla.

Esto contradice una decisión ya documentada en `DESIGN_SYSTEM.md` ("Evitar gradientes decorativos... exceso de tarjetas"). Por `CLAUDE.md`, la última decisión explícita del propietario prevalece, pero por tratarse de un checkpoint de marca/diseño, se construyó primero una muestra (solo la home) antes de extenderlo al resto del sitio (acordado con el propietario vía pregunta explícita).

## Decisión

Rediseño de `/[locale]/index.astro` (y los componentes que usa: `Header`, `Footer`, `DocMockup`, nuevo `Icon`), manteniendo la paleta existente:

- **Tipografía**: se añade Fraunces (serif variable, autoalojada, OFL) solo para `.text-display`/`.text-section-title` (titulares), vía un nuevo token `--font-serif` — Geist sigue siendo la única fuente de cuerpo/UI. Como estas dos clases son compartidas globalmente, el cambio de titulares ya se ve en todas las páginas existentes (no solo home); los componentes/contenido nuevos (iconos, tarjetas, degradados) sí están limitados a home por ahora.
- **Iconos**: set propio de iconos SVG en línea (`Icon.astro`, trazo 24×24, sin libería externa — ni siquiera Lucide pese a estar nombrado en `DESIGN_SYSTEM.md`, para no añadir una dependencia nueva tras el pivote de validación comercial). Usados en: pasos ("Com funciona"), beneficios ("Per què InverDocs"), tarjetas de sector, integraciones (iconos de nube genéricos, nunca logos reales de Google/Microsoft/Dropbox — evita riesgo de marca), estado de documentos del mockup, y el desplegable de FAQ.
- **Degradados**: solo dentro de la misma paleta mediterranean-green (ningún tono nuevo), vía utilidades `.gradient-mesh` (lavado radial sutil en el hero), `.gradient-glow` (halo difuminado detrás del mockup) y `.gradient-dark` (degradado diagonal sutil en el CTA final oscuro).
- **Corrección real detectada de paso**: la rejilla de sectores en home tenía 5 tarjetas en una cuadrícula de 2 columnas, dejando una celda vacía de color sólido (parecía un error). Se rediseñó como 3×2 con icono por sector y una 6ª tarjeta real con CTA ("Tens un cas diferent?" → enlaza a contacto), no decorativa.
- Sin imágenes/fotografía de stock: se mantiene la decisión de `DESIGN_SYSTEM.md` de usar solo SVG propios (no hay fotos reales de clientes/producto, y `CLAUDE.md` prohíbe aparentar legitimidad falsa).

## Verificado

Build + typecheck reales (0 errores) y revisión visual real en Chrome de la home en catalán (hero, pasos, sectores, beneficios, integraciones, FAQ, CTA final).

## Pendiente

Aprobación explícita del propietario para extender este lenguaje visual (iconos, tarjetas, degradados) al resto de páginas (soluciones, sectores individuales, precios, funcionalidades, seguridad, sobre nosotros, contacto, demo) y componentes compartidos (Header/Footer ya se ven en todo el sitio sin cambios de fondo; solo se tocó tipografía de titulares). Si se aprueba, se actualizará `DESIGN_SYSTEM.md` para reflejar esta decisión (reemplaza "evitar gradientes decorativos").
