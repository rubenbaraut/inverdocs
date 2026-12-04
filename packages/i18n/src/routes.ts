import type { Locale } from './locales';
import type { SectorId } from './types';

// Registro tipado de IDs de ruta estables -> slug localizado por idioma
// (PRODUCT_SPEC.md: "Registro tipado de IDs estables y slugs localizados,
// un único canonical por página"). Slug vacío = raíz del prefijo de idioma.
//
// Solo se declara aquí lo que ya existe como página real; el resto de rutas
// de PRODUCT_SPEC.md (demo, contacto, recursos, legal...) se añade cuando se
// construya cada página, no de antemano.
export type RouteId =
  | 'home'
  | 'solutions'
  | 'sector-real-estate'
  | 'sector-mortgage'
  | 'sector-property'
  | 'sector-accounting'
  | 'sector-landlord'
  | 'pricing'
  | 'early-access'
  | 'features'
  | 'how-it-works'
  | 'integrations'
  | 'security'
  | 'about'
  | 'contact'
  | 'demo'
  | 'legal-notice'
  | 'privacy';

export const ROUTES: Record<RouteId, Record<Locale, string>> = {
  home: { ca: '', es: '', en: '', fr: '', de: '', it: '', pt: '' },
  solutions: {
    ca: 'solucions',
    es: 'soluciones',
    en: 'solutions',
    fr: 'solutions',
    de: 'loesungen',
    it: 'soluzioni',
    pt: 'solucoes',
  },
  'sector-real-estate': {
    ca: 'immobiliaries',
    es: 'inmobiliarias',
    en: 'real-estate-agencies',
    fr: 'agences-immobilieres',
    de: 'immobilienmakler',
    it: 'agenzie-immobiliari',
    pt: 'imobiliarias',
  },
  'sector-mortgage': {
    ca: 'intermediaris-hipotecaris',
    es: 'intermediarios-hipotecarios',
    en: 'mortgage-brokers',
    fr: 'courtiers-hypothecaires',
    de: 'hypothekenmakler',
    it: 'mediatori-creditizi',
    pt: 'intermediarios-de-credito',
  },
  'sector-property': {
    ca: 'administradors-de-finques',
    es: 'administradores-de-fincas',
    en: 'property-managers',
    fr: 'syndics-de-copropriete',
    de: 'hausverwaltungen',
    it: 'amministratori-di-condominio',
    pt: 'administradores-de-condominios',
  },
  'sector-accounting': {
    ca: 'gestories',
    es: 'gestorias',
    en: 'accounting-firms',
    fr: 'cabinets-comptables',
    de: 'steuerbueros',
    it: 'studi-di-consulenza',
    pt: 'contabilidades',
  },
  'sector-landlord': {
    ca: 'propietaris-particulars',
    es: 'propietarios-particulares',
    en: 'private-landlords',
    fr: 'proprietaires-particuliers',
    de: 'private-vermieter',
    it: 'proprietari-privati',
    pt: 'proprietarios-particulares',
  },
  pricing: {
    ca: 'preus',
    es: 'precios',
    en: 'pricing',
    fr: 'tarifs',
    de: 'preise',
    it: 'prezzi',
    pt: 'precos',
  },
  'early-access': {
    ca: 'acces-anticipat',
    es: 'acceso-anticipado',
    en: 'early-access',
    fr: 'acces-anticipe',
    de: 'fruehzugang',
    it: 'accesso-anticipato',
    pt: 'acesso-antecipado',
  },
  features: {
    ca: 'funcionalitats',
    es: 'funcionalidades',
    en: 'features',
    fr: 'fonctionnalites',
    de: 'funktionen',
    it: 'funzionalita',
    pt: 'funcionalidades',
  },
  'how-it-works': {
    ca: 'com-funciona',
    es: 'como-funciona',
    en: 'how-it-works',
    fr: 'comment-ca-marche',
    de: 'funktionsweise',
    it: 'come-funziona',
    pt: 'como-funciona',
  },
  integrations: {
    ca: 'integracions',
    es: 'integraciones',
    en: 'integrations',
    fr: 'integrations',
    de: 'integrationen',
    it: 'integrazioni',
    pt: 'integracoes',
  },
  security: {
    ca: 'seguretat',
    es: 'seguridad',
    en: 'security',
    fr: 'securite',
    de: 'sicherheit',
    it: 'sicurezza',
    pt: 'seguranca',
  },
  about: {
    ca: 'sobre-nosaltres',
    es: 'sobre-nosotros',
    en: 'about',
    fr: 'a-propos',
    de: 'ueber-uns',
    it: 'chi-siamo',
    pt: 'sobre-nos',
  },
  contact: {
    ca: 'contacte',
    es: 'contacto',
    en: 'contact',
    fr: 'contact',
    de: 'kontakt',
    it: 'contatti',
    pt: 'contacto',
  },
  demo: {
    ca: 'demo',
    es: 'demo',
    en: 'demo',
    fr: 'demo',
    de: 'demo',
    it: 'demo',
    pt: 'demo',
  },
  // Rutas planas (no anidadas bajo /legal/) a propósito: el mismo patrón de
  // slug único por idioma que ya usa el resto del sitio, sin introducir un
  // segmento de ruta adicional ([...slug]) solo para estas dos páginas.
  'legal-notice': {
    ca: 'avis-legal',
    es: 'aviso-legal',
    en: 'legal-notice',
    fr: 'mentions-legales',
    de: 'impressum',
    it: 'note-legali',
    pt: 'aviso-legal',
  },
  privacy: {
    ca: 'privacitat',
    es: 'privacidad',
    en: 'privacy-policy',
    fr: 'confidentialite',
    de: 'datenschutz',
    it: 'privacy',
    pt: 'privacidade',
  },
};

export const SECTOR_ROUTE_IDS = [
  'sector-real-estate',
  'sector-mortgage',
  'sector-property',
  'sector-accounting',
  'sector-landlord',
] as const satisfies readonly RouteId[];

export const SECTOR_ROUTE_TO_ID: Record<(typeof SECTOR_ROUTE_IDS)[number], SectorId> = {
  'sector-real-estate': 'realEstate',
  'sector-mortgage': 'mortgage',
  'sector-property': 'property',
  'sector-accounting': 'accounting',
  'sector-landlord': 'landlord',
};
