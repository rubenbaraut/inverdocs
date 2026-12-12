export interface CollaboratorRule {
  collaboratorId: string;
  assetType: string | null;
  liabilityType: string | null;
  hidden: boolean;
  displayOrder: number;
}

export interface VisibilityContext {
  assetType?: string | null;
  liabilityType?: string | null;
}

/** `null` en la regla significa "no restringido por ese tipo", nunca "coincide con todo lo demás también". */
export function ruleMatchesContext(rule: CollaboratorRule, context: VisibilityContext): boolean {
  if (rule.hidden) return false;
  if (rule.assetType != null && rule.assetType !== context.assetType) return false;
  if (rule.liabilityType != null && rule.liabilityType !== context.liabilityType) return false;
  return true;
}

export interface VisibleCollaborator {
  id: string;
  name: string;
  category: string;
  displayOrder: number;
}

/**
 * Orden explícitamente ajeno a cualquier comisión (DECISIONES.md: "sin
 * ranking por comisión"): esta función nunca recibe ni consulta
 * `collaboratorAgreements`, solo `displayOrder` (fijado a mano por el
 * propietario) y el nombre como desempate estable.
 */
export function sortByDisplayOrder(collaborators: readonly VisibleCollaborator[]): VisibleCollaborator[] {
  return [...collaborators].sort((a, b) => a.displayOrder - b.displayOrder || a.name.localeCompare(b.name));
}
