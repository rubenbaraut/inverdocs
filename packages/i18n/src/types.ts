// Forma única que deben cumplir los 7 diccionarios de idioma. Al tipar cada
// uno con `satisfies HomeDictionary`, TypeScript falla en build si a algún
// idioma le falta o le sobra una clave — eso es la "paridad de claves" que
// pide PRODUCT_SPEC.md, aplicada en tiempo de compilación en vez de a mano.
export interface HomeDictionary {
  /** Lema de marca, ya fijado en PRODUCT_SPEC.md para ca/es/en; fr/de/it/pt
   * son adaptación natural (expresamente permitida por el spec), no traducción
   * literal palabra por palabra. */
  tagline: string;
  /** Línea de identidad discreta ("Fet a Catalunya..."), misma procedencia. */
  identity: string;
  /** Aviso de fase: sigue sin ser la web comercial final. */
  prelaunchNotice: string;
  /** Etiqueta del selector de idioma ("Idioma" / "Language" / ...). */
  languageSwitchLabel: string;
  /** Plantilla de la sugerencia discreta de idioma; recibe el nombre nativo
   * del idioma detectado del navegador en el hueco "{lang}". */
  suggestionTemplate: string;
  suggestionAccept: string;
  suggestionDismiss: string;
}
