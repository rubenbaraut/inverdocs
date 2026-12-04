# ADR 0007 — Rediseño visual de las páginas de Fase 4

## Estado

Aceptado.

## Contexto

Tras completar el contenido de Fase 4 en los 7 idiomas, el propietario revisó el resultado y lo consideró visualmente plano y poco atractivo: *"el estilo que esta quedando me parece cero atractivo, no tiene vida, muy sencillo, [...] quiero un producto que se venda solo y el diseño de la pagina es muy importante"*. La maquetación original repetía un mismo patrón (bloque centrado: título + párrafo + CTA) en casi todas las secciones y páginas, sin jerarquía visual ni un elemento propio que comunicara qué es el producto.

`DESIGN_SYSTEM.md` ya fija los elementos de marca no negociables: paleta mediterranean-green, tipografía Geist autoalojada, monograma iD, contenedor ~1280px, radios 6–12px, sombras limitadas, sin gradientes/glassmorphism/neón, sin exceso de tarjetas. Este ADR documenta cómo se mejoró la *implementación* dentro de esos límites, no un cambio de marca.

## Decisión

- **Un dispositivo visual propio y reutilizado**: una "ventana de producto" (`DocMockup.astro`, clases `.mock-window`) que muestra el mismo expediente ficticio de la demo interactiva (mismo caso, mismos documentos, mismos chips de estado "Pendent"/"Rebut") como imagen de héroe en la home, reutilizado también en la página de Demo. Esto evita inventar contenido nuevo: es la misma demo ya aprobada, mostrada de dos formas.
- **Chips de estado** (`.tag-pending` / `.tag-received`) como lenguaje visual consistente: en el mockup del héroe, en la demo interactiva y en la página de Seguridad (controles "ahora" vs. "previstos"), reforzando que el producto trata literalmente sobre el estado de los documentos.
- **Layouts asimétricos y editoriales** en vez de bloques centrados repetidos: héroe a dos columnas (texto + mockup), bloque de "problema" como cita con borde de acento en vez de tarjeta centrada, pasos numerados conectados con una línea horizontal, sectores como lista compacta en vez de tarjetas idénticas, FAQ como acordeón interactivo (`<details>`/`<summary>`), plan de precios destacado con fondo oscuro (`bg-ink`) en vez de un simple borde/ring.
- **Eliminados los "tells" de diseño genérico**: etiquetas en VERSALES con tracking, flechas "→" al final de cada enlace, bullets de guion simple repetidos en todas las listas — sustituidos por chips, barras de acento y bullets cuadrados/circulares con significado.
- **Capa de componentes compartida** en `global.css` (`.btn`, `.btn-primary/secondary/on-dark`, `.tag`, `.mock-window`, `.text-display`, `.text-section-title`) para que todas las páginas (incluidas las secundarias: Funcionalidades, Seguridad, Sobre nosotros, Contacto, Cómo funciona, Integraciones) compartan exactamente el mismo lenguaje visual sin repetir utilidades ad hoc.
- **Header** ahora sticky con fondo semitransparente; **Footer** pasa a fondo oscuro (`bg-ink`) para anclar visualmente el final de cada página, con los textos ya verificados en tokens `text-on-dark`/`text-on-dark-muted` (nunca texto en acento verde sobre fondo oscuro, por el contraste AA documentado en `global.css`).
- Se añadieron 2 campos nuevos al diccionario `demo` (`statusPending`, `statusReceived`) en los 7 idiomas — únicos textos nuevos de esta pasada; todo lo demás es solo maquetación/CSS.

## Consecuencias

- No se ha tocado la paleta, la tipografía ni el monograma: es una mejora de implementación dentro del sistema de diseño ya aprobado, no un nuevo checkpoint de marca.
- El contraste del footer oscuro reutiliza combinaciones ya verificadas AA en `global.css`; no se han introducido combinaciones de color nuevas sin verificar.
- Verificado con build real (105 páginas sin errores), typecheck (0 errores) y revisión visual real en Chrome en catalán (móvil, ~614px) y alemán (escritorio, 1400px, para comprobar que los textos largos no desbordan).
- Pendiente: aplicar el mismo nivel de pulido visual a las páginas de Funcionalidades/Seguridad/Sobre nosotros/Contacto ya se hizo en esta misma pasada (no queda deuda visual conocida en Fase 4).
