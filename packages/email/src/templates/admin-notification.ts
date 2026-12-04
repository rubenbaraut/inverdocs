// Correo interno para el propietario, no para el lead: una sola variante,
// sin necesidad de las 7 traducciones (TECHNICAL_SPEC.md: "aviso inmediato
// admin mínimo con enlace protegido").
export interface AdminNotificationInput {
  email: string;
  sector: string;
  locale: string;
  interestedPlan?: string | null;
  adminUrl: string;
}

export function renderAdminNotificationEmail(input: AdminNotificationInput) {
  const plan = input.interestedPlan ?? 'sin indicar';
  return {
    subject: `Nuevo lead — ${input.sector}`,
    text: `Nuevo lead registrado.\n\nEmail: ${input.email}\nSector: ${input.sector}\nIdioma: ${input.locale}\nPlan de interés: ${plan}\n\nVerlo en el panel: ${input.adminUrl}`,
    html: `<p>Nuevo lead registrado.</p><ul><li>Email: ${input.email}</li><li>Sector: ${input.sector}</li><li>Idioma: ${input.locale}</li><li>Plan de interés: ${plan}</li></ul><p><a href="${input.adminUrl}">Verlo en el panel</a></p>`,
  };
}
