export type CollaboratorRequestStatus = 'solicitado' | 'contactado' | 'oferta' | 'contratado' | 'rechazado';

const TERMINAL_STATUSES: ReadonlySet<CollaboratorRequestStatus> = new Set(['contratado', 'rechazado']);

/** El seguimiento avanza en un único sentido (DECISIONES.md: "solicitado/contactado/oferta/contratado/rechazado"); desde un estado terminal no hay ninguna transición válida. */
const ALLOWED_NEXT: Record<CollaboratorRequestStatus, readonly CollaboratorRequestStatus[]> = {
  solicitado: ['contactado', 'rechazado'],
  contactado: ['oferta', 'rechazado'],
  oferta: ['contratado', 'rechazado'],
  contratado: [],
  rechazado: [],
};

export function isValidStatusTransition(from: CollaboratorRequestStatus, to: CollaboratorRequestStatus): boolean {
  return ALLOWED_NEXT[from].includes(to);
}

export function isTerminalStatus(status: CollaboratorRequestStatus): boolean {
  return TERMINAL_STATUSES.has(status);
}
