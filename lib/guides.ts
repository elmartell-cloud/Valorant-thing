import { Agent } from "./agents";

type Site = "A" | "B" | "C" | "MID" | "LURK";

/* ---------------- BASE ROLE LOGIC ---------------- */

function roleBlock(role: string, site: Site) {
  switch (role) {
    case "Duelist":
      return `
ROLE: DUELIST
- You take space, not hold it
- Entry timing > kills
- ${site === "LURK" ? "Avoid lurking unless team controls map" : "Be first contact on executes"}
`;

    case "Controller":
      return `
ROLE: CONTROLLER
- You enable site hits with smokes
- Never entry first
- Control choke points on ${site}
`;

    case "Initiator":
      return `
ROLE: INITIATOR
- You create fights, not take them
- Utility must lead every push on ${site}
`;

    case "Sentinel":
      return `
ROLE: SENTINEL
- You anchor and punish flanks
- Hold ${site} until rotation is needed
`;
    default:
      return "";
  }
}

/* ---------------- SITE LOGIC ---------------- */

function siteBlock(site: Site) {
  switch (site) {
    case "A":
      return `
SITE A
- Expect heavy utility early
- Take space slowly or explode fast depending on comp
- Post plant = crossfire setup
`;

    case "B":
      return `
SITE B
- Most default-heavy site
- Watch for rotations from mid
- Utility timing decides round
`;

    case "C":
      return `
SITE C
- Often weakest defended site
- Great for late-round hits
- Lurk pressure is strongest here
`;

    case "MID":
      return `
MID CONTROL
- Mid = map control, not kills
- Winning mid unlocks both sites
`;

    case "LURK":
      return `
LURK ROLE
- You are away from team
- You punish rotations
- You ONLY fight when advantage is created
`;
  }
}

/* ---------------- AGENT SPECIFIC MODIFIERS ---------------- */

function agentBlock(agent: Agent, site: Site, map: string) {
  const name = agent.name;

  if (name === "KAY/O") {
    return `
KAY/O SPECIFIC
- Knife BEFORE execute on ${site}
- Flash for teammates, not ego duels
- Suppress rotations on ${map}
`;
  }

  if (name === "Jett") {
    return `
JETT SPECIFIC
- Take first contact on ${site}
- Dash OUT after creating space
- OP or entry depending on round state
`;
  }

  if (name === "Omen") {
    return `
OMEN SPECIFIC
- Smoke choke BEFORE execute
- Paranoia timing wins rounds on ${site}
- Can lurk if team has control
`;
  }

  if (name === "Sova") {
    return `
SOVA SPECIFIC
- Drone or dart ${site} before entry
- You enable fights, never start them
`;
  }

  if (name === "Cypher") {
    return `
CYPHER SPECIFIC
- Lock ${site} with traps early
- Play passive until info triggers
- Punish flanks and late lurks
`;
  }

  return `
GENERAL:
- Play your role correctly on ${site}
`;
}

/* ---------------- MAIN EXPORT ---------------- */

export function getSiteGuide(
  agent: Agent | null,
  map: string,
  site: Site
) {
  if (!agent || !map) return "Select agent + map + site.";

  return `
${agent.name} — ${map} — ${site}

${roleBlock(agent.role, site)}

${siteBlock(site)}

${agentBlock(agent, site, map)}
`;
}