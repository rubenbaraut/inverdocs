export interface ExtractionInput {
  filename: string;
  mimeType: string;
  /** Texto ya extraído del documento (nunca los bytes crudos); ver docs/known-issues.md: sin pipeline de OCR real todavía. */
  textContent: string;
}

export type ExtractedFieldValue = string | number | null;

export interface ExtractionResult {
  /** Campos propuestos (p. ej. amountCents, date, category, note); nunca se aplican solos, siempre pasan por confirmación explícita. */
  fields: Record<string, ExtractedFieldValue>;
  /** 0-1000. Por debajo de EXTRACTION_LOW_CONFIDENCE_PERMILLE, la UI debe marcarlo como incierto. */
  confidencePermille: number;
  /** Fragmentos citados del documento que justifican los campos propuestos. */
  evidence: string[];
  estimatedCostCents: number;
}

export const EXTRACTION_LOW_CONFIDENCE_PERMILLE = 500;

export interface AssistantInput {
  message: string;
}

export type AssistantOperation = { type: 'none' } | { type: 'create_movement'; payload: Record<string, unknown> };

export interface AssistantResult {
  answerText: string;
  operation: AssistantOperation;
  estimatedCostCents: number;
}

export class AIProviderError extends Error {}

export interface AIProvider {
  readonly id: string;
  extractDocument(input: ExtractionInput): Promise<ExtractionResult>;
  proposeOperation(input: AssistantInput): Promise<AssistantResult>;
}
