import { sql } from 'drizzle-orm';
import { integer, sqliteTable, text, index, uniqueIndex } from 'drizzle-orm/sqlite-core';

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
