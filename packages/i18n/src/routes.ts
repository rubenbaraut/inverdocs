import type { Locale } from './locales';
import type { TopicId } from './types';

// Registro tipado de IDs de ruta estables -> slug localizado por idioma
// (PRODUCT_SPEC.md: "Registro tipado de IDs estables y slugs localizados,
// un único canonical por página"). Slug vacío = raíz del prefijo de idioma.
export type RouteId =
  | 'home'
  | 'topic-patrimonio'
  | 'topic-calendario'
  | 'topic-inmobiliario'
  | 'topic-libertad-financiera'
  | 'topic-documentos'
  | 'topic-automatizacion'
  | 'early-access'
  | 'login'
  | 'register'
  | 'forgot-password'
  | 'security'
  | 'about'
  | 'contact'
  | 'demo'
  | 'legal-notice'
  | 'privacy';

export const ROUTES: Record<RouteId, Record<Locale, string>> = {
  home: { ca: '', es: '', en: '', fr: '', de: '', it: '', pt: '' },
  'topic-patrimonio': {
    ca: 'patrimoni',
    es: 'patrimonio',
    en: 'net-worth',
    fr: 'patrimoine',
    de: 'vermoegen',
    it: 'patrimonio',
    pt: 'patrimonio',
  },
  'topic-calendario': {
    ca: 'calendari',
    es: 'calendario',
    en: 'calendar',
    fr: 'calendrier',
    de: 'kalender',
    it: 'calendario',
    pt: 'calendario',
  },
  'topic-inmobiliario': {
    ca: 'immobiliari',
    es: 'inmobiliario',
    en: 'real-estate',
    fr: 'immobilier',
    de: 'immobilien',
    it: 'immobiliare',
    pt: 'imobiliario',
  },
  'topic-libertad-financiera': {
    ca: 'llibertat-financera',
    es: 'libertad-financiera',
    en: 'financial-freedom',
    fr: 'liberte-financiere',
    de: 'finanzielle-freiheit',
    it: 'liberta-finanziaria',
    pt: 'liberdade-financeira',
  },
  'topic-documentos': {
    ca: 'documents',
    es: 'documentos',
    en: 'documents',
    fr: 'documents',
    de: 'dokumente',
    it: 'documenti',
    pt: 'documentos',
  },
  'topic-automatizacion': {
    ca: 'automatitzacio',
    es: 'automatizacion',
    en: 'automation',
    fr: 'automatisation',
    de: 'automatisierung',
    it: 'automazione',
    pt: 'automatizacao',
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
  // Fase 2 (auth): páginas funcionales de acceso, separadas de
  // "early-access" (el formulario de interés previo, que sigue existiendo
  // hasta que el registro público se abra de verdad).
  login: {
    ca: 'inicia-sessio',
    es: 'iniciar-sesion',
    en: 'login',
    fr: 'connexion',
    de: 'anmelden',
    it: 'accedi',
    pt: 'entrar',
  },
  register: {
    ca: 'registre',
    es: 'registro',
    en: 'register',
    fr: 'inscription',
    de: 'registrieren',
    it: 'registrati',
    pt: 'registo',
  },
  'forgot-password': {
    ca: 'recupera-contrasenya',
    es: 'recuperar-contrasena',
    en: 'forgot-password',
    fr: 'mot-de-passe-oublie',
    de: 'passwort-vergessen',
    it: 'password-dimenticata',
    pt: 'esqueci-password',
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

export const TOPIC_ROUTE_IDS = [
  'topic-patrimonio',
  'topic-calendario',
  'topic-inmobiliario',
  'topic-libertad-financiera',
  'topic-documentos',
  'topic-automatizacion',
] as const satisfies readonly RouteId[];

export const TOPIC_ROUTE_TO_ID: Record<(typeof TOPIC_ROUTE_IDS)[number], TopicId> = {
  'topic-patrimonio': 'patrimonio',
  'topic-calendario': 'calendario',
  'topic-inmobiliario': 'inmobiliario',
  'topic-libertad-financiera': 'libertadFinanciera',
  'topic-documentos': 'documentos',
  'topic-automatizacion': 'automatizacion',
};
