import { generateOpaqueToken, hashToken } from '@inverdocs/security';
import type { UserRole } from '@inverdocs/database';

export const SESSION_COOKIE_NAME = '__session';
const SESSION_TTL_SECONDS = 30 * 24 * 60 * 60; // 30 días

export interface SessionData {
  userId: string;
  email: string;
  role: UserRole;
  createdAt: number;
}

function sessionKvKey(tokenHash: string): string {
  return `session:${tokenHash}`;
}

function userSessionIndexKey(userId: string): string {
  return `user-sessions:${userId}`;
}

/**
 * Crea una sesión nueva en KV (vinculada al binding "SESSION" ya
 * aprovisionado por @astrojs/cloudflare) y devuelve el token en claro, que
 * solo existe en la cookie de respuesta — igual que los tokens opacos de
 * verificación de email, nunca se guarda en claro en ningún sitio.
 */
export async function createSession(kv: KVNamespace, data: SessionData): Promise<string> {
  const token = generateOpaqueToken();
  const tokenHash = await hashToken(token);
  await kv.put(sessionKvKey(tokenHash), JSON.stringify(data), { expirationTtl: SESSION_TTL_SECONDS });

  // Índice por usuario para poder revocar todas sus sesiones (desactivación
  // de cuenta, DECISIONES.md bloque 7). Sin bloqueo optimista: aceptable
  // para el volumen de usuarios de esta primera versión privada; ver
  // docs/known-issues.md si se detectan condiciones de carrera reales.
  const indexKey = userSessionIndexKey(data.userId);
  const existing = (await kv.get<string[]>(indexKey, 'json')) ?? [];
  await kv.put(indexKey, JSON.stringify([...existing, tokenHash]), { expirationTtl: SESSION_TTL_SECONDS });

  return token;
}

export async function getSession(kv: KVNamespace, token: string): Promise<SessionData | null> {
  const tokenHash = await hashToken(token);
  const data = await kv.get<SessionData>(sessionKvKey(tokenHash), 'json');
  return data ?? null;
}

export async function revokeSession(kv: KVNamespace, token: string): Promise<void> {
  const tokenHash = await hashToken(token);
  await kv.delete(sessionKvKey(tokenHash));
}

/** Revoca todas las sesiones activas de un usuario (cambio de contraseña, baja de cuenta). */
export async function revokeAllUserSessions(kv: KVNamespace, userId: string): Promise<void> {
  const indexKey = userSessionIndexKey(userId);
  const hashes = (await kv.get<string[]>(indexKey, 'json')) ?? [];
  await Promise.all(hashes.map((h) => kv.delete(sessionKvKey(h))));
  await kv.delete(indexKey);
}

export function sessionCookieHeader(token: string): string {
  return `${SESSION_COOKIE_NAME}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${SESSION_TTL_SECONDS}`;
}

export function clearSessionCookieHeader(): string {
  return `${SESSION_COOKIE_NAME}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`;
}

export function parseSessionCookie(cookieHeader: string | null): string | null {
  if (!cookieHeader) return null;
  const match = cookieHeader.match(new RegExp(`${SESSION_COOKIE_NAME}=([^;]+)`));
  return match ? match[1] : null;
}
