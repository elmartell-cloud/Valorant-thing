export type Agent = {
    uuid: string;
    name: string;
    role: string;
    image: string;
  };
  
  export async function fetchAgents(): Promise<Agent[]> {
    const res = await fetch(
      "https://valorant-api.com/v1/agents?isPlayableCharacter=true"
    );
  
    const json = await res.json();
  
    return json.data.map((a: any) => ({
      uuid: a.uuid,
      name: a.displayName,
      role: a.role?.displayName ?? "Unknown",
      image: a.displayIcon,
    }));
  }