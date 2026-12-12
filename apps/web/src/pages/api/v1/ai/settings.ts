import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { createDb } from '@inverdocs/database';
import { requireSession, isSession, jsonResponse } from '../../../../lib/api';
import { getAiSettings } from '../../../../lib/ai';

export const prerender = false;

/** Solo expone los interruptores (para que la UI sepa qué mostrar), nunca el presupuesto en céntimos ni el gasto acumulado. */
export const GET: APIRoute = async ({ request }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;

  const db = createDb(env.DB);
  const settings = await getAiSettings(db);

  return jsonResponse({ ok: true, enabled: settings.enabled, extractionEnabled: settings.extractionEnabled, assistantEnabled: settings.assistantEnabled }, 200);
};
