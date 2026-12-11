import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { eq } from 'drizzle-orm';
import { createDb, users, oauthAccounts, authEvents, type UserRole } from '@inverdocs/database';
import { exchangeGoogleCode, isEmailAllowlisted, createSession, sessionCookieHeader } from '@inverdocs/auth';
import { isLocale } from '@inverdocs/i18n';

export const prerender = false;

const OAUTH_STATE_COOKIE = '__oauth_state';
const OAUTH_VERIFIER_COOKIE = '__oauth_verifier';

function readCookie(cookieHeader: string | null, name: string): string | null {
  if (!cookieHeader) return null;
  const match = cookieHeader.match(new RegExp(`${name}=([^;]+)`));
  return match ? match[1] : null;
}

export const GET: APIRoute = async ({ request, redirect }) => {
  if (!env.GOOGLE_CLIENT_ID || !env.GOOGLE_CLIENT_SECRET) {
    return new Response('Google OAuth no está configurado todavía.', { status: 503 });
  }

  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const returnedState = url.searchParams.get('state');
  const cookieHeader = request.headers.get('Cookie');
  const expectedState = readCookie(cookieHeader, OAUTH_STATE_COOKIE);
  const verifier = readCookie(cookieHeader, OAUTH_VERIFIER_COOKIE);

  const rawLocale = returnedState?.split(':')[1] ?? '';
  const locale = isLocale(rawLocale) ? rawLocale : 'ca';

  if (!code || !returnedState || !expectedState || !verifier || returnedState !== expectedState) {
    return redirect(`/${locale}/login?error=oauth_failed`, 302);
  }

  const redirectUri = `${url.origin}/api/v1/auth/google/callback`;
  const identity = await exchangeGoogleCode(
    { clientId: env.GOOGLE_CLIENT_ID, clientSecret: env.GOOGLE_CLIENT_SECRET, redirectUri },
    code,
    verifier,
  );
  if (!identity || !identity.emailVerified) {
    return redirect(`/${locale}/login?error=oauth_failed`, 302);
  }

  const db = createDb(env.DB);

  // Cuenta ya vinculada con este proveedor.
  const existingOAuth = await db
    .select()
    .from(oauthAccounts)
    .where(eq(oauthAccounts.providerAccountId, identity.sub))
    .limit(1);

  let userId: string;
  let role: UserRole;

  if (existingOAuth[0]) {
    const userRows = await db.select().from(users).where(eq(users.id, existingOAuth[0].userId)).limit(1);
    const user = userRows[0];
    if (!user || user.disabledAt) {
      return redirect(`/${locale}/login?error=oauth_failed`, 302);
    }
    userId = user.id;
    role = user.role as UserRole;
  } else {
    // Primera vez con Google: ¿ya existe una cuenta con ese email (alta por
    // contraseña) o hay que crearla? Registro cerrado aplica igual aquí.
    const registrationOpen = env.REGISTRATION_OPEN === 'true';
    const emailRows = await db.select().from(users).where(eq(users.email, identity.email)).limit(1);
    const existingUser = emailRows[0];

    if (existingUser) {
      if (existingUser.disabledAt) {
        return redirect(`/${locale}/login?error=oauth_failed`, 302);
      }
      userId = existingUser.id;
      role = existingUser.role as UserRole;
    } else {
      if (!registrationOpen && !(await isEmailAllowlisted(db, identity.email))) {
        return redirect(`/${locale}/register?error=not_allowlisted`, 302);
      }
      const now = new Date();
      const existingCount = await db.select().from(users).limit(1);
      role = existingCount.length === 0 ? 'owner' : 'user';
      userId = crypto.randomUUID();
      await db.insert(users).values({
        id: userId,
        email: identity.email,
        role,
        emailVerifiedAt: now, // Google ya verificó el email (id_token.email_verified)
        createdAt: now,
        updatedAt: now,
      });
      await db.insert(authEvents).values({ id: crypto.randomUUID(), userId, email: identity.email, event: 'register' });
    }

    await db.insert(oauthAccounts).values({
      id: crypto.randomUUID(),
      userId,
      provider: 'google',
      providerAccountId: identity.sub,
    });
  }

  const token = await createSession(env.SESSION, { userId, email: identity.email, role, createdAt: Date.now() });
  await db.insert(authEvents).values({ id: crypto.randomUUID(), userId, email: identity.email, event: 'login_success' });

  const response = redirect(`/${locale}/app`, 302);
  response.headers.set('Set-Cookie', sessionCookieHeader(token));
  return response;
};
