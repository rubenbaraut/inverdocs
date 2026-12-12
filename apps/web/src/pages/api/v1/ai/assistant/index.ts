import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { createDb, aiAssistantProposals } from '@inverdocs/database';
import { assistantMessageSchema } from '@inverdocs/validation';
import { AIProviderError } from '@inverdocs/ai';
import { requireSession, isSession, jsonResponse } from '../../../../../lib/api';
import { checkAiGate, recordAiUsage, resolveAiProvider } from '../../../../../lib/ai';

export const prerender = false;

const PROPOSAL_TTL_MS = 15 * 60 * 1000;

/**
 * Asistente web (DECISIONES.md bloque 5): solo recibe el mensaje del propio
 * usuario, nunca acceso directo a su patrimonio ni a herramientas
 * arbitrarias. Si propone una operación, se guarda como fila `pending` que
 * el usuario debe confirmar explícitamente
 * (`POST /api/v1/ai/assistant/[id]/confirm`); esta llamada nunca escribe en
 * `movements` por sí misma.
 */
export const POST: APIRoute = async ({ request }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }
  const parsed = assistantMessageSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body', details: parsed.error.issues.map((i) => i.message) }, 400);
  }

  const db = createDb(env.DB);
  const { gate, settings } = await checkAiGate(db, 'assistant');
  if (!gate.allowed) return jsonResponse({ ok: false, error: gate.reason }, 403);

  const provider = resolveAiProvider(settings.provider);
  let result;
  try {
    result = await provider.proposeOperation({ message: parsed.data.message });
  } catch (err) {
    if (err instanceof AIProviderError) {
      return jsonResponse({ ok: false, error: 'provider_failure' }, 502);
    }
    throw err;
  }

  await recordAiUsage(db, session.userId, 'assistant', result.estimatedCostCents);

  const id = crypto.randomUUID();
  await db.insert(aiAssistantProposals).values({
    id,
    userId: session.userId,
    operationType: result.operation.type,
    operationPayloadJson: result.operation.type === 'create_movement' ? JSON.stringify(result.operation.payload) : null,
    answerText: result.answerText,
    expiresAt: new Date(Date.now() + PROPOSAL_TTL_MS),
  });

  return jsonResponse({ ok: true, proposalId: id, answerText: result.answerText, operation: result.operation }, 201);
};
