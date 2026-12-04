import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { eq } from 'drizzle-orm';
import { createDb, leads, LEAD_STATUSES } from '@inverdocs/database';
import { logAudit } from '../../../lib/audit';

export const prerender = false;

const MAX_NOTES = 4000;

export const PATCH: APIRoute = async ({ params, request, locals }) => {
  const db = createDb(env.DB);
  const id = params.id as string;

  let body: { status?: string; notes?: string };
  try {
    body = await request.json();
  } catch {
    return new Response('invalid_body', { status: 400 });
  }

  const [existing] = await db.select().from(leads).where(eq(leads.id, id)).limit(1);
  if (!existing) return new Response('not_found', { status: 404 });

  const update: Partial<typeof leads.$inferInsert> = { updatedAt: new Date() };
  if (body.status) {
    if (!LEAD_STATUSES.includes(body.status as (typeof LEAD_STATUSES)[number])) {
      return new Response('invalid_status', { status: 400 });
    }
    update.status = body.status;
  }
  if (typeof body.notes === 'string') {
    update.notes = body.notes.slice(0, MAX_NOTES);
  }

  await db.update(leads).set(update).where(eq(leads.id, id));

  if (body.status && body.status !== existing.status) {
    await logAudit(db, locals.identity.email, 'status_change', id, `${existing.status} -> ${body.status}`);
  }
  if (typeof body.notes === 'string') {
    await logAudit(db, locals.identity.email, 'notes_update', id);
  }

  return new Response(JSON.stringify({ ok: true }), { headers: { 'Content-Type': 'application/json' } });
};

export const DELETE: APIRoute = async ({ params, locals }) => {
  const db = createDb(env.DB);
  const id = params.id as string;

  const [existing] = await db.select().from(leads).where(eq(leads.id, id)).limit(1);
  if (!existing) return new Response('not_found', { status: 404 });

  await logAudit(db, locals.identity.email, 'delete_lead', id);
  // Cascada por FK (lead_attributions, verification_tokens, email_deliveries).
  await db.delete(leads).where(eq(leads.id, id));

  return new Response(JSON.stringify({ ok: true }), { headers: { 'Content-Type': 'application/json' } });
};
