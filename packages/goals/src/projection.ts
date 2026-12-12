import type { GoalDirection } from './progress';
import { isGoalReached } from './progress';

const DEFAULT_MAX_MONTHS = 1200; // 100 años: tope defensivo, nunca una proyección "para siempre"

/**
 * Meses estimados hasta alcanzar el objetivo, por simulación mensual simple
 * con las hipótesis que el propio usuario ha escrito (aportación mensual y,
 * opcionalmente, una variación mensual en milésimas — nunca una rentabilidad
 * de mercado asumida por defecto: sin hipótesis, `monthlyGrowthPermille` es 0
 * y la proyección es puramente lineal por aportación).
 *
 * Devuelve `null` si ya está alcanzado (usar `isGoalReached` para ese caso),
 * si las hipótesis dadas nunca lo alcanzarían, o si tardaría más de
 * `maxMonths`.
 */
export function projectMonthsToGoal(
  currentCents: number,
  targetCents: number,
  direction: GoalDirection,
  monthlyContributionCents = 0,
  monthlyGrowthPermille = 0,
  maxMonths = DEFAULT_MAX_MONTHS,
): number | null {
  if (isGoalReached(currentCents, targetCents, direction)) return null;

  let balance = currentCents;
  for (let month = 1; month <= maxMonths; month++) {
    const grown = balance + Math.round((balance * monthlyGrowthPermille) / 1000);
    balance = direction === 'increase' ? grown + monthlyContributionCents : grown - monthlyContributionCents;
    if (isGoalReached(balance, targetCents, direction)) return month;
  }
  return null;
}
