// Configuración legal centralizada (TECHNICAL_SPEC.md: "Config controllerName,
// taxId, registeredAddress, privacyEmail, contactEmail, jurisdiction ES,
// policyVersion, lastUpdated; no inventar identidad ni DPO").
//
// controllerName/taxId/registeredAddress quedan explícitamente `null` a
// petición directa del propietario (2026-12-04): la forma jurídica de
// InverDocs todavía no está decidida. Nunca se inventan estos valores
// (CLAUDE.md). Mientras sean `null`, LEGAL_IDENTITY_COMPLETE es `false` y las
// páginas legales se mantienen fuera de indexación pase lo que pase con
// SITE_INDEXABLE — no se "publican" de verdad sin esta identidad real
// (IMPLEMENTATION_PLAN.md, "Gate de producción": "Bloquear publicación si
// faltan datos o aprobación legal explícita").
export const LEGAL_CONFIG = {
  controllerName: null as string | null,
  taxId: null as string | null,
  registeredAddress: null as string | null,
  contactEmail: 'hola@inverdocs.com',
  privacyEmail: 'hola@inverdocs.com',
  jurisdiction: 'España',
  policyVersion: '0.1-borrador',
  lastUpdated: '2026-12-04',
};

export const LEGAL_IDENTITY_COMPLETE =
  LEGAL_CONFIG.controllerName !== null &&
  LEGAL_CONFIG.taxId !== null &&
  LEGAL_CONFIG.registeredAddress !== null;
