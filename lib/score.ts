import { Agent } from "./agents";

/**
 * ROLE DETECTION (derived from API data, not hardcoded lists)
 */
function isRole(agent: Agent, role: string) {
  return agent.role === role;
}

/**
 * Extract role counts from team
 */
export function getRoles(team: Agent[]) {
  return team.reduce(
    (acc, a) => {
      if (isRole(a, "Controller")) acc.Controller++;
      else if (isRole(a, "Initiator")) acc.Initiator++;
      else if (isRole(a, "Duelist")) acc.Duelist++;
      else if (isRole(a, "Sentinel")) acc.Sentinel++;

      return acc;
    },
    { Controller: 0, Initiator: 0, Duelist: 0, Sentinel: 0 }
  );
}

/**
 * META SCORE ENGINE V17
 * - role balance
 * - structure bonus
 * - anti-tilt penalties
 */
export function getScore(team: Agent[]) {
  const r = getRoles(team);
  let score = 50;

  const total = team.length || 1;

  const c = r.Controller / total;
  const i = r.Initiator / total;
  const d = r.Duelist / total;
  const s = r.Sentinel / total;

  // ---------------------------
  // IDEAL STRUCTURE BONUSES
  // ---------------------------
  if (c >= 0.2 && c <= 0.4) score += 15;
  if (i >= 0.2 && i <= 0.4) score += 15;
  if (s >= 0.1 && s <= 0.3) score += 10;

  // Duelist overstack penalty
  if (d > 0.6) score -= 20;

  // ---------------------------
  // HARD FAIL CONDITIONS
  // ---------------------------
  if (r.Controller === 0) score -= 25;
  if (r.Initiator === 0) score -= 20;

  // ---------------------------
  // ROLE OVERLOAD PENALTIES
  // ---------------------------
  if (r.Controller >= 3) score -= 10;
  if (r.Initiator >= 3) score -= 10;
  if (r.Duelist >= 3) score -= 15;
  if (r.Sentinel >= 3) score -= 10;

  // ---------------------------
  // FULL SYNERGY BONUS
  // ---------------------------
  if (
    r.Controller > 0 &&
    r.Initiator > 0 &&
    r.Duelist > 0 &&
    r.Sentinel > 0
  ) {
    score += 10;
  }

  return Math.max(0, Math.min(100, Math.round(score)));
}

/**
 * WIN CHANCE (smooth mapping from score)
 */
export function getWinChance(score: number) {
  return Math.min(95, Math.max(5, Math.round(score * 0.92)));
}