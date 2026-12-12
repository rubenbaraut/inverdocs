import { getCurrentSession } from './auth';
import type { SessionData } from '@inverdocs/auth';

export function jsonResponse(body: unknown, status: number, headers?: Record<string, string>) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', ...headers } });
}

/** Sesión obligatoria para los endpoints de `/api/v1/wealth/*`: 401 si no hay ninguna (aislamiento por usuario). */
export async function requireSession(request: Request): Promise<SessionData | Response> {
  const session = await getCurrentSession(request);
  if (!session) {
    return jsonResponse({ ok: false, error: 'unauthorized' }, 401);
  }
  return session;
}

export function isSession(value: SessionData | Response): value is SessionData {
  return !(value instanceof Response);
}
