
export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: Array<{ name: string; url: string }>;
};

export type Location = {
  id: number;
  name: string;
  pokemon_encounters: Array<{
    pokemon: { name: string; url: string };
    [key: string]: any;
  }>;
};

import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private cache: Cache;

  constructor(cacheInterval = 30000) {
    this.cache = new Cache(cacheInterval);
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL || `${PokeAPI.baseURL}/location-area?limit=20`;
    const cached = this.cache.get<ShallowLocations>(url);
    if (cached) {
      console.log("[cache] hit for:", url);
      return cached;
    }
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Failed to fetch locations: ${res.status}`);
    const data = await res.json();
    this.cache.add(url, data);
    return data;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
    const cached = this.cache.get<Location>(url);
    if (cached) {
      console.log("[cache] hit for:", url);
      return cached;
    }
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Failed to fetch location: ${res.status}`);
    const data = await res.json();
    this.cache.add(url, data);
    return data;
  }

  stopCache() {
    this.cache.stopReapLoop();
  }
}
