import type { State } from "./state.js";

export async function commandExplore(state: State, areaName?: string): Promise<void> {
  if (!areaName) {
    console.log("Please provide a location area name. Usage: explore <area_name>");
    return;
  }
  try {
    console.log(`Exploring ${areaName}...`);
    const location = await state.pokeapi.fetchLocation(areaName);
    const pokemonEncounters = location.pokemon_encounters || [];
    if (pokemonEncounters.length === 0) {
      console.log("No Pokemon found in this area.");
      return;
    }
    console.log("Found Pokemon:");
    for (const encounter of pokemonEncounters) {
      if (encounter.pokemon && encounter.pokemon.name) {
        console.log(` - ${encounter.pokemon.name}`);
      }
    }
  } catch (err) {
    console.error("Failed to explore area:", err);
  }
}
