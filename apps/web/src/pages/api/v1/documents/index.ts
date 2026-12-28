import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { and, eq, isNull } from 'drizzle-orm';
import { createDb, documents, assets, liabilities } from '@inverdocs/database';
import { documentUploadMetaSchema } from '@inverdocs/validation';
import { requireSession, isSession, jsonResponse } from '../../../../lib/api';
import { isAllowedDocumentMimeType, isAllowedDocumentSize, documentR2Key } from '../../../../lib/documents';

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;

  const url = new URL(request.url);
  const category = url.searchParams.get('category');
  const assetId = url.searchParams.get('assetId');
  const liabilityId = url.searchParams.get('liabilityId');

  const db = createDb(env.DB);
  const conditions = [eq(documents.userId, session.userId), isNull(documents.archivedAt)];
  if (category) conditions.push(eq(documents.category, category));
  if (assetId) conditions.push(eq(documents.assetId, assetId));
  if (liabilityId) conditions.push(eq(documents.liabilityId, liabilityId));

  const rows = await db
    .select({
      id: documents.id,
      filename: documents.filename,
      mimeType: documents.mimeType,
      sizeBytes: documents.sizeBytes,
      category: documents.category,
      folder: documents.folder,
      assetId: documents.assetId,
      liabilityId: documents.liabilityId,
      createdAt: documents.createdAt,
    })
    .from(documents)
    .where(and(...conditions));

  return jsonResponse({ ok: true, documents: rows }, 200);
};

/**
 * Subida: `multipart/form-data` con el archivo (`file`) y sus metadatos
 * (`meta`, JSON). Se valida tipo y tamaño ANTES de tocar R2; el objeto R2 se
 * sube solo si todo lo demás (sesión, validación, propiedad del
 * activo/pasivo enlazado) es correcto, para no dejar objetos huérfanos.
 */
export const POST: APIRoute = async ({ request }) => {
  const session = await requireSession(request);
  if (!isSession(session)) return session;

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }

  const file = form.get('file');
  const metaRaw = form.get('meta');
  if (!(file instanceof File) || typeof metaRaw !== 'string') {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }

  let metaJson: unknown;
  try {
    metaJson = JSON.parse(metaRaw);
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_body' }, 400);
  }
  const parsed = documentUploadMetaSchema.safeParse(metaJson);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: 'invalid_body', details: parsed.error.issues.map((i) => i.message) }, 400);
  }
  const meta = parsed.data;

  // Se valida el Content-Type real del archivo recibido, no solo el nombre declarado.
  if (!isAllowedDocumentMimeType(file.type)) {
    return jsonResponse({ ok: false, error: 'unsupported_type' }, 400);
  }
  if (!isAllowedDocumentSize(file.size, file.type)) {
    return jsonResponse({ ok: false, error: 'file_too_large' }, 400);
  }

  const db = createDb(env.DB);
  if (meta.assetId) {
    const owned = await db.select({ id: assets.id }).from(assets).where(and(eq(assets.id, meta.assetId), eq(assets.userId, session.userId))).limit(1);
    if (owned.length === 0) return jsonResponse({ ok: false, error: 'asset_not_found' }, 400);
  }
  if (meta.liabilityId) {
    const owned = await db
      .select({ id: liabilities.id })
      .from(liabilities)
      .where(and(eq(liabilities.id, meta.liabilityId), eq(liabilities.userId, session.userId)))
      .limit(1);
    if (owned.length === 0) return jsonResponse({ ok: false, error: 'liability_not_found' }, 400);
  }

  const id = crypto.randomUUID();
  const r2Key = documentR2Key(session.userId, id);
  await env.DOCUMENTS.put(r2Key, await file.arrayBuffer(), { httpMetadata: { contentType: file.type } });

  try {
    await db.insert(documents).values({
      id,
      userId: session.userId,
      filename: meta.filename,
      mimeType: file.type,
      sizeBytes: file.size,
      category: meta.category,
      folder: meta.folder,
      assetId: meta.assetId,
      liabilityId: meta.liabilityId,
      r2Key,
    });
  } catch (err) {
    // Eliminación coherente también al revés: si falla el metadato, no se deja el objeto huérfano en R2.
    await env.DOCUMENTS.delete(r2Key);
    throw err;
  }

  return jsonResponse({ ok: true, id }, 201);
};
