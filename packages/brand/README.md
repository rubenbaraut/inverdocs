# @inverdocs/brand

Activos de marca aprobados en el checkpoint de Fase 2 (propuesta mostrada como artifact, aprobada por el propietario: "me gusta").

## Contenido

- `svg/icon.svg` — monograma "iD" en caja redondeada oscura. Favicon / app icon.
- `svg/icon-on-dark.svg` — misma marca, contorno claro, para colocar sobre fondo `--color-ink`.
- `svg/monogram-mono.svg` — monograma sin caja, un solo color (`#12372A`), para sellos o impresión a 1 tinta. Para usarlo en un color distinto, sustituir el `fill` o cargarlo con `fill="currentColor"`.
- `svg/logo-horizontal.svg` — lockup icono + wordmark "inverdocs", pensado para cabecera/header. El texto usa `font-family="Geist, ...", por lo que al incrustarse inline en una página que ya carga Geist (ver `apps/web/src/styles/global.css`) se renderiza con la tipografía real. Si se exporta como imagen independiente (p. ej. para Open Graph) hay que convertir el texto a trazados antes (Figma/Illustrator/`svgo` con el plugin de texto-a-path), porque fuera de la página no hay garantía de que Geist esté disponible.

## Construcción del monograma

Formas geométricas simples (rectángulos redondeados + un arco), no una fuente ni un logo de terceros trazado — es un diseño propio, editable directamente en el SVG. El punto de la "i" lleva el único acento de color (`#287D68`) dentro de la marca.

## Tipografía

Geist (SIL Open Font License 1.1), autoalojada en `apps/web/public/fonts/geist/`. Ver el aviso de licencia en `apps/web/public/fonts/geist/OFL.txt`. Sin "Reserved Font Name" declarado, por lo que redistribuir/incrustar está permitido bajo los términos de la OFL.

## Pendiente / sin verificar

- **Disponibilidad de la marca "InverDocs"** (dominio ya en uso por el proyecto, pero no se ha comprobado registro de marca en la OEPM/EUIPO ni colisión con marcas existentes) — no afirmar que está libre; es una decisión de negocio/legal del propietario, fuera del alcance de este checkpoint de diseño.
- Favicon `.ico` multi-tamaño y `apple-touch-icon.png` todavía no generados (se sirve `favicon.svg`, soportado por navegadores modernos); ver `docs/known-issues.md`.
