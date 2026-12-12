import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq, isNull } from 'drizzle-orm';
import { createDb, goals } from '@inverdocs/database';
import { createGoalSchema } from '@inverdocs/validation';
import { computeGoalProgress, projectMonthsToGoal, type GoalDirection } from '@inverdocs/goals';
import { requireSession, isSession, jsonResponse } from '../../../../lib/api';
import { resolveAutoMetricValue } from '../../../../lib/goals';

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;

  const db = createDb(env.DB);
  const rows = await db
    .select()
    .from(goals)
    .where(and(eq(goals.userId, session.userId), isNull(goals.archivedAt)));

  const withProgress = await Promise.all(
    rows.map(async (g) => {
      const currentCents = g.metric === 'manual' ? (g.manualCurrentCents ?? g.startCents) : await resolveAutoMetricValue(db, session.userId, g.metric as 'net_worth' | 'total_debt');
      const direction = g.direction as GoalDirection;
      const progressPermille = computeGoalProgress(g.startCents, currentCents, g.targetCents, direction);
      const projectedMonths =
        g.monthlyContributionCents != null
          ? projectMonthsToGoal(currentCents, g.targetCents, direction, g.monthlyContributionCents, g.monthlyGrowthPermille ?? 0)
          : null;
      return { ...g, currentCents, progressPermille, projectedMonths };
    }),
  );

  return jsonResponse({ ok: true, goals: withProgress }, 200);
};

export const POST: APIRoute = async ({ request }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }
  const parsed = createGoalSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body', details: parsed.error.issues.map((i) => i.message) }, 400);
  }
  const data = parsed.data;

  if (data.metric === 'manual' && data.manualCurrentCents == null) {
    return jsonResponse({ ok: false, error: 'invalid_body', details: ['manualCurrentCents es obligatorio cuando metric es "manual"'] }, 400);
  }

  const db = createDb(env.DB);
  // La línea base se fija al crear el objetivo: es el valor real de la métrica en este momento, nunca inventado.
  const startCents = data.metric === 'manual' ? data.manualCurrentCents! : await resolveAutoMetricValue(db, session.userId, data.metric);

  const id = crypto.randomUUID();
  await db.insert(goals).values({ id, userId: session.userId, ...data, startCents });

  return jsonResponse({ ok: true, id }, 201);
};
