import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { createDb } from '@inverdocs/database';
import { createPlaygroundCaseSchema } from '@inverdocs/validation';
import { generateOpaqueToken, checkRateLimit } from '@inverdocs/security';
import { createPlaygroundCase } from '../../../../lib/playground';
import { dictionaries, isLocale } from '@inverdocs/i18n';

export const prerender = false;

function jsonResponse(body: unknown, status: number) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

export const POST: APIRoute = async ({ request }) => {
  const db = createDb(env.DB);

  const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
  const rateLimit = await checkRateLimit(db, {
    scope: 'playground-cases:ip',
    key: ip,
    limit: 5,
    windowMs: 10 * 60 * 1000,
  });
  if (!rateLimit.allowed) {
    return jsonResponse({ ok: false, error: 'rate_limited' }, 429);
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }

  const parsed = createPlaygroundCaseSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }

  const locale = isLocale(parsed.data.locale) ? parsed.data.locale : 'ca';
  const templateDict = dictionaries[locale].playground.templates[parsed.data.template];
  const title = parsed.data.title.trim() || templateDict.defaultTitle;

  const documentLabels = parsed.data.customDocuments
    ? parsed.data.customDocuments.flatMap(({ label, quantity }) =>
        quantity === 1 ? [label] : Array.from({ length: quantity }, (_, i) => `${label} (${i + 1}/${quantity})`),
      )
    : templateDict.documents;

  const ownerToken = generateOpaqueToken();
  const clientToken = generateOpaqueToken();

  await createPlaygroundCase(db, {
    ownerToken,
    clientToken,
    template: parsed.data.template,
    title,
    locale,
    documentLabels,
  });

  return jsonResponse({ ok: true, ownerToken, clientToken }, 201);
};
