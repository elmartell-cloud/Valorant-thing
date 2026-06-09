import { Agent } from "./agents";

/**
 * Simulated but stable win-rate system:
 * - Based on agent role + map identity hash
 * - Will always return same value for same input
 */

function hash(str: string) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) % 1000;
  }
  return h;
}

export function getWinRate(agent: Agent, map: string) {
  const base =
    agent.role === "Duelist"
      ? 50
      : agent.role === "Controller"
      ? 52
      : agent.role === "Initiator"
      ? 51
      : 49;

  const variance = (hash(agent.name + map) % 20) - 10;

  return Math.max(35, Math.min(65, base + variance));
}