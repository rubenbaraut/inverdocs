// Idiomas fijados en PRODUCT_SPEC.md ("Idiomas ca, es, en, fr, de, it, pt. Catalán
// fuente editorial y predeterminado"). No añadir/quitar sin revisar el spec.
export const LOCALES = ['ca', 'es', 'en', 'fr', 'de', 'it', 'pt'] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'ca';

export const LOCALE_NAMES: Record<Locale, string> = {
  ca: 'Català',
  es: 'Español',
  en: 'English',
  fr: 'Français',
  de: 'Deutsch',
  it: 'Italiano',
  pt: 'Português',
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

// Mapeo best-effort de idiomas de navegador (BCP 47 / navigator.language) a
// nuestros locales soportados, para la sugerencia discreta ("nunca redirección
// forzada") que exige PRODUCT_SPEC.md. Si no hay mapeo, no se sugiere nada.
export function matchBrowserLocale(browserLanguages: readonly string[]): Locale | null {
  for (const raw of browserLanguages) {
    const primary = raw.toLowerCase().split('-')[0];
    if (isLocale(primary)) {
      return primary;
    }
  }
  return null;
}
