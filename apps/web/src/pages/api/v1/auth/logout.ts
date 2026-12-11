import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { createDb, authEvents } from '@inverdocs/database';
import { getSession, revokeSession, parseSessionCookie, clearSessionCookieHeader } from '@inverdocs/auth';

export const prerender = false;

function jsonResponse(body: unknown, status: number, headers?: Record<string, string>) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', ...headers } });
}

export const POST: APIRoute = async ({ request }) => {
  const token = parseSessionCookie(request.headers.get('Cookie'));
  if (token) {
    const session = await getSession(env.SESSION, token);
    await revokeSession(env.SESSION, token);
    if (session) {
      const db = createDb(env.DB);
      await db.insert(authEvents).values({ id: crypto.randomUUID(), userId: session.userId, email: session.email, event: 'logout' });
    }
  }
  return jsonResponse({ ok: true }, 200, { 'Set-Cookie': clearSessionCookieHeader() });
};
