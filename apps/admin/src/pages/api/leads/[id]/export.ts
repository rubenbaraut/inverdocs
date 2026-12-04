import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { eq } from 'drizzle-orm';
import { createDb, leads, emailDeliveries, leadAttributions } from '@inverdocs/database';
import { logAudit } from '../../../../lib/audit';

export const prerender = false;

// Centro de privacidad: exportación de los datos de un lead concreto
// (TECHNICAL_SPEC.md: "Centro privacidad: localizar, exportar...").
export const GET: APIRoute = async ({ params, locals }) => {
  const db = createDb(env.DB);
  const id = params.id as string;

  const [lead] = await db.select().from(leads).where(eq(leads.id, id)).limit(1);
  if (!lead) return new Response('not_found', { status: 404 });

  const deliveries = await db.select().from(emailDeliveries).where(eq(emailDeliveries.leadId, id));
  const attributions = await db.select().from(leadAttributions).where(eq(leadAttributions.leadId, id));

  await logAudit(db, locals.identity.email, 'export_lead', id);

  return new Response(JSON.stringify({ lead, deliveries, attributions }, null, 2), {
    headers: {
      'Content-Type': 'application/json',
      'Content-Disposition': `attachment; filename="lead-${id}.json"`,
    },
  });
};
