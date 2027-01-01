import { sql } from 'drizzle-orm';
import { integer, real, sqliteTable, text, index, uniqueIndex } from 'drizzle-orm/sqlite-core';

// Esquema D1 (Fase 5). Solo se declaran aquí las tablas que ya tienen lógica
// real detrás (captación de leads + verificación de email): el resto de
// tablas que TECHNICAL_SPEC.md prevé para fases posteriores (consent_records,
// lead_events, admin_audit, privacy_requests, campaign_costs) se añadirá
// cuando se construyan el panel de administración (Fase 6) y el consentimiento
// (Fase 7), no de antemano (CLAUDE.md: "no introducir complejidad por
// anticipación").

export const LEAD_STATUSES = [
  'new',
  'qualified',
  'contacted',
  'interviewed',
  'pilot',
  'converted',
  'archived',
] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export const leads = sqliteTable(
  'leads',
  {
    id: text('id').primaryKey(),
    email: text('email').notNull(),
    sector: text('sector').notNull(),
    locale: text('locale').notNull(),
    interestedPlan: text('interested_plan'),
    name: text('name'),
    company: text('company'),
    monthlyCases: text('monthly_cases'),
    currentWorkflow: text('current_workflow'),
    companySize: text('company_size'),
    willingToPay: integer('willing_to_pay', { mode: 'boolean' }),
    interviewInterest: integer('interview_interest', { mode: 'boolean' }).notNull().default(false),
    status: text('status').notNull().default('new'),
    notes: text('notes'),
    emailVerifiedAt: integer('email_verified_at', { mode: 'timestamp_ms' }),
    createdAt: integer('created_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
  },
  (table) => [uniqueIndex('leads_email_unique').on(table.email)],
);

export const leadAttributions = sqliteTable(
  'lead_attributions',
  {
    id: text('id').primaryKey(),
    leadId: text('lead_id')
      .notNull()
      .references(() => leads.id, { onDelete: 'cascade' }),
    touchType: text('touch_type').notNull().default('first'), // 'first' | 'last'
    utmSource: text('utm_source'),
    utmMedium: text('utm_medium'),
    utmCampaign: text('utm_campaign'),
    utmContent: text('utm_content'),
    utmTerm: text('utm_term'),
    landing: text('landing'),
    referrer: text('referrer'),
    gclid: text('gclid'),
    createdAt: integer('created_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
  },
  (table) => [index('lead_attributions_lead_id_idx').on(table.leadId)],
);

export const verificationTokens = sqliteTable(
  'verification_tokens',
  {
    id: text('id').primaryKey(),
    leadId: text('lead_id')
      .notNull()
      .references(() => leads.id, { onDelete: 'cascade' }),
    tokenHash: text('token_hash').notNull(),
    purpose: text('purpose').notNull(), // 'email_verification' | 'profile_update'
    expiresAt: integer('expires_at', { mode: 'timestamp_ms' }).notNull(),
    usedAt: integer('used_at', { mode: 'timestamp_ms' }),
    createdAt: integer('created_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
  },
  (table) => [
    uniqueIndex('verification_tokens_hash_unique').on(table.tokenHash),
    index('verification_tokens_lead_id_idx').on(table.leadId),
  ],
);

export const emailDeliveries = sqliteTable(
  'email_deliveries',
  {
    id: text('id').primaryKey(),
    leadId: text('lead_id')
      .notNull()
      .references(() => leads.id, { onDelete: 'cascade' }),
    kind: text('kind').notNull(), // 'verification' | 'resend_verification'
    providerMessageId: text('provider_message_id'),
    status: text('status').notNull().default('pending'), // 'pending' | 'sent' | 'failed'
    error: text('error'),
    createdAt: integer('created_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
  },
  (table) => [index('email_deliveries_lead_id_idx').on(table.leadId)],
);

// Límite de tasa (5/min/IP en alta de leads, 3/h/email en reenvío de
// verificación — TECHNICAL_SPEC.md, "hipótesis"). Tabla simple de eventos con
// limpieza perezosa (se filtra por ventana de tiempo en la consulta; no hay
// cron de purga todavía — ver docs/known-issues.md).
export const rateLimitEvents = sqliteTable(
  'rate_limit_events',
  {
    id: text('id').primaryKey(),
    scope: text('scope').notNull(), // p.ej. 'leads:ip' | 'verify-resend:email'
    key: text('key').notNull(),
    createdAt: integer('created_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
  },
  (table) => [index('rate_limit_events_scope_key_idx').on(table.scope, table.key)],
);

// Auditoría mínima del panel de administración (Fase 6): quién hizo qué y
// cuándo, sin copiar PII del lead en la propia fila de auditoría
// (TECHNICAL_SPEC.md: "auditoría mínima sin copias de PII").
export const adminAudit = sqliteTable(
  'admin_audit',
  {
    id: text('id').primaryKey(),
    actorEmail: text('actor_email').notNull(),
    action: text('action').notNull(), // 'status_change' | 'notes_update' | 'export_csv' | 'export_lead' | 'delete_lead'
    leadId: text('lead_id'),
    detail: text('detail'), // texto corto no-PII, p.ej. "new -> qualified"
    createdAt: integer('created_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
  },
  (table) => [index('admin_audit_lead_id_idx').on(table.leadId)],
);

// Playground funcional (demo de validación de demanda, no el SaaS real): un
// expediente ficticio con dos tokens de capacidad (propietario/profesional y
// cliente) como único mecanismo de acceso, sin cuentas ni sesiones. Expira y
// se limpia de forma perezosa (sin cron nuevo), igual que rate_limit_events.
export const PLAYGROUND_TEMPLATES = ['rental', 'sale', 'mortgage', 'management'] as const;
export type PlaygroundTemplate = (typeof PLAYGROUND_TEMPLATES)[number];

export const PLAYGROUND_DOCUMENT_STATUSES = ['pending', 'received', 'approved', 'rejected'] as const;
export type PlaygroundDocumentStatus = (typeof PLAYGROUND_DOCUMENT_STATUSES)[number];

export const playgroundCases = sqliteTable(
  'playground_cases',
  {
    id: text('id').primaryKey(),
    ownerTokenHash: text('owner_token_hash').notNull(),
    clientTokenHash: text('client_token_hash').notNull(),
    template: text('template').notNull(), // ver PLAYGROUND_TEMPLATES
    title: text('title').notNull(),
    locale: text('locale').notNull(),
    createdAt: integer('created_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
    expiresAt: integer('expires_at', { mode: 'timestamp_ms' }).notNull(),
  },
  (table) => [
    uniqueIndex('playground_cases_owner_token_hash_unique').on(table.ownerTokenHash),
    uniqueIndex('playground_cases_client_token_hash_unique').on(table.clientTokenHash),
  ],
);

export const playgroundDocuments = sqliteTable(
  'playground_documents',
  {
    id: text('id').primaryKey(),
    caseId: text('case_id')
      .notNull()
      .references(() => playgroundCases.id, { onDelete: 'cascade' }),
    label: text('label').notNull(),
    required: integer('required', { mode: 'boolean' }).notNull().default(true),
    position: integer('position').notNull().default(0),
    sampleFileId: text('sample_file_id'), // referencia a apps/web/public/playground-samples/*.pdf
    status: text('status').notNull().default('pending'), // ver PLAYGROUND_DOCUMENT_STATUSES
    rejectionReason: text('rejection_reason'),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
  },
  (table) => [index('playground_documents_case_id_idx').on(table.caseId)],
);

// Fase 2 (autenticación, pivote patrimonio/calendario). Registro público
// cerrado en esta primera versión: solo emails en `allowlist` pueden crear
// cuenta (DECISIONES.md bloque 1). `role` distingue al propietario (MFA
// obligatorio) del resto; no hay todavía roles de colaborador (Fase 8).
export const USER_ROLES = ['owner', 'user'] as const;
export type UserRole = (typeof USER_ROLES)[number];

export const allowlist = sqliteTable(
  'allowlist',
  {
    id: text('id').primaryKey(),
    email: text('email').notNull(),
    addedBy: text('added_by').notNull(), // email de quien lo añadió (siempre el propietario por ahora)
    note: text('note'),
    createdAt: integer('created_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
  },
  (table) => [uniqueIndex('allowlist_email_unique').on(table.email)],
);

export const users = sqliteTable(
  'users',
  {
    id: text('id').primaryKey(),
    email: text('email').notNull(),
    // Null si el usuario solo entra por Google OAuth (sin contraseña propia).
    passwordHash: text('password_hash'),
    name: text('name'),
    role: text('role').notNull().default('user'), // ver USER_ROLES
    emailVerifiedAt: integer('email_verified_at', { mode: 'timestamp_ms' }),
    // TOTP: secreto cifrado (AES-GCM, clave separada de la BD — ver
    // packages/auth) en vez de en claro, nunca el código de un solo uso.
    mfaSecretEncrypted: text('mfa_secret_encrypted'),
    mfaEnabledAt: integer('mfa_enabled_at', { mode: 'timestamp_ms' }),
    disabledAt: integer('disabled_at', { mode: 'timestamp_ms' }), // baja (recuperación 30 días, Fase 9)
    // Fase 8: código de atribución de colaborador capturado en el registro, nunca reconstruido después.
    referredByCollaboratorCode: text('referred_by_collaborator_code'),
    // Idioma elegido en el selector del menú de usuario (ver LOCALES de
    // @inverdocs/i18n): null hasta que el usuario lo cambia explícitamente.
    // Se usa, entre otras cosas, para el idioma de los títulos de eventos de
    // calendario creados automáticamente (alquiler, IBI, seguros...), que de
    // otro modo saldrían siempre en castellano sin importar en qué idioma
    // navegue el usuario.
    locale: text('locale'),
    createdAt: integer('created_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
  },
  (table) => [uniqueIndex('users_email_unique').on(table.email)],
);

export const oauthAccounts = sqliteTable(
  'oauth_accounts',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    provider: text('provider').notNull(), // 'google'
    providerAccountId: text('provider_account_id').notNull(), // Google `sub`
    createdAt: integer('created_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
  },
  (table) => [
    uniqueIndex('oauth_accounts_provider_account_unique').on(table.provider, table.providerAccountId),
    index('oauth_accounts_user_id_idx').on(table.userId),
  ],
);

// Verificación de email, recuperación de contraseña: mismo patrón de token
// opaco hasheado que `verification_tokens` (leads), pero separado porque
// referencia a `users`, no a `leads` (dominios distintos, ver ADR fase 2).
export const userTokens = sqliteTable(
  'user_tokens',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    tokenHash: text('token_hash').notNull(),
    purpose: text('purpose').notNull(), // 'email_verification' | 'password_reset'
    expiresAt: integer('expires_at', { mode: 'timestamp_ms' }).notNull(),
    usedAt: integer('used_at', { mode: 'timestamp_ms' }),
    createdAt: integer('created_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
  },
  (table) => [
    uniqueIndex('user_tokens_hash_unique').on(table.tokenHash),
    index('user_tokens_user_id_idx').on(table.userId),
  ],
);

// Auditoría mínima de acceso (DECISIONES.md bloque 7: "auditoría de
// accesos... minimizada"), sin copiar la contraseña ni el token.
export const authEvents = sqliteTable(
  'auth_events',
  {
    id: text('id').primaryKey(),
    userId: text('user_id'), // null si el intento fue con un email que no existe
    email: text('email').notNull(),
    event: text('event').notNull(), // 'login_success' | 'login_failed' | 'register' | 'password_reset' | 'mfa_enabled' | 'mfa_disabled' | 'mfa_failed' | 'logout'
    ip: text('ip'),
    createdAt: integer('created_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
  },
  (table) => [index('auth_events_user_id_idx').on(table.userId), index('auth_events_email_idx').on(table.email)],
);

// Fase 3 — Patrimonio. Modelo relacional nuevo sobre D1 (no se reutiliza el
// motor de Invertools, que persiste activos/pasivos como un blob JSON por
// fecha de captura; aquí cada activo/pasivo es una entidad persistente con
// historial propio, requerido por DECISIONES.md bloque 2: "fichas con
// valoración, histórico, movimientos" y "porcentaje de titularidad". Solo
// EUR (sin motor multidivisa); todos los importes en céntimos (entero) para
// evitar errores de redondeo de coma flotante.
export const ASSET_TYPES = [
  'inmueble',
  'cuenta',
  'efectivo',
  'fondo',
  'etf',
  'acciones',
  'cripto',
  'deposito',
  'pension',
  'participacion_empresarial',
  'otro',
] as const;
export type AssetType = (typeof ASSET_TYPES)[number];

export const LIABILITY_TYPES = ['hipoteca', 'prestamo', 'otro'] as const;
export type LiabilityType = (typeof LIABILITY_TYPES)[number];

export const PROPERTY_RENTAL_TYPES = ['habitaciones', 'larga_estancia'] as const;
export type PropertyRentalType = (typeof PROPERTY_RENTAL_TYPES)[number];

export const RENTAL_RENEWAL_UNITS = ['days', 'weeks', 'months', 'years'] as const;
export type RentalRenewalUnit = (typeof RENTAL_RENEWAL_UNITS)[number];

// Las 52 provincias de España (dato geográfico/administrativo, no fiscal):
// permite estimar el tipo general de ITP por comunidad autónoma en
// packages/wealth/src/itp.ts. El campo es de solo texto libre en BD; esta
// lista es la que ofrece el desplegable del formulario.
export const SPANISH_PROVINCES = [
  'Álava/Araba', 'Albacete', 'Alicante', 'Almería', 'Asturias', 'Ávila', 'Badajoz', 'Barcelona',
  'Bizkaia', 'Burgos', 'Cáceres', 'Cádiz', 'Cantabria', 'Castellón', 'Ceuta', 'Ciudad Real',
  'Córdoba', 'Cuenca', 'Gipuzkoa', 'Girona', 'Granada', 'Guadalajara', 'Huelva', 'Huesca',
  'Illes Balears', 'Jaén', 'La Rioja', 'Las Palmas', 'León', 'Lleida', 'Lugo', 'Madrid', 'Málaga',
  'Melilla', 'Murcia', 'Navarra', 'Ourense', 'Palencia', 'Pontevedra', 'Salamanca',
  'Santa Cruz de Tenerife', 'Segovia', 'Sevilla', 'Soria', 'Tarragona', 'Teruel', 'Toledo',
  'Valencia', 'Valladolid', 'Zamora', 'Zaragoza', 'A Coruña',
] as const;
export type SpanishProvince = (typeof SPANISH_PROVINCES)[number];

// Icono por defecto de cada tipo (emoji: sin librería de iconos ni fuente
// nueva, coherente con el resto del stack — SVG servido desde el servidor,
// sin dependencias de cliente). El usuario puede sustituirlo por ficha
// individual (columna `icon`, nullable: null = usar el de su tipo), p.ej.
// dos inmuebles con el mismo tipo pero iconos distintos (🏖️ playa, ⛰️ montaña).
export const ASSET_TYPE_ICONS: Record<AssetType, string> = {
  inmueble: '🏠',
  cuenta: '🏦',
  efectivo: '💵',
  fondo: '📊',
  etf: '📈',
  acciones: '💹',
  cripto: '₿',
  deposito: '🏛️',
  pension: '🧓',
  participacion_empresarial: '🏢',
  otro: '📦',
};

export const LIABILITY_TYPE_ICONS: Record<LiabilityType, string> = {
  hipoteca: '🏠',
  prestamo: '💳',
  otro: '📄',
};

// Selección curada que se ofrece en el selector de icono personalizado —
// incluye los por defecto más algunas variantes útiles (p.ej. para distinguir
// inmuebles entre sí). Lista cerrada a propósito: evita guardar cualquier
// texto/emoji arbitrario que el usuario pueda escribir.
export const ICON_OPTIONS = [
  '🏠',
  '🏡',
  '🏖️',
  '⛰️',
  '🏔️',
  '🏢',
  '🏦',
  '🏛️',
  '🏚️',
  '💵',
  '💰',
  '📈',
  '📉',
  '📊',
  '💹',
  '🪙',
  '₿',
  '💎',
  '🚗',
  '🛥️',
  '✈️',
  '🧓',
  '📦',
  '💳',
  '📄',
  '🧾',
  '🌍',
  '🎨',
  '🔑',
] as const;
export type IconOption = (typeof ICON_OPTIONS)[number];

export const assets = sqliteTable(
  'assets',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    name: text('name').notNull(),
    type: text('type').notNull(), // ver ASSET_TYPES
    // Titularidad en milésimas (0-1000 = 0-100.0%), entero para precisión
    // exacta; evita el problema de doble cómputo de valor/deuda del PLAN.md.
    ownershipPermille: integer('ownership_permille').notNull().default(1000),
    icon: text('icon'), // ver ICON_OPTIONS; null = usar ASSET_TYPE_ICONS[type]
    notes: text('notes'),
    // Valor de compra vs. valor actual: permite mostrar la ganancia/pérdida
    // del activo. Genérico para cualquier tipo de activo, no solo inmuebles.
    purchasePriceCents: integer('purchase_price_cents'),
    purchaseDate: text('purchase_date'), // 'YYYY-MM-DD'
    // Valor actual estimado, introducido manualmente por el propietario (p.ej.
    // a partir de comparables de Idealista o precios de registro/notaría para
    // un inmueble): NO se obtiene de ninguna integración automática — ver
    // DECISIONES de esta fase, no hay API gratuita/legal de Idealista.
    estimatedValueCents: integer('estimated_value_cents'),
    estimatedValueDate: text('estimated_value_date'), // 'YYYY-MM-DD'
    // Ficha de inmueble (solo type='inmueble'; null en el resto de tipos,
    // igual que las condiciones de préstamo de liabilities). El propietario
    // pidió estos datos explícitamente: dirección, características físicas
    // y los costes de compra/mantenimiento que ya controla en Invertools.
    propertyAddress: text('property_address'),
    propertyMunicipality: text('property_municipality'), // población, solo informativo
    propertyProvince: text('property_province'), // ver SPANISH_PROVINCES; permite estimar el ITP
    propertySizeM2: real('property_size_m2'),
    propertyRooms: integer('property_rooms'),
    propertyHasElevator: integer('property_has_elevator', { mode: 'boolean' }),
    propertyYearBuilt: integer('property_year_built'),
    propertyRenovationCostCents: integer('property_renovation_cost_cents'), // reforma, coste total histórico
    propertyIbiCents: integer('property_ibi_cents'), // IBI anual
    propertyWasteTaxCents: integer('property_waste_tax_cents'), // tasa/impuesto de basuras, anual
    propertyNotaryCostCents: integer('property_notary_cost_cents'), // notaría en la compra
    propertyRegistryCostCents: integer('property_registry_cost_cents'), // registro de la propiedad en la compra
    propertyCommunityFeeCents: integer('property_community_fee_cents'), // comunidad de propietarios, mensual
    // Costes de adquisición adicionales, para calcular la rentabilidad
    // (inversión total) igual que la calculadora de Invertools.
    propertyPurchaseTaxCents: integer('property_purchase_tax_cents'), // ITP/IVA de la compra
    propertyAgencyFeeCents: integer('property_agency_fee_cents'), // comisión inmobiliaria/PSI
    propertyMortgageFeesCents: integer('property_mortgage_fees_cents'), // gastos de hipoteca/broker
    propertyFurnitureCents: integer('property_furniture_cents'), // mobiliario
    propertyAppraisalCostCents: integer('property_appraisal_cost_cents'), // tasación (requerida por el banco si hay hipoteca)
    // Alquiler del inmueble (solo type='inmueble'): el propietario pidió poder
    // registrar que está alquilado y que eso alimente el calendario (cobro
    // mensual + renovación del contrato) como sugerencias editables, igual
    // que ya pasa con la cuota de una hipoteca — ver CALENDAR_CATEGORIES
    // 'alquiler'/'contrato' y /api/v1/calendar/suggestions.
    propertyIsRented: integer('property_is_rented', { mode: 'boolean' }).notNull().default(false),
    propertyRentalType: text('property_rental_type'), // ver PROPERTY_RENTAL_TYPES
    propertyRentAmountCents: integer('property_rent_amount_cents'),
    propertyRentCollectionDay: integer('property_rent_collection_day'), // día del mes en que se suele cobrar (1-28)
    propertyRentalContractDate: text('property_rental_contract_date'), // 'YYYY-MM-DD', firma del contrato
    // Cada cuánto se renueva el contrato: un valor (p. ej. 5) + una unidad
    // (ver RENTAL_RENEWAL_UNITS). Si la unidad es null (datos previos a este
    // campo), se interpreta como 'months' para no perder lo ya guardado.
    propertyRentalRenewalMonths: integer('property_rental_renewal_months'),
    propertyRentalRenewalUnit: text('property_rental_renewal_unit'),
    // Próxima fecha en que toca pagar el IBI (independiente de si está
    // alquilado): ancla de una serie anual de calendario, con aviso previo
    // configurable vía reminder_templates (evento 'ibi_payment'). Algunos
    // ayuntamientos permiten fraccionarlo en dos recibos: si hay segunda
    // fecha, se crea una segunda serie independiente con su propio aviso.
    // Formato 'MM-DD', sin año: el IBI se cobra cada año en el mismo día, así
    // que pedir un año concreto no tiene sentido (ver migración 0022, que
    // convirtió los valores previos de 'YYYY-MM-DD' a 'MM-DD').
    propertyIbiPaymentDate: text('property_ibi_payment_date'),
    propertyIbiPaymentDate2: text('property_ibi_payment_date_2'), // segundo plazo (opcional)
    archivedAt: integer('archived_at', { mode: 'timestamp_ms' }),
    createdAt: integer('created_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
  },
  (table) => [index('assets_user_id_idx').on(table.userId)],
);

// Histórico híbrido (DECISIONES.md bloque 2): filas de solo-inserción
// (nunca se borran ni se sobrescriben) con `asOfDate` (fecha efectiva del
// valor, puede ser retroactiva) y `enteredAt` (cuándo se registró el dato) —
// la diferencia entre ambas es la propia auditoría de ediciones
// retroactivas, sin necesidad de una tabla de auditoría separada.
export const assetValuations = sqliteTable(
  'asset_valuations',
  {
    id: text('id').primaryKey(),
    assetId: text('asset_id')
      .notNull()
      .references(() => assets.id, { onDelete: 'cascade' }),
    valueCents: integer('value_cents').notNull(),
    asOfDate: text('as_of_date').notNull(), // 'YYYY-MM-DD'
    source: text('source').notNull().default('manual'), // 'manual' | 'snapshot'
    note: text('note'),
    enteredAt: integer('entered_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
  },
  (table) => [
    index('asset_valuations_asset_id_idx').on(table.assetId),
    index('asset_valuations_as_of_idx').on(table.assetId, table.asOfDate),
  ],
);

// Interés fijo, variable (índice + diferencial) o mixto — el caso típico de
// una hipoteca española. Tipo/diferencial/descuento se guardan en puntos
// básicos (1 pb = 0.01%) para no arrastrar decimales: 3.25% = 325.
export const INTEREST_RATE_TYPES = ['fixed', 'variable', 'mixed'] as const;
export type InterestRateType = (typeof INTEREST_RATE_TYPES)[number];

// Elección explícita del usuario (DECISIONES propietario 2026-12-20), no una
// inferencia automática a partir de qué campos están rellenos: 'auto' calcula
// el saldo pendiente solo por amortización francesa cada vez que se consulta
// (requiere condiciones completas del préstamo); 'manual' exige que el
// usuario siga registrando valoraciones, como hasta ahora.
export const LIABILITY_TRACKING_MODES = ['manual', 'auto'] as const;
export type LiabilityTrackingMode = (typeof LIABILITY_TRACKING_MODES)[number];

export const liabilities = sqliteTable(
  'liabilities',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    name: text('name').notNull(),
    type: text('type').notNull(), // ver LIABILITY_TYPES
    ownershipPermille: integer('ownership_permille').notNull().default(1000),
    linkedAssetId: text('linked_asset_id').references(() => assets.id, { onDelete: 'set null' }), // ej. hipoteca de un inmueble
    icon: text('icon'), // ver ICON_OPTIONS; null = usar LIABILITY_TYPE_ICONS[type]
    notes: text('notes'),
    trackingMode: text('tracking_mode').notNull().default('manual'), // ver LIABILITY_TRACKING_MODES
    // Condiciones del préstamo, todas opcionales ('otro' normalmente no las
    // tiene; en modo 'auto' son obligatorias, validado en Zod). Cuando el
    // modo es 'auto', el saldo pendiente se calcula solo por amortización
    // francesa (ver packages/wealth/src/amortization.ts) en vez de depender
    // de que el usuario registre una valoración manual cada vez.
    bank: text('bank'),
    interestRateType: text('interest_rate_type'), // ver INTEREST_RATE_TYPES
    interestRateBasisPoints: integer('interest_rate_basis_points'), // tipo nominal vigente
    referenceIndexName: text('reference_index_name'), // p.ej. 'euribor'; solo variable/mixto
    spreadBasisPoints: integer('spread_basis_points'), // diferencial sobre el índice; solo variable/mixto
    originalAmountCents: integer('original_amount_cents'), // capital concedido en origen
    termYears: integer('term_years'),
    fixedPeriodYears: integer('fixed_period_years'), // solo interestRateType='mixed': años iniciales a tipo fijo (interestRateBasisPoints); el resto del plazo es variable (referenceIndexName + spreadBasisPoints)
    startDate: text('start_date'), // 'YYYY-MM-DD'
    reviewDate: text('review_date'), // 'YYYY-MM-DD'; próxima revisión (p.ej. del tipo de interés), ver syncLiabilityReviewCalendarEntries
    archivedAt: integer('archived_at', { mode: 'timestamp_ms' }),
    createdAt: integer('created_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
  },
  (table) => [index('liabilities_user_id_idx').on(table.userId)],
);

// Bonificaciones: descuentos sobre el tipo de interés condicionados a
// cumplir requisitos (nómina domiciliada, seguros, tarjeta, recibos
// domiciliados...). Varias por pasivo, por eso es tabla propia; `active`
// refleja si el usuario la cumple ahora mismo y entra en el cálculo del
// tipo efectivo de la amortización automática.
export const liabilityBonifications = sqliteTable(
  'liability_bonifications',
  {
    id: text('id').primaryKey(),
    liabilityId: text('liability_id')
      .notNull()
      .references(() => liabilities.id, { onDelete: 'cascade' }),
    label: text('label').notNull(), // ej. "Nómina domiciliada", "Tarjeta de crédito"
    discountBasisPoints: integer('discount_basis_points').notNull(),
    active: integer('active', { mode: 'boolean' }).notNull().default(true),
    notes: text('notes'), // detalle del requisito, p.ej. "gasto mínimo 300€/mes"
    createdAt: integer('created_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
  },
  (table) => [index('liability_bonifications_liability_id_idx').on(table.liabilityId)],
);

// Pólizas de seguro: sección propia dentro de la ficha de un activo (o de un
// pasivo, p.ej. seguro de vida exigido por la hipoteca), varias por activo,
// por eso es tabla propia (igual que liabilityBonifications). Alimenta
// directamente el calendario (pago de la prima + vencimiento/renovación) al
// crearla, sin sugerencia aparte que haya que confirmar — ver
// apps/web/src/lib/calendar.ts createInsuranceCalendarEntries.
export const INSURANCE_PAYMENT_FREQUENCIES = ['monthly', 'yearly'] as const;
export type InsurancePaymentFrequency = (typeof INSURANCE_PAYMENT_FREQUENCIES)[number];

// Categoría de la póliza: determina qué plantilla de aviso de renovación
// (reminder_templates, scope='insurance_category') se le aplica por defecto.
export const INSURANCE_CATEGORIES = ['hogar', 'vida', 'coche', 'salud', 'decesos', 'otro'] as const;
export type InsuranceCategory = (typeof INSURANCE_CATEGORIES)[number];

export const insurancePolicies = sqliteTable(
  'insurance_policies',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    assetId: text('asset_id').references(() => assets.id, { onDelete: 'cascade' }),
    liabilityId: text('liability_id').references(() => liabilities.id, { onDelete: 'cascade' }),
    name: text('name').notNull(), // ej. "Seguro de hogar", "Seguro de vida"
    category: text('category'), // ver INSURANCE_CATEGORIES; null = sin plantilla de aviso automática
    insurer: text('insurer'), // compañía aseguradora
    policyNumber: text('policy_number'),
    premiumCents: integer('premium_cents').notNull(),
    paymentFrequency: text('payment_frequency').notNull().default('yearly'), // ver INSURANCE_PAYMENT_FREQUENCIES
    startDate: text('start_date'), // 'YYYY-MM-DD'
    renewalDate: text('renewal_date').notNull(), // 'YYYY-MM-DD', próximo vencimiento/renovación
    autoRenews: integer('auto_renews', { mode: 'boolean' }).notNull().default(true), // si no, es un vencimiento único (no recurrente)
    notes: text('notes'),
    archivedAt: integer('archived_at', { mode: 'timestamp_ms' }),
    createdAt: integer('created_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
  },
  (table) => [index('insurance_policies_user_id_idx').on(table.userId), index('insurance_policies_asset_id_idx').on(table.assetId)],
);

export const liabilityValuations = sqliteTable(
  'liability_valuations',
  {
    id: text('id').primaryKey(),
    liabilityId: text('liability_id')
      .notNull()
      .references(() => liabilities.id, { onDelete: 'cascade' }),
    // Saldo pendiente (siempre positivo) a la fecha indicada.
    valueCents: integer('value_cents').notNull(),
    asOfDate: text('as_of_date').notNull(),
    source: text('source').notNull().default('manual'),
    note: text('note'),
    enteredAt: integer('entered_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
  },
  (table) => [
    index('liability_valuations_liability_id_idx').on(table.liabilityId),
    index('liability_valuations_as_of_idx').on(table.liabilityId, table.asOfDate),
  ],
);

// Movimientos: ledger de transacciones. Las transferencias y aportaciones
// propias NO son ingreso/gasto (DECISIONES.md bloque 2); se distinguen por
// `type` y se excluyen explícitamente del cashflow en packages/wealth.
export const MOVEMENT_TYPES = [
  'income', // alquiler, dividendo, nómina ahorrada, etc. (ver `category`)
  'expense', // gasto corriente, IBI, comunidad, interés de hipoteca...
  'transfer', // movimiento entre activos propios: no es ingreso ni gasto
  'contribution', // aportación de dinero externo a un activo: no es rentabilidad
  'withdrawal', // retirada de dinero de un activo hacia fuera del patrimonio
  'mortgage_payment', // cuota de hipoteca: se divide en amortización + interés
] as const;
export type MovementType = (typeof MOVEMENT_TYPES)[number];

export const movements = sqliteTable(
  'movements',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    type: text('type').notNull(), // ver MOVEMENT_TYPES
    date: text('date').notNull(), // 'YYYY-MM-DD'
    amountCents: integer('amount_cents').notNull(), // positivo siempre; el signo lo da `type`
    assetId: text('asset_id').references(() => assets.id, { onDelete: 'set null' }),
    liabilityId: text('liability_id').references(() => liabilities.id, { onDelete: 'set null' }),
    // Solo para type='transfer': activo de destino (assetId es el origen).
    transferToAssetId: text('transfer_to_asset_id').references(() => assets.id, { onDelete: 'set null' }),
    // Solo para type='mortgage_payment': split amortización/interés; su suma
    // debe igualar amountCents (verificado en packages/wealth, no en D1).
    principalCents: integer('principal_cents'),
    interestCents: integer('interest_cents'),
    category: text('category'), // etiqueta libre: 'alquiler', 'ibi', 'nómina', ...
    note: text('note'),
    // Huella del contenido de la fila de origen (Fase 6, importación CSV):
    // null para un movimiento creado a mano. Permite reimportar el mismo CSV
    // sin duplicar — ver apps/web/src/lib/import-export.ts.
    importHash: text('import_hash'),
    createdAt: integer('created_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
  },
  (table) => [
    index('movements_user_id_idx').on(table.userId),
    index('movements_date_idx').on(table.userId, table.date),
    index('movements_import_hash_idx').on(table.userId, table.importHash),
  ],
);

// Preferencias del panel de patrimonio: modo privacidad y qué widgets se
// muestran/orden — "dashboard configurable" (fases/03-patrimonio.md). Una
// fila por usuario; se crea perezosamente con valores por defecto.
export const dashboardPreferences = sqliteTable('dashboard_preferences', {
  userId: text('user_id')
    .primaryKey()
    .references(() => users.id, { onDelete: 'cascade' }),
  privacyMode: integer('privacy_mode', { mode: 'boolean' }).notNull().default(false),
  // JSON: { widgetId: { visible: boolean, order: number } }
  widgetsJson: text('widgets_json'),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('subsec') * 1000)`),
});

// Fase 4 (calendario). Una serie describe la regla (fecha de inicio,
// recurrencia, importe esperado); las ocurrencias son filas materializadas,
// una por fecha, con su propio estado — así "editar una serie" puede
// regenerar solo las ocurrencias futuras no completadas/no editadas
// individualmente, sin tocar el histórico (fases/04-calendario.md).
export const CALENDAR_CATEGORIES = [
  'alquiler',
  'ibi',
  'comunidad',
  'hipoteca',
  'revision_tipo',
  'vencimiento',
  'seguro',
  'preaviso',
  'mantenimiento',
  'contrato',
  'aportacion',
  'deposito',
  'dividendo',
  'impuesto',
  'objetivo',
  'libre',
] as const;
export type CalendarCategory = (typeof CALENDAR_CATEGORIES)[number];

export const CALENDAR_FREQUENCIES = ['none', 'daily', 'weekly', 'monthly', 'yearly'] as const;
export type CalendarFrequency = (typeof CALENDAR_FREQUENCIES)[number];

export const CALENDAR_SOURCES = ['manual', 'suggested'] as const;
export type CalendarSource = (typeof CALENDAR_SOURCES)[number];

// Efecto de caja esperado de la serie, para la previsión y para el tipo de
// movimiento por defecto al confirmar una ocurrencia (packages/calendar). No
// se deriva de `category` (p. ej. "mantenimiento" puede ser gasto o, más
// raro, un cobro de garantía) para no asumir un mapeo que pueda ser erróneo.
export const CALENDAR_CASHFLOW_KINDS = ['income', 'expense', 'contribution', 'none'] as const;
export type CalendarCashflowKind = (typeof CALENDAR_CASHFLOW_KINDS)[number];

export const calendarSeries = sqliteTable(
  'calendar_series',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    title: text('title').notNull(),
    category: text('category').notNull(), // ver CALENDAR_CATEGORIES
    assetId: text('asset_id').references(() => assets.id, { onDelete: 'set null' }),
    liabilityId: text('liability_id').references(() => liabilities.id, { onDelete: 'set null' }),
    amountCents: integer('amount_cents'), // importe esperado por defecto; una ocurrencia puede sobrescribirlo
    cashflowKind: text('cashflow_kind').notNull().default('expense'), // ver CALENDAR_CASHFLOW_KINDS
    amountCertain: integer('amount_certain', { mode: 'boolean' }).notNull().default(true),
    dateCertain: integer('date_certain', { mode: 'boolean' }).notNull().default(true),
    startDate: text('start_date').notNull(), // 'YYYY-MM-DD', primera ocurrencia
    freq: text('freq').notNull().default('none'), // ver CALENDAR_FREQUENCIES
    intervalCount: integer('interval_count').notNull().default(1),
    endMode: text('end_mode').notNull().default('never'), // 'never' | 'count' | 'until'
    endCount: integer('end_count'),
    endUntil: text('end_until'), // 'YYYY-MM-DD'
    source: text('source').notNull().default('manual'), // ver CALENDAR_SOURCES
    templateKey: text('template_key'), // referencia a la sugerencia que la originó, si aplica
    // Anticipación del aviso (email) específica de esta serie, en días;
    // null = usar el valor global de calendarPreferences.reminderDaysBefore.
    // Se rellena al crear la serie a partir de reminderTemplates (ver
    // apps/web/src/lib/calendar.ts), y el propio usuario puede ajustarla allí
    // después sin afectar al resto de series.
    reminderLeadDays: integer('reminder_lead_days'),
    notes: text('notes'),
    archivedAt: integer('archived_at', { mode: 'timestamp_ms' }), // cancelar la serie completa: nunca se borra, conserva ocurrencias
    createdAt: integer('created_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
  },
  (table) => [index('calendar_series_user_id_idx').on(table.userId)],
);

export const CALENDAR_OCCURRENCE_STATUSES = [
  'previsto',
  'confirmado',
  'pendiente',
  'en_curso',
  'completado',
  'vencido',
  'pospuesto',
  'cancelado',
] as const;
export type CalendarOccurrenceStatus = (typeof CALENDAR_OCCURRENCE_STATUSES)[number];

export const calendarOccurrences = sqliteTable(
  'calendar_occurrences',
  {
    id: text('id').primaryKey(),
    seriesId: text('series_id')
      .notNull()
      .references(() => calendarSeries.id, { onDelete: 'cascade' }),
    // Denormalizado desde la serie para poder aislar por usuario en el WHERE
    // de cada consulta sin JOIN (mismo patrón que el resto de Fase 3).
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    date: text('date').notNull(), // 'YYYY-MM-DD', fecha efectiva (puede diferir de originalDate si se pospuso)
    originalDate: text('original_date').notNull(), // fecha generada por la regla; permite detectar huecos al regenerar
    amountCents: integer('amount_cents'), // sobrescribe el de la serie si no es null
    // Estado operativo (ver CALENDAR_OCCURRENCE_STATUSES). "vencido" se puede
    // derivar en lectura (fecha pasada + no completado/cancelado) además de
    // guardarse aquí explícitamente tras un job de actualización.
    status: text('status').notNull().default('previsto'),
    isException: integer('is_exception', { mode: 'boolean' }).notNull().default(false),
    movementId: text('movement_id').references(() => movements.id, { onDelete: 'set null' }),
    note: text('note'),
    createdAt: integer('created_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
  },
  (table) => [
    index('calendar_occurrences_user_id_idx').on(table.userId),
    index('calendar_occurrences_date_idx').on(table.userId, table.date),
    index('calendar_occurrences_series_id_idx').on(table.seriesId),
    // Unicidad transaccional: una ocurrencia solo puede conciliarse con un
    // movimiento real una vez (evita duplicar al confirmar dos veces).
    uniqueIndex('calendar_occurrences_movement_id_unique').on(table.movementId),
  ],
);

// Plantillas de aviso (propietario, 2026-12-28): en vez de una única
// anticipación global, el usuario define cuántos días antes avisar para un
// tipo de evento, por tipo de activo ('asset_type', p.ej. 'inmueble') o por
// categoría de póliza de seguro ('insurance_category', p.ej. 'hogar'). Al
// crear la serie de calendario correspondiente (ver
// apps/web/src/lib/calendar.ts) se busca la plantilla activa que encaje y se
// copia su leadDays a calendarSeries.reminderLeadDays. Cada usuario tiene sus
// propias filas (creadas perezosamente con los valores por defecto del
// propietario la primera vez que hacen falta — ensureDefaultReminderTemplates)
// para que pueda editarlas sin afectar a otros usuarios.
export const REMINDER_TEMPLATE_SCOPES = ['asset_type', 'insurance_category'] as const;
export type ReminderTemplateScope = (typeof REMINDER_TEMPLATE_SCOPES)[number];

export const REMINDER_EVENT_TYPES = ['rental_contract_end', 'rental_price_review', 'ibi_payment', 'insurance_renewal'] as const;
export type ReminderEventType = (typeof REMINDER_EVENT_TYPES)[number];

export const reminderTemplates = sqliteTable(
  'reminder_templates',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    scope: text('scope').notNull(), // ver REMINDER_TEMPLATE_SCOPES
    scopeValue: text('scope_value').notNull(), // ver ASSET_TYPES o INSURANCE_CATEGORIES según scope
    eventType: text('event_type').notNull(), // ver REMINDER_EVENT_TYPES
    label: text('label').notNull(),
    leadDays: integer('lead_days').notNull(),
    active: integer('active', { mode: 'boolean' }).notNull().default(true),
    createdAt: integer('created_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
  },
  (table) => [
    index('reminder_templates_user_id_idx').on(table.userId),
    uniqueIndex('reminder_templates_unique').on(table.userId, table.scope, table.scopeValue, table.eventType),
  ],
);

// Preferencias de recordatorios: zona horaria del usuario, anticipación y
// resúmenes. Una fila por usuario, creada perezosamente.
export const calendarPreferences = sqliteTable('calendar_preferences', {
  userId: text('user_id')
    .primaryKey()
    .references(() => users.id, { onDelete: 'cascade' }),
  timezone: text('timezone').notNull().default('Europe/Madrid'),
  reminderDaysBefore: integer('reminder_days_before').notNull().default(3),
  emailRemindersEnabled: integer('email_reminders_enabled', { mode: 'boolean' }).notNull().default(true),
  weeklySummaryEnabled: integer('weekly_summary_enabled', { mode: 'boolean' }).notNull().default(false),
  monthlySummaryEnabled: integer('monthly_summary_enabled', { mode: 'boolean' }).notNull().default(true),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('subsec') * 1000)`),
});

// Registro de envíos para deduplicar (no repetir el mismo recordatorio) y
// controlar reintentos tras un fallo del proveedor de email.
export const CALENDAR_REMINDER_KINDS = ['occurrence', 'weekly_summary', 'monthly_summary'] as const;
export type CalendarReminderKind = (typeof CALENDAR_REMINDER_KINDS)[number];

export const calendarReminderLog = sqliteTable(
  'calendar_reminder_log',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    kind: text('kind').notNull(), // ver CALENDAR_REMINDER_KINDS
    occurrenceId: text('occurrence_id').references(() => calendarOccurrences.id, { onDelete: 'cascade' }),
    // Clave de deduplicación: para 'occurrence' es su fecha de vencimiento;
    // para los resúmenes, el lunes de la semana o el día 1 del mes, en
    // 'YYYY-MM-DD'. Única por (usuario, tipo, ocurrencia, periodo).
    scheduledFor: text('scheduled_for').notNull(),
    status: text('status').notNull().default('sent'), // 'sent' | 'failed'
    attempts: integer('attempts').notNull().default(1),
    sentAt: integer('sent_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
  },
  (table) => [
    index('calendar_reminder_log_user_id_idx').on(table.userId),
    uniqueIndex('calendar_reminder_log_dedup_unique').on(table.userId, table.kind, table.occurrenceId, table.scheduledFor),
  ],
);

// Fase 6 (objetivos y documentos).
export const GOAL_TYPES = ['financial_freedom', 'passive_income', 'net_worth', 'savings', 'debt_reduction', 'custom'] as const;
export type GoalType = (typeof GOAL_TYPES)[number];

// Fuente del valor "actual" del objetivo: 'net_worth'/'total_debt' se calculan
// en vivo a partir del propio patrimonio (packages/wealth); 'manual' es un
// progreso que el usuario actualiza él mismo (p. ej. un objetivo personalizado
// sin activo/pasivo asociado). Nunca se inventa una fórmula (p. ej. "25x
// gastos anuales" para libertad financiera): el usuario fija su propio
// `targetCents`.
export const GOAL_METRICS = ['net_worth', 'total_debt', 'manual'] as const;
export type GoalMetric = (typeof GOAL_METRICS)[number];

export const GOAL_DIRECTIONS = ['increase', 'decrease'] as const;
export type GoalDirection = (typeof GOAL_DIRECTIONS)[number];

export const goals = sqliteTable(
  'goals',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    title: text('title').notNull(),
    type: text('type').notNull(), // ver GOAL_TYPES
    metric: text('metric').notNull(), // ver GOAL_METRICS
    direction: text('direction').notNull(), // ver GOAL_DIRECTIONS
    // Valor de la métrica en el momento de crear el objetivo: línea base para
    // calcular el progreso (packages/goals), ya que "aumentar desde X hasta Y"
    // y "reducir desde X hasta Y" necesitan un punto de partida fijo.
    startCents: integer('start_cents').notNull(),
    targetCents: integer('target_cents').notNull(),
    targetDate: text('target_date'), // 'YYYY-MM-DD', opcional
    // Solo se usa y se puede actualizar si metric = 'manual'.
    manualCurrentCents: integer('manual_current_cents'),
    // Hipótesis EXPLÍCITA del usuario para la simulación (packages/goals):
    // aportación mensual asumida. Nunca una rentabilidad de mercado inventada
    // por defecto — el campo de crecimiento mensual, si se rellena, es
    // también una hipótesis que escribe el propio usuario.
    monthlyContributionCents: integer('monthly_contribution_cents'),
    monthlyGrowthPermille: integer('monthly_growth_permille'),
    notes: text('notes'),
    archivedAt: integer('archived_at', { mode: 'timestamp_ms' }),
    createdAt: integer('created_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
  },
  (table) => [index('goals_user_id_idx').on(table.userId)],
);

// Documentos privados en R2; esta tabla solo guarda metadatos (nunca el
// contenido). "Eliminación coherente" (DECISIONES.md bloque 5): borrar la
// fila sin borrar el objeto R2, o al revés, dejaría basura o un enlace roto —
// ver apps/web/src/lib/documents.ts, que siempre borra ambos a la vez.
export const DOCUMENT_CATEGORIES = ['poliza', 'contrato', 'hipoteca', 'factura', 'recibo', 'escritura', 'foto', 'video', 'otro'] as const;
export type DocumentCategory = (typeof DOCUMENT_CATEGORIES)[number];

export const documents = sqliteTable(
  'documents',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    filename: text('filename').notNull(),
    mimeType: text('mime_type').notNull(),
    sizeBytes: integer('size_bytes').notNull(),
    category: text('category').notNull().default('otro'), // ver DOCUMENT_CATEGORIES
    // Carpeta virtual (texto libre, p. ej. "Piso Mallorca/Seguros"): no hay
    // jerarquía real en R2, solo una etiqueta mostrada como ruta.
    folder: text('folder'),
    assetId: text('asset_id').references(() => assets.id, { onDelete: 'set null' }),
    liabilityId: text('liability_id').references(() => liabilities.id, { onDelete: 'set null' }),
    // Clave del objeto en el bucket R2 (prefijo por usuario, ver documents.ts); nunca se expone directamente al cliente.
    r2Key: text('r2_key').notNull(),
    archivedAt: integer('archived_at', { mode: 'timestamp_ms' }),
    createdAt: integer('created_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
  },
  (table) => [index('documents_user_id_idx').on(table.userId), uniqueIndex('documents_r2_key_unique').on(table.r2Key)],
);

// Estado del onboarding guiado y saltable (DECISIONES.md bloque 6): una fila
// por usuario, creada perezosamente la primera vez que se consulta.
export const onboardingState = sqliteTable('onboarding_state', {
  userId: text('user_id')
    .primaryKey()
    .references(() => users.id, { onDelete: 'cascade' }),
  completedAt: integer('completed_at', { mode: 'timestamp_ms' }),
  skippedAt: integer('skipped_at', { mode: 'timestamp_ms' }),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('subsec') * 1000)`),
});

// Fase 7 (IA). Fila única (`id = 'global'`): el corte de gasto y el
// interruptor general son globales a toda la instancia, no por usuario
// (DECISIONES.md bloque 5: "corte global de gasto IA configurable"). Por
// defecto todo desactivado: mientras no haya un proveedor real revisado
// (tratamiento, retención, entrenamiento con datos del usuario) y
// autorización explícita del propietario, el módulo permanece apagado
// (IMPLEMENTATION_PLAN.md: "si falta una credencial, mantener módulo
// desactivado y documentar bloqueo").
export const aiSettings = sqliteTable('ai_settings', {
  id: text('id').primaryKey().default('global'),
  enabled: integer('enabled', { mode: 'boolean' }).notNull().default(false),
  extractionEnabled: integer('extraction_enabled', { mode: 'boolean' }).notNull().default(false),
  assistantEnabled: integer('assistant_enabled', { mode: 'boolean' }).notNull().default(false),
  provider: text('provider').notNull().default('mock'), // 'mock' en desarrollo; ver packages/ai
  monthlyBudgetCents: integer('monthly_budget_cents').notNull().default(0),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(unixepoch('subsec') * 1000)`),
});

// Registro de consumo para el corte de gasto global: se suma por mes
// calendario (`createdAt`) contra `aiSettings.monthlyBudgetCents`, nunca por
// cuota comercial individual (DECISIONES.md: "sin cuotas comerciales de
// uso").
export const AI_FEATURES = ['extraction', 'assistant'] as const;
export type AIFeature = (typeof AI_FEATURES)[number];

export const aiUsageLog = sqliteTable(
  'ai_usage_log',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    feature: text('feature').notNull(), // ver AI_FEATURES
    estimatedCostCents: integer('estimated_cost_cents').notNull(),
    createdAt: integer('created_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
  },
  (table) => [index('ai_usage_log_created_at_idx').on(table.createdAt)],
);

export const AI_EXTRACTION_STATUSES = ['pending_review', 'confirmed', 'rejected'] as const;
export type AIExtractionStatus = (typeof AI_EXTRACTION_STATUSES)[number];

// Una fila por intento de extracción sobre un documento. `contentHash`
// identifica el documento+proveedor para detectar que ya se extrajo antes
// (DECISIONES.md: evitar duplicados); `proposedFields`/`evidence` son JSON en
// texto porque son estructuras variables según el tipo de documento, nunca
// se aplican a `movements`/`goals` hasta que el usuario confirma
// explícitamente (`appliedMovementId` queda null hasta entonces).
export const documentExtractions = sqliteTable(
  'document_extractions',
  {
    id: text('id').primaryKey(),
    documentId: text('document_id')
      .notNull()
      .references(() => documents.id, { onDelete: 'cascade' }),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    status: text('status').notNull().default('pending_review'), // ver AI_EXTRACTION_STATUSES
    confidencePermille: integer('confidence_permille').notNull(),
    evidenceJson: text('evidence_json').notNull(), // string[] JSON: fragmentos citados del documento
    proposedFieldsJson: text('proposed_fields_json').notNull(), // Record<string, string|number|null> JSON
    contentHash: text('content_hash').notNull(),
    appliedMovementId: text('applied_movement_id').references(() => movements.id, { onDelete: 'set null' }),
    createdAt: integer('created_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
    reviewedAt: integer('reviewed_at', { mode: 'timestamp_ms' }),
  },
  (table) => [index('document_extractions_document_id_idx').on(table.documentId), index('document_extractions_content_hash_idx').on(table.contentHash)],
);

export const AI_PROPOSAL_STATUSES = ['pending', 'confirmed', 'rejected', 'expired'] as const;
export type AIProposalStatus = (typeof AI_PROPOSAL_STATUSES)[number];

export const AI_OPERATION_TYPES = ['create_movement', 'none'] as const;
export type AIOperationType = (typeof AI_OPERATION_TYPES)[number];

// Propuesta del asistente web: nunca escribe nada por sí misma.
// `operationPayload` se revalida por completo contra el mismo esquema Zod
// que el formulario manual al confirmar (packages/validation `createMovementSchema`), así que una inyección de instrucciones en el mensaje del
// usuario como máximo produce una propuesta que el usuario debe confirmar a
// mano, y que se rechaza igual que cualquier dato manual inválido.
export const aiAssistantProposals = sqliteTable(
  'ai_assistant_proposals',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    operationType: text('operation_type').notNull(), // ver AI_OPERATION_TYPES
    operationPayloadJson: text('operation_payload_json'), // null si operationType = 'none'
    answerText: text('answer_text').notNull(),
    status: text('status').notNull().default('pending'), // ver AI_PROPOSAL_STATUSES
    appliedMovementId: text('applied_movement_id').references(() => movements.id, { onDelete: 'set null' }),
    createdAt: integer('created_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
    expiresAt: integer('expires_at', { mode: 'timestamp_ms' }).notNull(),
  },
  (table) => [index('ai_assistant_proposals_user_id_idx').on(table.userId)],
);

// Fase 8 (colaboradores). DECISIONES.md bloque 4: "administración interna,
// sin portal de proveedor" — un colaborador es un registro que gestiona el
// propietario (nunca el propio proveedor, que no tiene cuenta ni acceso),
// y nunca se activa solo ni se inventa: `active` nace en `false` y solo el
// propietario lo cambia tras un acuerdo comercial y jurídico real.
export const COLLABORATOR_CATEGORIES = ['seguros', 'financiacion', 'inversion', 'juridico', 'fiscal', 'mantenimiento', 'inmobiliario', 'alquiler'] as const;
export type CollaboratorCategory = (typeof COLLABORATOR_CATEGORIES)[number];

export const collaborators = sqliteTable(
  'collaborators',
  {
    id: text('id').primaryKey(),
    name: text('name').notNull(),
    category: text('category').notNull(), // ver COLLABORATOR_CATEGORIES
    // JSON de códigos de país ISO-3166 alpha-2, p. ej. '["ES"]'. Configurable, no limitado a España, aunque hoy solo tiene sentido ahí.
    countryCoverageJson: text('country_coverage_json').notNull().default('["ES"]'),
    // JSON opcional de región/provincia/municipio (texto libre), más fino que el país.
    regionCoverageJson: text('region_coverage_json'),
    active: integer('active', { mode: 'boolean' }).notNull().default(false),
    notes: text('notes'),
    createdAt: integer('created_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
  },
  (table) => [index('collaborators_category_idx').on(table.category)],
);

export const COLLABORATOR_AGREEMENT_TYPES = ['none', 'fixed', 'percentage', 'per_lead', 'per_contract', 'renewal'] as const;
export type CollaboratorAgreementType = (typeof COLLABORATOR_AGREEMENT_TYPES)[number];

// El propietario negocia los acuerdos (DECISIONES.md): esta tabla solo
// registra lo ya negociado, nunca propone ni calcula una comisión.
export const collaboratorAgreements = sqliteTable(
  'collaborator_agreements',
  {
    id: text('id').primaryKey(),
    collaboratorId: text('collaborator_id')
      .notNull()
      .references(() => collaborators.id, { onDelete: 'cascade' }),
    type: text('type').notNull(), // ver COLLABORATOR_AGREEMENT_TYPES
    amountCents: integer('amount_cents'), // 'fixed' | 'per_lead' | 'per_contract'
    percentagePermille: integer('percentage_permille'), // 'percentage'
    validFrom: text('valid_from').notNull(), // 'YYYY-MM-DD'
    validUntil: text('valid_until'),
    conditions: text('conditions'),
    createdAt: integer('created_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
  },
  (table) => [index('collaborator_agreements_collaborator_id_idx').on(table.collaboratorId)],
);

// Reglas de aparición contextual (DECISIONES.md: "sin ranking por
// comisión"): `displayOrder` es un valor manual sin relación con ningún
// importe de `collaboratorAgreements`, y esta tabla nunca se cruza con esa
// en la consulta que decide qué se muestra al usuario.
export const collaboratorRules = sqliteTable(
  'collaborator_rules',
  {
    id: text('id').primaryKey(),
    collaboratorId: text('collaborator_id')
      .notNull()
      .references(() => collaborators.id, { onDelete: 'cascade' }),
    assetType: text('asset_type'), // ver ASSET_TYPES; null = no restringido por tipo de activo
    liabilityType: text('liability_type'), // ver LIABILITY_TYPES; null = no restringido por tipo de pasivo
    hidden: integer('hidden', { mode: 'boolean' }).notNull().default(false),
    displayOrder: integer('display_order').notNull().default(0),
    createdAt: integer('created_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
  },
  (table) => [index('collaborator_rules_collaborator_id_idx').on(table.collaboratorId)],
);

export const COLLABORATOR_REQUEST_STATUSES = ['solicitado', 'contactado', 'oferta', 'contratado', 'rechazado'] as const;
export type CollaboratorRequestStatus = (typeof COLLABORATOR_REQUEST_STATUSES)[number];

// Solicitud interna voluntaria (DECISIONES.md): `sharedFieldsJson` es una
// COPIA explícita y minimizada de los datos que el usuario decidió
// compartir en el momento de pedirla, nunca un enlace vivo a
// `assets`/`liabilities` — borrar o editar el activo después no cambia
// (ni revela más) lo ya compartido, y el colaborador nunca tiene acceso
// directo ni permanente al patrimonio del usuario.
export const collaboratorRequests = sqliteTable(
  'collaborator_requests',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    collaboratorId: text('collaborator_id')
      .notNull()
      .references(() => collaborators.id),
    assetId: text('asset_id').references(() => assets.id, { onDelete: 'set null' }),
    liabilityId: text('liability_id').references(() => liabilities.id, { onDelete: 'set null' }),
    sharedFieldsJson: text('shared_fields_json').notNull(), // Record<string, string|number|null> JSON, minimizado
    purpose: text('purpose').notNull(),
    status: text('status').notNull().default('solicitado'), // ver COLLABORATOR_REQUEST_STATUSES
    commissionCents: integer('commission_cents'), // solo si procede, sobre acuerdo ya confirmado
    createdAt: integer('created_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
  },
  (table) => [index('collaborator_requests_user_id_idx').on(table.userId), index('collaborator_requests_collaborator_id_idx').on(table.collaboratorId)],
);

// Atribución transparente de captación (DECISIONES.md: "enlaces/códigos de
// captación de usuarios por colaboradores"): un código por colaborador,
// capturado en `users.referredByCollaboratorCode` en el registro si el
// enlace lo incluía — nunca inferido ni reconstruido después.
export const collaboratorAttributionCodes = sqliteTable(
  'collaborator_attribution_codes',
  {
    id: text('id').primaryKey(),
    collaboratorId: text('collaborator_id')
      .notNull()
      .references(() => collaborators.id, { onDelete: 'cascade' }),
    code: text('code').notNull(),
    createdAt: integer('created_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
  },
  (table) => [uniqueIndex('collaborator_attribution_codes_code_unique').on(table.code)],
);

// Fase 9 (administración y lanzamiento). DECISIONES.md bloque 7: "feature
// flags globales/usuario/grupo" — se implementan global y por usuario;
// "grupo" se deja fuera a propósito (CLAUDE.md: "no introducir complejidad
// por anticipación") porque todavía no existe ningún concepto de grupo de
// usuarios en la aplicación al que atar ese alcance.
export const FEATURE_FLAG_SCOPES = ['global', 'user'] as const;
export type FeatureFlagScope = (typeof FEATURE_FLAG_SCOPES)[number];

export const featureFlags = sqliteTable(
  'feature_flags',
  {
    id: text('id').primaryKey(),
    key: text('key').notNull(),
    scope: text('scope').notNull(), // ver FEATURE_FLAG_SCOPES
    // null para 'global'; id de usuario para 'user'.
    scopeId: text('scope_id'),
    enabled: integer('enabled', { mode: 'boolean' }).notNull().default(false),
    createdAt: integer('created_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
  },
  (table) => [uniqueIndex('feature_flags_key_scope_scope_id_unique').on(table.key, table.scope, table.scopeId)],
);

// Auditoría de la aplicación principal (DECISIONES.md bloque 7: "auditoría
// de accesos, cambios, administración, consentimientos e IA, minimizada y
// protegida"), distinta de `admin_audit` (propia del panel de leads
// anterior): `detail` es siempre texto corto no sensible, nunca una copia
// del contenido real (ninguna cifra de patrimonio, ningún documento).
export const auditLog = sqliteTable(
  'audit_log',
  {
    id: text('id').primaryKey(),
    actorUserId: text('actor_user_id'),
    actorEmail: text('actor_email').notNull(),
    action: text('action').notNull(),
    targetType: text('target_type'),
    targetId: text('target_id'),
    detail: text('detail'),
    createdAt: integer('created_at', { mode: 'timestamp_ms' })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
  },
  (table) => [index('audit_log_actor_user_id_idx').on(table.actorUserId), index('audit_log_created_at_idx').on(table.createdAt)],
);
