export type Site = "A" | "B" | "C" | "MID" | "LURK";

type Guide = {
  playstyle: string;
  coreRule: string;
  site: Record<Site, string>;
  actions: string;
};

type MapLineups = {
  [map: string]: {
    smokes?: string[];
    walls?: string[];
    molly?: string[];
    recon?: string[];
  };
};

/* ---------------- MAP LINEUPS (CORE META STARTER SET) ---------------- */

export const MAP_LINEUPS: Record<string, MapLineups> = {
  Ascent: {
    Omen: {
      smokes: [
        "Smoke A Main + Heaven before A execute",
        "Smoke Mid Catwalk to split map control",
      ],
    },
    Brimstone: {
      smokes: [
        "A Main + Heaven + CT triple smoke execute",
        "B Main + Market smoke for fast B hit",
      ],
      molly: [
        "Post plant molly default spike A",
        "Molly defuse on B site default plant",
      ],
    },
    Viper: {
      walls: [
        "Mid wall to split map control",
        "A site wall for execute split",
      ],
      molly: [
        "Post plant Molly default A site box",
      ],
    },
    Sova: {
      recon: [
        "A site recon dart from Tree for default reveal",
        "B Main recon for fast exec info",
      ],
    },
  },

  Bind: {
    Brimstone: {
      smokes: [
        "Smoke Hookah + U-Hall + Exit for B execute",
        "A Short + Lamps smoke for A hit",
      ],
      molly: [
        "Molly Hookah plant default",
      ],
    },
    Viper: {
      walls: [
        "B site wall to cut elbow + site",
      ],
      molly: [
        "Post plant Molly B default spike",
      ],
    },
  },

  Haven: {
    Omen: {
      smokes: [
        "A Long + A Site + Heaven for A execute",
        "C Site + Garage smoke for split C hit",
      ],
    },
    Sova: {
      recon: [
        "C Long recon for early info",
        "Garage recon for mid control",
      ],
    },
  },

  Icebox: {
    Viper: {
      walls: [
        "B site wall cutting default plant zone",
        "A site wall for ramp control",
      ],
      molly: [
        "B default plant post plant molly",
      ],
    },
    Sova: {
      recon: [
        "B Green default recon",
        "A Belt recon for site info",
      ],
    },
  },
};

/* ---------------- AGENT GUIDES ---------------- */

const guides: Record<string, Guide> = {
  Sage: {
    playstyle: "Support Sentinel",
    coreRule: "Utility wins rounds, not aim.",
    site: {
      A: "Wall choke early OR delay rush.",
      B: "Slow orb entry choke.",
      C: "Retake anchor.",
      MID: "Support rotations.",
      LURK: "Flank watch.",
    },
    actions: `
WALL = choke control OR retake split
SLOW = plant delay or execute stop
HEAL = post-duel only
REVIVE = after site secured
`,
  },

  Omen: {
    playstyle: "Controller / lurk smoker",
    coreRule: "Smokes decide timing.",
    site: {
      A: "Smoke entry + heaven.",
      B: "Execute smoke setup.",
      C: "Lurk pressure.",
      MID: "Mid control smokes.",
      LURK: "Secondary lurk.",
    },
    actions: `
SMOKE BEFORE ENTRY
PARANOIA = timing swing tool
FAKE TP = rotate bait
`,
  },

  Brimstone: {
    playstyle: "Execute controller",
    coreRule: "You enable fast hits.",
    site: {
      A: "Triple smoke execute A.",
      B: "Fast B rush smokes.",
      C: "Post plant control.",
      MID: "Avoid solo mid.",
      LURK: "No lurk.",
    },
    actions: `
SMOKES = choke + heaven + back site
MOLLY = post plant ONLY
ULT = execute or retake
`,
  },

  Viper: {
    playstyle: "Zone controller",
    coreRule: "You split maps.",
    site: {
      A: "Wall splits site.",
      B: "Default control.",
      C: "Post plant lockdown.",
      MID: "Slow pressure.",
      LURK: "Defensive lurk.",
    },
    actions: `
WALL = split site geometry
MOLLY = post plant control
ULT = site lockdown
`,
  },

  Sova: {
    playstyle: "Info initiator",
    coreRule: "No info = no entry.",
    site: {
      A: "Drone before entry.",
      B: "Recon timing.",
      C: "Delay execute.",
      MID: "Info control.",
      LURK: "Info flank.",
    },
    actions: `
DRONE BEFORE ENTRY
RECON = execute timing trigger
SHOCK = post plant
`,
  },
};

/* ---------------- MAIN EXPORT ---------------- */

export function getAgentGuide(
  agent: { name: string },
  site: Site,
  map?: string
) {
  const g = guides[agent?.name];
  const mapData = map ? MAP_LINEUPS[map]?.[agent?.name] : null;

  if (!g) return `${agent?.name} — No guide available.`;

  return `
${agent.name} — ${site}${map ? ` (${map})` : ""}

PLAYSTYLE:
${g.playstyle}

CORE RULE:
${g.coreRule}

SITE PLAN:
${g.site[site]}

UTILITY ACTIONS:
${g.actions}

${mapData ? `
MAP LINEUPS (${map}):

SMOKES:
${mapData.smokes?.join("\n") || "-"}

WALLS:
${mapData.walls?.join("\n") || "-"}

MOLLY:
${mapData.molly?.join("\n") || "-"}

RECON:
${mapData.recon?.join("\n") || "-"}
` : ""}
`;
}