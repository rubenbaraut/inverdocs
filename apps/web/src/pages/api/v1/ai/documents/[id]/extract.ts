import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq } from 'drizzle-orm';
import { createDb, documents, documentExtractions } from '@inverdocs/database';
import { extractionContentHash, AIProviderError } from '@inverdocs/ai';
import { requireSession, isSession, jsonResponse } from '../../../../../../lib/api';
import { checkAiGate, recordAiUsage, resolveAiProvider } from '../../../../../../lib/ai';
import { readDocumentTextForExtraction } from '../../../../../../lib/documents';

export const prerender = false;

/**
 * Extracción con evidencia (DECISIONES.md bloque 5): nunca escribe
 * directamente en `movements` — crea una fila `document_extractions` en
 * `pending_review` que el usuario debe confirmar explícitamente
 * (`POST /api/v1/ai/extractions/[id]/confirm`) para que se convierta en un
 * movimiento real.
 */
export const POST: APIRoute = async ({ request, params }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;
  const documentId = params.id;
  if (!documentId) return jsonResponse({ ok: false, error: 'not_found' }, 404);

  const db = createDb(env.DB);
  const { gate, settings } = await checkAiGate(db, 'extraction');
  if (!gate.allowed) return jsonResponse({ ok: false, error: gate.reason }, 403);

  const docRows = await db.select().from(documents).where(and(eq(documents.id, documentId), eq(documents.userId, session.userId))).limit(1);
  if (docRows.length === 0) return jsonResponse({ ok: false, error: 'not_found' }, 404);
  const doc = docRows[0];

  const provider = resolveAiProvider(settings.provider);
  const contentHash = await extractionContentHash(doc.id, provider.id);

  // Evitar duplicados: si ya hay una extracción no rechazada con el mismo hash, se devuelve esa en vez de gastar otra llamada.
  const existing = await db
    .select()
    .from(documentExtractions)
    .where(and(eq(documentExtractions.contentHash, contentHash), eq(documentExtractions.documentId, doc.id)))
    .limit(1);
  const nonRejectedExisting = existing.find((row) => row.status !== 'rejected');
  if (nonRejectedExisting) {
    return jsonResponse({ ok: true, extraction: nonRejectedExisting, deduplicated: true }, 200);
  }

  const object = await env.DOCUMENTS.get(doc.r2Key);
  if (!object) return jsonResponse({ ok: false, error: 'not_found' }, 404);
  const textContent = await readDocumentTextForExtraction(object, doc.filename, doc.mimeType);

  let result;
  try {
    result = await provider.extractDocument({ filename: doc.filename, mimeType: doc.mimeType, textContent });
  } catch (err) {
    if (err instanceof AIProviderError) {
      return jsonResponse({ ok: false, error: 'provider_failure' }, 502);
    }
    throw err;
  }

  await recordAiUsage(db, session.userId, 'extraction', result.estimatedCostCents);

  const id = crypto.randomUUID();
  await db.insert(documentExtractions).values({
    id,
    documentId: doc.id,
    userId: session.userId,
    confidencePermille: result.confidencePermille,
    evidenceJson: JSON.stringify(result.evidence),
    proposedFieldsJson: JSON.stringify(result.fields),
    contentHash,
  });

  return jsonResponse({ ok: true, extraction: { id, fields: result.fields, confidencePermille: result.confidencePermille, evidence: result.evidence }, deduplicated: false }, 201);
};
