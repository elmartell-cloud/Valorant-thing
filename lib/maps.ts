export type Map = {
    uuid: string;
    name: string;
    image: string;
  };
  
  export async function fetchMaps(): Promise<Map[]> {
    const res = await fetch("https://valorant-api.com/v1/maps");
    const json = await res.json();
  
    return json.data
      .filter((m: any) => m.displayName && !m.displayName.includes("The Range"))
      .map((m: any) => ({
        uuid: m.uuid,
        name: m.displayName,
        image: m.splash,
      }));
  }