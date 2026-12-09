import { eq, lt } from 'drizzle-orm';
import { playgroundCases, playgroundDocuments, type Db } from '@inverdocs/database';
import { hashToken } from '@inverdocs/security';
import type { PlaygroundTemplateId } from '@inverdocs/validation';

// El playground es una demo de validación de demanda, no el SaaS real: el
// expediente caduca a las 24h y se borra de forma perezosa (al siguiente
// acceso), igual que rate_limit_events — sin cron nuevo (CLAUDE.md: "no
// introducir complejidad por anticipación").
export const PLAYGROUND_CASE_TTL_MS = 24 * 60 * 60 * 1000;

export const PLAYGROUND_SAMPLE_FILES = ['sample-1', 'sample-2', 'sample-3'] as const;

export const TEMPLATE_DOCUMENT_COUNT: Record<PlaygroundTemplateId, number> = {
  rental: 4,
  sale: 4,
  mortgage: 4,
  management: 4,
};

export type PlaygroundRole = 'owner' | 'client';

export interface ResolvedPlaygroundCase {
  role: PlaygroundRole;
  caseId: string;
  template: string;
  title: string;
  locale: string;
  expiresAt: Date;
}

/** Borra expedientes caducados antes de cualquier lectura — limpieza perezosa, sin cron. */
async function purgeExpired(db: Db): Promise<void> {
  await db.delete(playgroundCases).where(lt(playgroundCases.expiresAt, new Date()));
}

export async function resolvePlaygroundToken(
  db: Db,
  token: string,
): Promise<ResolvedPlaygroundCase | null> {
  await purgeExpired(db);
  const tokenHash = await hashToken(token);

  const ownerRows = await db
    .select()
    .from(playgroundCases)
    .where(eq(playgroundCases.ownerTokenHash, tokenHash))
    .limit(1);
  if (ownerRows[0]) {
    const c = ownerRows[0];
    return { role: 'owner', caseId: c.id, template: c.template, title: c.title, locale: c.locale, expiresAt: c.expiresAt };
  }

  const clientRows = await db
    .select()
    .from(playgroundCases)
    .where(eq(playgroundCases.clientTokenHash, tokenHash))
    .limit(1);
  if (clientRows[0]) {
    const c = clientRows[0];
    return { role: 'client', caseId: c.id, template: c.template, title: c.title, locale: c.locale, expiresAt: c.expiresAt };
  }

  return null;
}

export async function createPlaygroundCase(
  db: Db,
  input: { ownerToken: string; clientToken: string; template: PlaygroundTemplateId; title: string; locale: string; documentLabels: string[] },
): Promise<string> {
  const id = crypto.randomUUID();
  const now = new Date();
  const expiresAt = new Date(now.getTime() + PLAYGROUND_CASE_TTL_MS);

  await db.insert(playgroundCases).values({
    id,
    ownerTokenHash: await hashToken(input.ownerToken),
    clientTokenHash: await hashToken(input.clientToken),
    template: input.template,
    title: input.title,
    locale: input.locale,
    expiresAt,
  });

  await db.insert(playgroundDocuments).values(
    input.documentLabels.map((label, position) => ({
      id: crypto.randomUUID(),
      caseId: id,
      label,
      position,
    })),
  );

  return id;
}

export function playgroundCaseExpired(expiresAt: Date): boolean {
  return expiresAt.getTime() < Date.now();
}
