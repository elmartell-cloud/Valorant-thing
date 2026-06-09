export const COACH: Record<string, any> = {
    Ascent: {
      Controller: ["Omen", "Astra"],
      Initiator: ["Sova", "KAY/O"],
      Duelist: ["Jett", "Neon"],
      Sentinel: ["Killjoy", "Cypher"],
    },
    Bind: {
      Controller: ["Brimstone", "Viper"],
      Initiator: ["Skye", "Fade"],
      Duelist: ["Raze", "Phoenix"],
      Sentinel: ["Cypher", "Killjoy"],
    },
    Haven: {
      Controller: ["Omen", "Harbor"],
      Initiator: ["Skye", "Sova"],
      Duelist: ["Jett", "Yoru"],
      Sentinel: ["Killjoy", "Cypher"],
    },
  };
  
  export function getCoach(map: string, role: string) {
    return COACH[map]?.[role] || [];
  }