import type { State } from "./state.js";

export async function commandInspect(state: State, pokemonName?: string): Promise<void> {
  if (!pokemonName) {
    console.log("Please provide a Pokemon name. Usage: inspect <pokemon>");
    return;
  }
  const pokemon = state.pokedex[pokemonName];
  if (!pokemon) {
    console.log("you have not caught that pokemon");
    return;
  }
  console.log(`Name: ${pokemon.name}`);
  console.log(`Height: ${pokemon.height}`);
  console.log(`Weight: ${pokemon.weight}`);
  if (pokemon.stats && Array.isArray(pokemon.stats)) {
    console.log("Stats:");
    for (const stat of pokemon.stats) {
      if (stat.stat && stat.stat.name && stat.base_stat !== undefined) {
        console.log(`  -${stat.stat.name}: ${stat.base_stat}`);
      }
    }
  }
  if (pokemon.types && Array.isArray(pokemon.types)) {
    console.log("Types:");
    for (const t of pokemon.types) {
      if (t.type && t.type.name) {
        console.log(`  - ${t.type.name}`);
      }
    }
  }
}
