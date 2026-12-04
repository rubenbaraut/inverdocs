import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, desc, eq, like, or } from 'drizzle-orm';
import { createDb, leads } from '@inverdocs/database';
import { toCsv } from '../../../lib/csv';
import { logAudit } from '../../../lib/audit';

export const prerender = false;

const COLUMNS = [
  'id',
  'email',
  'sector',
  'locale',
  'interestedPlan',
  'status',
  'emailVerifiedAt',
  'createdAt',
] as const;

export const GET: APIRoute = async ({ request, locals }) => {
  const db = createDb(env.DB);
  const url = new URL(request.url);
  const q = url.searchParams.get('q')?.trim() ?? '';
  const sector = url.searchParams.get('sector') ?? '';
  const status = url.searchParams.get('status') ?? '';
  const locale = url.searchParams.get('locale') ?? '';

  const conditions = [];
  if (q) {
    conditions.push(
      or(like(leads.email, `%${q}%`), like(leads.name, `%${q}%`), like(leads.company, `%${q}%`)),
    );
  }
  if (sector) conditions.push(eq(leads.sector, sector));
  if (status) conditions.push(eq(leads.status, status));
  if (locale) conditions.push(eq(leads.locale, locale));
  const where = conditions.length ? and(...conditions) : undefined;

  const rows = await db.select().from(leads).where(where).orderBy(desc(leads.createdAt));

  await logAudit(db, locals.identity.email, 'export_csv', null, `${rows.length} filas`);

  const csv = toCsv(rows, [...COLUMNS]);
  return new Response(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="leads.csv"',
    },
  });
};
