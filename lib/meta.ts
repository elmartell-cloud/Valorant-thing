export const META_COMP: Record<string, string[]> = {
    Ascent: ["Jett", "Sova", "KAY/O", "Omen", "Killjoy"],
    Bind: ["Raze", "Fade", "Brimstone", "Viper", "Cypher"],
    Haven: ["Jett", "Skye", "Omen", "Killjoy", "Sova"],
    Icebox: ["Jett", "Sova", "Viper", "Harbor", "Killjoy"],
    Lotus: ["Raze", "Fade", "Omen", "Killjoy", "Viper"],
    Split: ["Raze", "Breach", "Omen", "Cypher", "Killjoy"],
  };
  
  export function getMetaComp(map: string) {
    return META_COMP[map] || [];
  }