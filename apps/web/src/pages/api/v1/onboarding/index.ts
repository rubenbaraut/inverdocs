import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { eq } from 'drizzle-orm';
import { createDb, onboardingState } from '@inverdocs/database';
import { requireSession, isSession, jsonResponse } from '../../../../lib/api';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }
  const action = (rawBody as { action?: string }).action;
  if (action !== 'skip' && action !== 'complete') {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }

  const db = createDb(env.DB);
  const now = new Date();
  const patch = action === 'skip' ? { skippedAt: now, updatedAt: now } : { completedAt: now, updatedAt: now };

  const existing = await db.select({ userId: onboardingState.userId }).from(onboardingState).where(eq(onboardingState.userId, session.userId)).limit(1);
  if (existing.length === 0) {
    await db.insert(onboardingState).values({ userId: session.userId, ...patch });
  } else {
    await db.update(onboardingState).set(patch).where(eq(onboardingState.userId, session.userId));
  }

  return jsonResponse({ ok: true }, 200);
};
