# Known issues

## Entorno de desarrollo local (macOS 12.7.6 / Monterey)

**Problema:** el adaptador `@astrojs/cloudflare` usa el runtime `workerd` (vía `@cloudflare/vite-plugin` / miniflare) tanto en `astro dev` como en `astro build` (fase de prerender). `workerd` requiere macOS 13.5+ o Linux con glibc 2.35+. En esta máquina de desarrollo (macOS 12.7.6), el binario `workerd` falla al iniciar:

```
Unsupported macOS version: The Cloudflare Workers runtime cannot run on the current
version of macOS (12.6.0). The minimum requirement is macOS 13.5.0+.
```

Esto bloquea `pnpm dev` y `pnpm build` nativos en esta máquina. No es un problema del código del proyecto ni de la configuración de Astro/Cloudflare — es una incompatibilidad de plataforma del binario `workerd`.

**Mitigación aplicada:** se añadió un flujo de desarrollo containerizado (Docker, imagen `node:22-bookworm`, Linux/glibc 2.36) que reproduce exactamente el mismo `pnpm install` / `pnpm dev` / `pnpm build`:

```bash
pnpm dev:docker
pnpm build:docker
```

Verificado manualmente: build y dev server arrancan y sirven contenido correctamente dentro del contenedor (`curl http://localhost:4321/` → 200).

**No verificado / pendiente:**
- No se ha probado en macOS 13.5+ nativo (no disponible en esta sesión). Se asume que funcionará nativamente porque es el runtime mínimo soportado documentado por Cloudflare/workerd — pero esto no se ha comprobado directamente.
- CI (GitHub Actions, `ubuntu-latest`) debería funcionar nativamente al tener glibc reciente, pero esto se confirma solo cuando el pipeline corra realmente en GitHub (no simulado localmente más allá del contenedor Docker usado aquí).

**Recomendación para el propietario:** actualizar macOS a 13.5+ (o usar otra máquina) para desarrollo nativo sin Docker, o seguir usando `pnpm dev:docker` / `pnpm build:docker` de forma indefinida — ambos caminos son válidos y reversibles.

## TypeScript 7 vs. `astro check`

`@astrojs/check` (y por tanto `astro check` / `pnpm typecheck`) no soporta todavía TypeScript 7.x (el nuevo compilador, probado en npm en esta sesión como `typescript@7.0.2`). El propio comando lo indica explícitamente y recomienda TypeScript 6.x mientras tanto. Se fijó `typescript@^6.0.3` en `apps/web/package.json` por esta razón — no es un downgrade arbitrario, es el workaround documentado por la propia herramienta. Revisar cuando `@astrojs/check` (o su sucesor `@astrojs/ts-content-mapper`, mencionado en el aviso de deprecación) soporte TS 7.

## Dominio y Cloudflare

No se ha verificado en esta sesión la configuración real de `inverdocs.com` en Cloudflare, DNS, ni la cuenta/organización de GitHub (`rubenbaraut/inverdocs`) — el remoto `origin` se configuró según indicación del propietario, pero no se ha hecho push ni se ha verificado que el repositorio remoto exista o esté vacío.

## Pendiente de verificar (no bloqueante para P0 inicial)

- Compatibilidad real de `wrangler.jsonc` con bindings D1/KV/Turnstile una vez se implemente la fase 5 (backend) — la configuración actual es solo para el sitio estático.
- `compatibility_date` en `wrangler.jsonc` está fijada a `2026-11-30` porque es la fecha más reciente soportada por el binario `workerd` instalado en el momento de este andamiaje; revisar y actualizar cuando se actualicen las dependencias.

## Favicon/app-icon: solo SVG, sin `.ico`/PNG multi-tamaño todavía

Se sustituyó `apps/web/public/favicon.svg` por el monograma real aprobado en el checkpoint de marca (Fase 2). El `favicon.ico` que generó `create-astro` (placeholder genérico) se dejó tal cual como fallback para navegadores sin soporte de favicon SVG. **Pendiente:** generar un `.ico` multi-tamaño y un `apple-touch-icon.png` a partir de `packages/brand/svg/icon.svg` (herramienta de rasterizado no disponible en esta sesión). No bloqueante — los navegadores modernos usan el SVG.

## Marca "InverDocs": disponibilidad no verificada

No se ha comprobado registro de marca (OEPM/EUIPO) ni colisión con marcas de terceros para el nombre "InverDocs" ni para el monograma. Esto es una decisión de negocio/legal del propietario, fuera del alcance del checkpoint de diseño de Fase 2 — no afirmar en ningún sitio que la marca está "libre" o "comprobada".
