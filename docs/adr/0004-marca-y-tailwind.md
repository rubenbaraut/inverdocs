# ADR 0004 — Marca (Fase 2) y Tailwind CSS 4

- Estado: aceptado
- Fecha: 2026-12-04

## Contexto

`DESIGN_SYSTEM.md` exige mostrar una propuesta de marca en un checkpoint antes de extenderla a componentes. La paleta ("mediterranean-green": `#12372A`, `#287D68`, `#DCECE4`, `#F7F8F3`, `#FFFFFF`) y la tipografía (Geist autoalojada) ya estaban fijadas en el spec; lo pendiente era el monograma/wordmark concretos y los tokens semánticos derivados de la paleta.

Se publicó una propuesta como artifact de claude.ai (monograma, favicon a tamaños reales, paleta, tipografía Geist incrustada de verdad — no una fuente de sistema parecida) y el propietario la aprobó ("Me gusta") sin pedir cambios.

## Decisión

1. **Monograma "iD":** construido con formas geométricas simples (rectángulos redondeados + un arco para la panza de la "D"), no trazado de una fuente ni derivado de un logo de terceros — SVG propio y editable. El punto de la "i" lleva el único acento de color de la marca (`#287D68`). Variantes: caja oscura (favicon/uso estándar), contorno claro sobre fondo oscuro, monocromo sin caja (sellos/impresión 1 tinta), lockup horizontal con el wordmark "inverdocs" en minúsculas. Archivos fuente en `packages/brand/svg/`.
2. **Tipografía:** Geist (SIL Open Font License 1.1, sin Reserved Font Name) autoalojada en `apps/web/public/fonts/geist/` (pesos 400 y 600, WOFF2), con el texto de la licencia incluido (`OFL.txt`) junto a los archivos, tal como exige la propia licencia.
3. **Tailwind CSS 4:** integrado vía `@tailwindcss/vite` (plugin oficial recomendado por la documentación de Astro y Tailwind para v4, en vez del antiguo `@astrojs/tailwind` o PostCSS) — [docs.astro.build/en/guides/integrations-guide/tailwind](https://docs.astro.build/en/guides/integrations-guide/tailwind/), [tailwindcss.com/docs/installation/framework-guides/astro](https://tailwindcss.com/docs/installation/framework-guides/astro). Verificado con build real (`pnpm build:docker`): el CSS generado contiene los tokens correctos.
4. **Tokens semánticos** definidos en `apps/web/src/styles/global.css` vía `@theme` (texto, texto-muted, fondo, superficie, borde subtle/strong, foco, error, éxito, disabled). Las combinaciones se verificaron con cálculo real de contraste WCAG (fórmula de luminancia relativa, no estimación visual) antes de fijarlas — ver comentario en el propio CSS con los ratios. Hallazgo relevante: `--color-accent` (`#287D68`) sobre `--color-ink` (`#12372A`) da solo 2.63:1 (no cumple AA) — no usar texto/acento verde sobre fondo oscuro, solo tonos claros (`warm`/`soft`). Para bordes que deban ser perceptibles como límite de un control (no solo decorativos), se introdujo `--color-border-strong` (`#5C8A77`, ~3.7–3.9:1) porque el `--color-soft` de la paleta (`#DCECE4`) da solo ~1.15:1 contra fondos claros y no basta como único indicador de límite interactivo.
5. La página de inicio (`apps/web/src/pages/index.astro`) se actualizó para usar la marca y los tokens reales, pero **sigue sin copy comercial** — solo verifica que marca/Tailwind/Geist funcionan en el sitio real (fase de contenido es posterior, tras i18n).

## Consecuencias

- `packages/brand/` deja de estar vacío/sin crear: ahora contiene los SVG fuente y un `README.md` con las variantes, instrucciones de uso (incl. que el wordmark del lockup depende de que la página ya cargue Geist; para exportar como imagen aislada hay que convertir el texto a trazados) y el aviso explícito de que la disponibilidad legal de la marca "InverDocs" no se ha comprobado (ni se afirma que lo esté).
- Favicon (`apps/web/public/favicon.svg`) ya es el monograma real, no el placeholder genérico de `create-astro`. Pendiente: `.ico`/PNG multi-tamaño (ver `docs/known-issues.md`) — no bloqueante, cubierto por el SVG en navegadores modernos.
- Base para los próximos componentes (header, footer, etc.) de fases posteriores: ya existen los tokens, la fuente y el icono; no hace falta revisar la paleta ni el contraste de nuevo salvo que se añadan colores nuevos.
