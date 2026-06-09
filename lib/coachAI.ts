import { Agent } from "./agents";

/* ---------------- ROLE HELPERS ---------------- */

function role(a: Agent) {
  return a.role;
}

/* ---------------- COMP ANALYZER ---------------- */

export function analyzeComp(team: Agent[]) {
  const roles = {
    Controller: 0,
    Initiator: 0,
    Duelist: 0,
    Sentinel: 0,
  };

  for (const a of team) {
    if (!a) continue;
    roles[a.role as keyof typeof roles]++;
  }

  const issues: string[] = [];

  if (roles.Controller === 0) issues.push("No Controller = weak site executes");
  if (roles.Initiator === 0) issues.push("No Initiator = no info control");
  if (roles.Sentinel === 0) issues.push("No Sentinel = weak flank control");
  if (roles.Duelist === 0) issues.push("No Duelist = low entry power");

  return {
    roles,
    issues,
  };
}

/* ---------------- SYNERGY ENGINE ---------------- */

export function getSynergy(team: Agent[]) {
  const pairs: Record<string, number> = {};

  const add = (a: string, b: string, val: number) => {
    const key = [a, b].sort().join("-");
    pairs[key] = (pairs[key] || 0) + val;
  };

  const names = team.map((a) => a?.name).filter(Boolean) as string[];

  for (let i = 0; i < names.length; i++) {
    for (let j = i + 1; j < names.length; j++) {
      const a = names[i];
      const b = names[j];

      // basic known synergies
      if (
        (a === "Jett" && b === "Omen") ||
        (a === "Omen" && b === "Jett")
      ) add(a, b, 15);

      if (
        (a === "KAY/O" && b === "Raze") ||
        (a === "Raze" && b === "KAY/O")
      ) add(a, b, 10);

      if (
        (a === "Sova" && b === "Killjoy") ||
        (a === "Killjoy" && b === "Sova")
      ) add(a, b, 12);

      if (
        (a === "Fade" && b === "Raze") ||
        (a === "Raze" && b === "Fade")
      ) add(a, b, 10);
    }
  }

  return Object.entries(pairs)
    .map(([pair, score]) => ({ pair, score }))
    .sort((a, b) => b.score - a.score);
}

/* ---------------- ROUND COACH ---------------- */

export function getRoundPlan(
  round: number,
  map: string,
  team: Agent[]
) {
  const comp = analyzeComp(team);

  const base = {
    1: "Pistol: play default, no hero peeks unless Duelist",
    2: "Anti-eco: expect stacked sites, use utility first",
    3: "Bonus: punish weak site, force rotations",
    4: "Gun round: establish mid control",
    5: "Timeout check: adapt based on enemy patterns",
  };

  let plan = base[(round as keyof typeof base) || 1];

  if (comp.roles.Controller === 0)
    plan += " | WARNING: no smokes = slow executes";

  if (comp.roles.Initiator === 0)
    plan += " | WARNING: no info = risky executes";

  return plan;
}

/* ---------------- FINAL COACH SUMMARY ---------------- */

export function getCoachSummary(team: Agent[]) {
  const comp = analyzeComp(team);
  const synergy = getSynergy(team);

  return {
    comp,
    synergy,
  };
}