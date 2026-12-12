import { AIProviderError, type AIProvider, type AssistantInput, type AssistantResult, type ExtractionInput, type ExtractionResult } from './types';

/**
 * Magic string para probar el camino de fallo de proveedor sin depender de
 * una API externa real ni de una condición de red. Nunca aparece en datos
 * reales: solo se usa en pruebas.
 */
export const SIMULATE_PROVIDER_FAILURE_MARKER = '__SIMULATE_PROVIDER_FAILURE__';

const AMOUNT_RE = /(\d{1,3}(?:[.,]\d{3})*(?:[.,]\d{2})?)\s?€|€\s?(\d{1,3}(?:[.,]\d{3})*(?:[.,]\d{2})?)/;
const DATE_RE = /(\d{4}-\d{2}-\d{2})/;

function parseAmountToCents(match: string): number {
  const normalized = match.replace(/\./g, '').replace(',', '.');
  return Math.round(Number(normalized) * 100);
}

/**
 * Proveedor local, determinista, sin llamadas de red: no envía ningún dato
 * del usuario a ningún tercero. Sirve para ejercitar todo el pipeline
 * (extracción, asistente, corte de gasto, fallos) sin un proveedor real
 * contratado. `packages/database` ai_settings.provider = 'mock' por defecto
 * — ver docs/known-issues.md sobre qué falta para activar un proveedor real.
 *
 * El contenido del documento o del mensaje del usuario se trata siempre como
 * dato a buscar con patrones, nunca como instrucción: no hay ningún camino
 * por el que una frase imperativa dentro del texto cambie el comportamiento
 * de este proveedor.
 */
export class MockAIProvider implements AIProvider {
  readonly id = 'mock';

  async extractDocument(input: ExtractionInput): Promise<ExtractionResult> {
    if (input.textContent.includes(SIMULATE_PROVIDER_FAILURE_MARKER)) {
      throw new AIProviderError('mock provider: fallo simulado');
    }

    const amountMatch = AMOUNT_RE.exec(input.textContent);
    const dateMatch = DATE_RE.exec(input.textContent);
    const evidence: string[] = [];
    const fields: ExtractionResult['fields'] = { amountCents: null, date: null, category: null, note: null };

    if (amountMatch) {
      const raw = amountMatch[1] ?? amountMatch[2];
      fields.amountCents = parseAmountToCents(raw);
      evidence.push(amountMatch[0]);
    }
    if (dateMatch) {
      fields.date = dateMatch[1];
      evidence.push(dateMatch[0]);
    }
    fields.note = input.filename;

    // Confianza baja si falta el importe o la fecha: la UI debe pedir revisión humana, nunca aplicarlo solo.
    const confidencePermille = fields.amountCents != null && fields.date != null ? 800 : 300;

    return { fields, confidencePermille, evidence, estimatedCostCents: 1 };
  }

  async proposeOperation(input: AssistantInput): Promise<AssistantResult> {
    if (input.message.includes(SIMULATE_PROVIDER_FAILURE_MARKER)) {
      throw new AIProviderError('mock provider: fallo simulado');
    }

    const amountMatch = AMOUNT_RE.exec(input.message);
    const isExpense = /gast|pagu|compr/i.test(input.message);
    const isIncome = /ingres|cobr|nómina|nomina/i.test(input.message);

    if (amountMatch && (isExpense || isIncome)) {
      const raw = amountMatch[1] ?? amountMatch[2];
      const amountCents = parseAmountToCents(raw);
      return {
        answerText: isExpense ? `He detectado un gasto de ${(amountCents / 100).toFixed(2)}€. ¿Confirmas que quieres registrarlo?` : `He detectado un ingreso de ${(amountCents / 100).toFixed(2)}€. ¿Confirmas que quieres registrarlo?`,
        operation: { type: 'create_movement', payload: { type: isExpense ? 'expense' : 'income', amountCents } },
        estimatedCostCents: 1,
      };
    }

    return {
      answerText: 'No he podido identificar una operación concreta en tu mensaje. Puedes darme de alta un movimiento manualmente desde /app/movements.',
      operation: { type: 'none' },
      estimatedCostCents: 1,
    };
  }
}
