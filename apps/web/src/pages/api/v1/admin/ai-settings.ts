import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { eq } from 'drizzle-orm';
import { createDb, aiSettings } from '@inverdocs/database';
import { updateAiSettingsSchema } from '@inverdocs/validation';
import { requireOwnerSession, isSession, jsonResponse } from '../../../../lib/api';
import { getAiSettings, spentCentsThisMonth } from '../../../../lib/ai';
import { logAudit } from '../../../../lib/audit';

export const prerender = false;

/** Cierra el hueco de administración de la fase 7 (docs/known-issues.md): el propietario ve y cambia los interruptores y el presupuesto, incluido el gasto acumulado del mes — nunca expuesto al endpoint de usuario normal `/api/v1/ai/settings`. */
export const GET: APIRoute = async ({ request }) => {
  const session = await requireOwnerSession(request);
  if (!isSession(session)) return session;

  const db = createDb(env.DB);
  const settings = await getAiSettings(db);
  const spentCents = await spentCentsThisMonth(db);

  return jsonResponse({ ok: true, settings, spentCentsThisMonth: spentCents }, 200);
};

export const PATCH: APIRoute = async ({ request }) => {
  const session = await requireOwnerSession(request);
  if (!isSession(session)) return session;

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }
  const parsed = updateAiSettingsSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body', details: parsed.error.issues.map((i) => i.message) }, 400);
  }

  const db = createDb(env.DB);
  await getAiSettings(db); // asegura que la fila 'global' exista antes de actualizarla
  await db.update(aiSettings).set({ ...parsed.data, updatedAt: new Date() }).where(eq(aiSettings.id, 'global'));
  await logAudit(db, {
    actorUserId: session.userId,
    actorEmail: session.email,
    action: 'ai_settings_updated',
    targetType: 'ai_settings',
    targetId: 'global',
    detail: Object.keys(parsed.data).join(','),
  });

  return jsonResponse({ ok: true }, 200);
};
