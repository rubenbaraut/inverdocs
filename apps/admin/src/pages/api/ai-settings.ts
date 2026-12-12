import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { eq } from 'drizzle-orm';
import { createDb, aiSettings } from '@inverdocs/database';
import { updateAiSettingsSchema } from '@inverdocs/validation';
import { logSystemAudit } from '../../lib/system-audit';

export const prerender = false;

export const PATCH: APIRoute = async ({ request, locals }) => {
  const db = createDb(env.DB);

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return new Response('invalid_body', { status: 400 });
  }
  const parsed = updateAiSettingsSchema.safeParse(rawBody);
  if (!parsed.success) {
    return new Response(parsed.error.issues.map((i) => i.message).join('; '), { status: 400 });
  }

  await db
    .update(aiSettings)
    .set({ ...parsed.data, updatedAt: new Date() })
    .where(eq(aiSettings.id, 'global'));
  await logSystemAudit(db, locals.identity.email, 'ai_settings_updated', 'ai_settings', 'global', Object.keys(parsed.data).join(','));

  return new Response(JSON.stringify({ ok: true }), { headers: { 'Content-Type': 'application/json' } });
};
