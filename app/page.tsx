"use client";

import { analyzeComp, getSynergy, getRoundPlan } from "@/lib/coachAI";
import { getSiteGuide } from "@/lib/guides";
import { useEffect, useMemo, useState } from "react";
import { fetchAgents, Agent } from "@/lib/agents";
import { fetchMaps, Map } from "@/lib/maps";
import { getScore, getWinChance, getRoles } from "@/lib/score";
import { getMetaComp } from "@/lib/meta";
import { getWinRate } from "@/lib/winrate";
import { getAgentGuide } from "@/lib/agentGuides";



export default function Home() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [maps, setMaps] = useState<Map[]>([]);
  const [team, setTeam] = useState<(Agent | null)[]>([
    null,
    null,
    null,
    null,
    null,
  ]);
  const [site, setSite] = useState<"A" | "B" | "C" | "MID" | "LURK">("A");
  const [map, setMap] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("All");
  const [round, setRound] = useState(1);
  
  useEffect(() => {
    async function load() {
      const [a, m] = await Promise.all([fetchAgents(), fetchMaps()]);
      setAgents(a);
      setMaps(m);
    }
    load();
  }, []);

  function setSlot(index: number, agent: Agent) {
    const copy = [...team];
    copy[index] = agent;
    setTeam(copy);
  }

  function toggleAgent(agent: Agent) {
    const exists = team.find((t) => t?.name === agent.name);

    if (exists) {
      setTeam(team.map((t) => (t?.name === agent.name ? null : t)));
      return;
    }

    const emptyIndex = team.findIndex((t) => t === null);
    if (emptyIndex !== -1) setSlot(emptyIndex, agent);
  }

  const flatTeam = team.filter(Boolean) as Agent[];

  const score = getScore(flatTeam);
  const winChance = getWinChance(score);
  const roles = getRoles(flatTeam);

  const meta = getMetaComp(map);

//Site select Ui

{team[4] && (
  <div className="mt-6 p-4 border border-yellow-500/20 whitespace-pre-line text-sm text-zinc-300">
    {getAgentGuide(team[4], site)}
  </div>
)}
<div className="flex gap-2 flex-wrap mb-4">
  {["A", "B", "C", "MID", "LURK"].map((s) => (
    <button
      key={s}
      onClick={() => setSite(s as any)}
      className={`px-3 py-1 border rounded text-sm ${
        site === s
          ? "bg-red-500/30 border-red-500"
          : "bg-white/5 border-white/10"
      }`}
    >
      {s}
    </button>
  ))}
</div>

  // ---------------- SUGGESTIONS ----------------
  const suggestions = useMemo(() => {
    if (!map) return [];

    return agents
      .map((a) => ({
        ...a,
        score: getWinRate(a, map),
      }))
      .filter((a) => !flatTeam.find((t) => t.name === a.name))
      .sort((a, b) => b.score - a.score)
      .slice(0, 6);
  }, [agents, map, flatTeam]);

<div className="text-sm text-zinc-300 whitespace-pre-line">
  getSiteGuide(team[4], map, site)
</div>

  return (
    <main className="min-h-screen bg-black text-white p-6">
      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <h1 className="text-4xl font-black text-red-500">
          VALORANT COACH V19
        </h1>

        {/* MAP SELECT */}
        <select
          className="mt-4 p-3 bg-black border border-red-500/30"
          onChange={(e) => setMap(e.target.value)}
        >
          <option value="">Select Map</option>
          {maps.map((m) => (
            <option key={m.uuid}>{m.name}</option>
          ))}
        </select>

        {/* ========================= */}
        {/* TEAM (WITH ME SLOT) */}
        {/* ========================= */}
        <div className="grid grid-cols-5 gap-3 mt-6">
          {team.map((t, i) => (
            <div
              key={i}
              className={`p-2 border rounded ${
                i === 4
                  ? "border-yellow-500 bg-yellow-500/10"
                  : "border-white/10 bg-white/5"
              }`}
            >
              {t ? (
                <>
                  <img src={t.image} className="w-12 h-12 rounded mb-1" />
                  <div className="text-sm font-bold">{t.name}</div>
                  <div className="text-xs text-zinc-400">{t.role}</div>
                </>
              ) : (
                <div className="text-xs text-zinc-500">
                  {i === 4 ? "ME SLOT" : "EMPTY"}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* SCORE */}
        <div className="mt-6 p-4 border border-green-500/20">
          <div>Score: {score}/100</div>
          <div>Win Chance: {winChance}%</div>
        </div>

        {/* ========================= */}
        {/* SUGGESTIONS */}
        {/* ========================= */}
        {map && (
          <div className="mt-6 p-4 border border-blue-500/20">
            <div className="text-blue-400 font-bold mb-2">
              Suggested Picks
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {suggestions.map((a) => (
                <div
                  key={a.uuid}
                  onClick={() => toggleAgent(a)}
                  className="p-2 border border-white/10 bg-white/5 rounded cursor-pointer hover:bg-white/10"
                >
                  <div className="font-bold">{a.name}</div>
                  <div className="text-xs text-green-400">
                    WR: {a.score}%
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================= */}
        {/* AGENT SELECT GRID (RESTORED) */}
        {/* ========================= */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8">
          {agents.map((a) => {
            const selected = team.some((t) => t?.name === a.name);

            return (
              <div
                key={a.uuid}
                onClick={() => toggleAgent(a)}
                className={`p-3 border rounded cursor-pointer transition ${
                  selected
                    ? "border-red-500 bg-red-500/20"
                    : "border-white/10 bg-white/5 hover:bg-white/10"
                }`}
              >
                <img src={a.image} className="w-14 h-14 rounded mb-2" />
                <div className="font-bold">{a.name}</div>
                <div className="text-xs text-zinc-400">{a.role}</div>

                {map && (
                  <div className="text-xs text-green-400 mt-1">
                    WR: {getWinRate(a, map)}%
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* ========================= */}
        {/* ME GUIDE */}
        {/* ========================= */}
        <div className="mt-6 p-4 border border-yellow-500/20">
          <div className="text-yellow-400 font-bold mb-2">
            YOUR AGENT GUIDE
          </div>

          <div className="mt-6 p-4 border border-yellow-500/20 whitespace-pre-line text-sm text-zinc-300">
  {getSiteGuide(team[4], map, site)}
</div>
        </div>

      </div>
    </main>
  );
//-------------Round Control Ui------------------
  <div className="mt-4 flex items-center gap-2">
  <button
    onClick={() => setRound(Math.max(1, round - 1))}
    className="px-3 py-1 border border-white/10"
  >
    - Round
  </button>

  <div className="px-3 py-1 border border-red-500/30">
    Round {round}
  </div>

  <button
    onClick={() => setRound(round + 1)}
    className="px-3 py-1 border border-white/10"
  >
    + Round
  </button>
</div>
}