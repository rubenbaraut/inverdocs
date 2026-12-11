import { env } from 'cloudflare:workers';
import { getSession, parseSessionCookie, type SessionData } from '@inverdocs/auth';

/** Sesión del usuario autenticado a partir de la cookie de la petición, o `null` si no hay ninguna válida (fail closed). */
export async function getCurrentSession(request: Request): Promise<SessionData | null> {
  const token = parseSessionCookie(request.headers.get('Cookie'));
  if (!token) return null;
  return getSession(env.SESSION, token);
}
