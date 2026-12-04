import { defineMiddleware } from 'astro/middleware';
import { env } from 'cloudflare:workers';
import { verifyAccessRequest } from '@inverdocs/security';

// Todo el panel exige una identidad de Cloudflare Access válida — fail
// closed: sin configurar ACCESS_TEAM_DOMAIN/ACCESS_AUDIENCE, o sin un JWT
// válido, se rechaza toda petición (TECHNICAL_SPEC.md: "validación JWT...
// en cada endpoint, fail closed"). No se cachea ninguna respuesta del panel.
export const onRequest = defineMiddleware(async (context, next) => {
  if (!env.ACCESS_TEAM_DOMAIN || !env.ACCESS_AUDIENCE) {
    return new Response('Panel no configurado: falta Cloudflare Access.', { status: 503 });
  }

  const identity = await verifyAccessRequest(context.request, {
    teamDomain: env.ACCESS_TEAM_DOMAIN,
    audience: env.ACCESS_AUDIENCE,
  });
  if (!identity) {
    return new Response('No autorizado.', { status: 403 });
  }

  context.locals.identity = identity;
  const response = await next();
  response.headers.set('Cache-Control', 'no-store');
  return response;
});
