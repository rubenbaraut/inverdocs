import { z } from 'zod';
import {
  ASSET_TYPES,
  LIABILITY_TYPES,
  INTEREST_RATE_TYPES,
  LIABILITY_TRACKING_MODES,
  MOVEMENT_TYPES,
  ICON_OPTIONS,
  PROPERTY_RENTAL_TYPES,
  INSURANCE_PAYMENT_FREQUENCIES,
  INSURANCE_CATEGORIES,
  RENTAL_RENEWAL_UNITS,
  SPANISH_PROVINCES,
} from '@inverdocs/database';

const DATE = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Fecha inválida (se espera YYYY-MM-DD)');
// El IBI se cobra cada año en el mismo día: no tiene sentido pedir un año
// concreto (se repite siempre), así que estos dos campos solo guardan mes y
// día.
const MONTH_DAY = z.string().regex(/^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/, 'Fecha inválida (se espera MM-DD)');
const OWNERSHIP_PERMILLE = z.number().int().min(0).max(1000);
const CENTS = z.number().int().min(0).max(1_000_000_000_00); // tope defensivo: 1.000M€
const BASIS_POINTS = z.number().int().min(0).max(100_00); // tope defensivo: 100% en puntos básicos
const TERM_YEARS = z.number().int().min(1).max(100);
// Lista cerrada (ver ICON_OPTIONS): nunca se guarda un emoji/texto arbitrario
// escrito a mano, solo uno de los ofrecidos en el selector.
const ICON = z.enum(ICON_OPTIONS);

// Ficha de inmueble (solo aplica a type='inmueble'; opcional a nivel de Zod
// porque el usuario puede ir rellenándola poco a poco).
const propertyDetailsShape = {
  propertyAddress: z.string().trim().max(300).optional(),
  propertyMunicipality: z.string().trim().max(150).optional(),
  propertyProvince: z.enum(SPANISH_PROVINCES).optional(),
  propertySizeM2: z.number().positive().max(100_000).optional(),
  propertyRooms: z.number().int().min(0).max(100).optional(),
  propertyHasElevator: z.boolean().optional(),
  propertyYearBuilt: z.number().int().min(1800).max(2100).optional(),
  propertyRenovationCostCents: CENTS.optional(),
  propertyIbiCents: CENTS.optional(),
  propertyWasteTaxCents: CENTS.optional(),
  propertyNotaryCostCents: CENTS.optional(),
  propertyRegistryCostCents: CENTS.optional(),
  propertyCommunityFeeCents: CENTS.optional(),
  propertyPurchaseTaxCents: CENTS.optional(),
  propertyAgencyFeeCents: CENTS.optional(),
  propertyMortgageFeesCents: CENTS.optional(),
  propertyFurnitureCents: CENTS.optional(),
  propertyAppraisalCostCents: CENTS.optional(),
};

// En la edición, el modal reenvía siempre el valor actual de cada campo:
// vacío significa "bórralo" (null), no "no toques esto" — por eso aquí,
// a diferencia de la creación, cada campo también acepta null.
const propertyDetailsUpdateShape = {
  propertyAddress: z.string().trim().max(300).nullable().optional(),
  propertyMunicipality: z.string().trim().max(150).nullable().optional(),
  propertyProvince: z.enum(SPANISH_PROVINCES).nullable().optional(),
  propertySizeM2: z.number().positive().max(100_000).nullable().optional(),
  propertyRooms: z.number().int().min(0).max(100).nullable().optional(),
  propertyHasElevator: z.boolean().nullable().optional(),
  propertyYearBuilt: z.number().int().min(1800).max(2100).nullable().optional(),
  propertyRenovationCostCents: CENTS.nullable().optional(),
  propertyIbiCents: CENTS.nullable().optional(),
  propertyWasteTaxCents: CENTS.nullable().optional(),
  propertyNotaryCostCents: CENTS.nullable().optional(),
  propertyRegistryCostCents: CENTS.nullable().optional(),
  propertyCommunityFeeCents: CENTS.nullable().optional(),
  propertyPurchaseTaxCents: CENTS.nullable().optional(),
  propertyAgencyFeeCents: CENTS.nullable().optional(),
  propertyMortgageFeesCents: CENTS.nullable().optional(),
  propertyFurnitureCents: CENTS.nullable().optional(),
  propertyAppraisalCostCents: CENTS.nullable().optional(),
  propertyIsRented: z.boolean().optional(),
  propertyRentalType: z.enum(PROPERTY_RENTAL_TYPES).nullable().optional(),
  propertyRentAmountCents: CENTS.nullable().optional(),
  propertyRentCollectionDay: z.number().int().min(1).max(28).nullable().optional(),
  propertyRentalContractDate: DATE.nullable().optional(),
  propertyRentalRenewalMonths: z.number().int().min(1).max(3650).nullable().optional(),
  propertyRentalRenewalUnit: z.enum(RENTAL_RENEWAL_UNITS).nullable().optional(),
  propertyIbiPaymentDate: MONTH_DAY.nullable().optional(),
  propertyIbiPaymentDate2: MONTH_DAY.nullable().optional(),
};

// Los inmuebles no tienen "Valor" (histórico manual de valoraciones): su
// valor oficial es siempre el precio de compra, así que no se les exige
// initialValueCents/asOfDate al crearlos, a cambio de purchasePriceCents y
// purchaseDate (ver DECISIONES de esta fase). El resto de tipos sigue
// exigiendo el valor inicial, como siempre.
export const createAssetSchema = z
  .object({
    name: z.string().trim().min(1).max(200),
    type: z.enum(ASSET_TYPES),
    ownershipPermille: OWNERSHIP_PERMILLE.default(1000),
    icon: ICON.optional(),
    notes: z.string().trim().max(2000).optional(),
    initialValueCents: CENTS.optional(),
    asOfDate: DATE.optional(),
    purchasePriceCents: CENTS.optional(),
    purchaseDate: DATE.optional(),
    ...propertyDetailsShape,
  })
  .superRefine((data, ctx) => {
    if (data.type === 'inmueble') {
      if (data.purchasePriceCents === undefined || data.purchaseDate === undefined) {
        ctx.addIssue({ code: 'custom', path: ['purchasePriceCents'], message: 'Los inmuebles requieren precio de compra y fecha de compra.' });
      }
    } else if (data.initialValueCents === undefined || data.asOfDate === undefined) {
      ctx.addIssue({ code: 'custom', path: ['initialValueCents'], message: 'Se requiere el valor inicial y su fecha.' });
    }
  });
export type CreateAssetInput = z.infer<typeof createAssetSchema>;

export const updateAssetSchema = z.object({
  name: z.string().trim().min(1).max(200).optional(),
  ownershipPermille: OWNERSHIP_PERMILLE.optional(),
  icon: ICON.nullable().optional(),
  notes: z.string().trim().max(2000).optional(),
  purchasePriceCents: CENTS.nullable().optional(),
  purchaseDate: DATE.nullable().optional(),
  estimatedValueCents: CENTS.nullable().optional(),
  estimatedValueDate: DATE.nullable().optional(),
  ...propertyDetailsUpdateShape,
});
export type UpdateAssetInput = z.infer<typeof updateAssetSchema>;

export const createAssetValuationSchema = z.object({
  valueCents: CENTS,
  asOfDate: DATE,
  note: z.string().trim().max(500).optional(),
});
export type CreateAssetValuationInput = z.infer<typeof createAssetValuationSchema>;

// Campos de condiciones del préstamo, comunes a crear y actualizar un
// pasivo: todos opcionales a nivel de Zod porque solo son obligatorios en
// combinación con trackingMode='auto' (ver los .superRefine más abajo).
const loanTermsShape = {
  bank: z.string().trim().max(200).optional(),
  interestRateType: z.enum(INTEREST_RATE_TYPES).optional(),
  interestRateBasisPoints: BASIS_POINTS.optional(),
  referenceIndexName: z.string().trim().max(50).optional(),
  spreadBasisPoints: BASIS_POINTS.optional(),
  originalAmountCents: CENTS.optional(),
  termYears: TERM_YEARS.optional(),
  // Solo aplica a interestRateType='mixed': años iniciales a tipo fijo.
  fixedPeriodYears: z.number().int().min(1).max(100).optional(),
  startDate: DATE.optional(),
  reviewDate: DATE.optional(),
};

const hasFullLoanTerms = (data: { interestRateType?: string; interestRateBasisPoints?: number; originalAmountCents?: number; termYears?: number; startDate?: string; fixedPeriodYears?: number }) =>
  data.interestRateType !== undefined &&
  data.interestRateBasisPoints !== undefined &&
  data.originalAmountCents !== undefined &&
  data.termYears !== undefined &&
  data.startDate !== undefined &&
  (data.interestRateType !== 'mixed' || data.fixedPeriodYears !== undefined);

export const createLiabilitySchema = z
  .object({
    name: z.string().trim().min(1).max(200),
    type: z.enum(LIABILITY_TYPES),
    ownershipPermille: OWNERSHIP_PERMILLE.default(1000),
    linkedAssetId: z.string().trim().min(1).max(100).optional(),
    icon: ICON.optional(),
    notes: z.string().trim().max(2000).optional(),
    trackingMode: z.enum(LIABILITY_TRACKING_MODES).default('manual'),
    ...loanTermsShape,
    // Solo obligatorios en modo manual (saldo pendiente inicial); en modo
    // 'auto' el saldo se calcula siempre por amortización, nunca se registra.
    initialValueCents: CENTS.optional(),
    asOfDate: DATE.optional(),
  })
  .superRefine((data, ctx) => {
    if (data.trackingMode === 'auto' && !hasFullLoanTerms(data)) {
      ctx.addIssue({ code: 'custom', path: ['trackingMode'], message: 'El modo automático requiere tipo de interés, tasa, capital concedido, plazo y fecha de inicio.' });
    }
    if (data.trackingMode === 'manual' && (data.initialValueCents === undefined || data.asOfDate === undefined)) {
      ctx.addIssue({ code: 'custom', path: ['initialValueCents'], message: 'El modo manual requiere el saldo pendiente inicial y su fecha.' });
    }
  });
export type CreateLiabilityInput = z.infer<typeof createLiabilitySchema>;

export const updateLiabilitySchema = z.object({
  name: z.string().trim().min(1).max(200).optional(),
  ownershipPermille: OWNERSHIP_PERMILLE.optional(),
  linkedAssetId: z.string().trim().min(1).max(100).nullable().optional(),
  icon: ICON.nullable().optional(),
  notes: z.string().trim().max(2000).optional(),
  trackingMode: z.enum(LIABILITY_TRACKING_MODES).optional(),
  ...loanTermsShape,
});
export type UpdateLiabilityInput = z.infer<typeof updateLiabilitySchema>;

export const createLiabilityValuationSchema = z.object({
  valueCents: CENTS,
  asOfDate: DATE,
  note: z.string().trim().max(500).optional(),
});
export type CreateLiabilityValuationInput = z.infer<typeof createLiabilityValuationSchema>;

export const createLiabilityBonificationSchema = z.object({
  label: z.string().trim().min(1).max(200),
  discountBasisPoints: BASIS_POINTS,
  active: z.boolean().default(true),
  notes: z.string().trim().max(500).optional(),
});
export type CreateLiabilityBonificationInput = z.infer<typeof createLiabilityBonificationSchema>;

export const updateLiabilityBonificationSchema = z.object({
  label: z.string().trim().min(1).max(200).optional(),
  discountBasisPoints: BASIS_POINTS.optional(),
  active: z.boolean().optional(),
  notes: z.string().trim().max(500).optional(),
});
export type UpdateLiabilityBonificationInput = z.infer<typeof updateLiabilityBonificationSchema>;

export const createMovementSchema = z
  .object({
    type: z.enum(MOVEMENT_TYPES),
    date: DATE,
    amountCents: CENTS,
    assetId: z.string().trim().min(1).max(100).optional(),
    liabilityId: z.string().trim().min(1).max(100).optional(),
    transferToAssetId: z.string().trim().min(1).max(100).optional(),
    principalCents: CENTS.optional(),
    interestCents: CENTS.optional(),
    category: z.string().trim().max(100).optional(),
    note: z.string().trim().max(500).optional(),
  })
  .superRefine((data, ctx) => {
    if (data.type === 'transfer' && (!data.assetId || !data.transferToAssetId)) {
      ctx.addIssue({ code: 'custom', message: 'transfer requiere assetId (origen) y transferToAssetId (destino)', path: ['transferToAssetId'] });
    }
    if (data.type === 'mortgage_payment') {
      if (data.principalCents == null || data.interestCents == null) {
        ctx.addIssue({ code: 'custom', message: 'mortgage_payment requiere principalCents e interestCents', path: ['principalCents'] });
      } else if (data.principalCents + data.interestCents !== data.amountCents) {
        ctx.addIssue({ code: 'custom', message: 'principalCents + interestCents debe igualar amountCents', path: ['amountCents'] });
      }
    }
  });
export type CreateMovementInput = z.infer<typeof createMovementSchema>;

export const dashboardPreferencesSchema = z.object({
  privacyMode: z.boolean(),
});
export type DashboardPreferencesInput = z.infer<typeof dashboardPreferencesSchema>;

// Pólizas de seguro (sección propia de la ficha de un activo/pasivo, ver
// insurancePolicies): requiere assetId o liabilityId (nunca ambos vacíos),
// igual que un documento.
export const createInsurancePolicySchema = z
  .object({
    assetId: z.string().trim().min(1).max(100).optional(),
    liabilityId: z.string().trim().min(1).max(100).optional(),
    name: z.string().trim().min(1).max(200),
    category: z.enum(INSURANCE_CATEGORIES).optional(),
    insurer: z.string().trim().max(200).optional(),
    policyNumber: z.string().trim().max(100).optional(),
    premiumCents: CENTS,
    paymentFrequency: z.enum(INSURANCE_PAYMENT_FREQUENCIES).default('yearly'),
    startDate: DATE.optional(),
    renewalDate: DATE,
    autoRenews: z.boolean().default(true),
    notes: z.string().trim().max(500).optional(),
  })
  .superRefine((data, ctx) => {
    if (!data.assetId && !data.liabilityId) {
      ctx.addIssue({ code: 'custom', path: ['assetId'], message: 'Se requiere assetId o liabilityId.' });
    }
  });
export type CreateInsurancePolicyInput = z.infer<typeof createInsurancePolicySchema>;

export const updateInsurancePolicySchema = z.object({
  name: z.string().trim().min(1).max(200).optional(),
  category: z.enum(INSURANCE_CATEGORIES).nullable().optional(),
  insurer: z.string().trim().max(200).nullable().optional(),
  policyNumber: z.string().trim().max(100).nullable().optional(),
  premiumCents: CENTS.optional(),
  paymentFrequency: z.enum(INSURANCE_PAYMENT_FREQUENCIES).optional(),
  startDate: DATE.nullable().optional(),
  renewalDate: DATE.optional(),
  autoRenews: z.boolean().optional(),
  notes: z.string().trim().max(500).nullable().optional(),
});
export type UpdateInsurancePolicyInput = z.infer<typeof updateInsurancePolicySchema>;
