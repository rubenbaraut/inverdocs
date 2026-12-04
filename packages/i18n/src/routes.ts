import type { Locale } from './locales';

// Registro tipado de IDs de ruta estables -> slug localizado por idioma
// (PRODUCT_SPEC.md: "Registro tipado de IDs estables y slugs localizados,
// un único canonical por página"). Slug vacío = raíz del prefijo de idioma
// (la home, /{locale}/).
//
// Solo se declara aquí lo que ya existe como página real. El resto de rutas
// de PRODUCT_SPEC.md (sectores, precios, recursos, legal...) se añaden una a
// una cuando se construya cada página en Fase 4+, no de antemano — así no se
// fijan slugs para páginas que todavía no existen.
export type RouteId = 'home';

export const ROUTES: Record<RouteId, Record<Locale, string>> = {
  home: { ca: '', es: '', en: '', fr: '', de: '', it: '', pt: '' },
};
