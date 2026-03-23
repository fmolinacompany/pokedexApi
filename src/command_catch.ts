import type { State, Pokemon } from "./state.js";

export async function commandCatch(state: State, pokemonName?: string): Promise<void> {
  if (!pokemonName) {
    console.log("Please provide a Pokemon name. Usage: catch <pokemon>");
    return;
  }
  try {
    console.log(`Throwing a Pokeball at ${pokemonName}...`);
    // Use the Pokemon endpoint
    const url = `https://pokeapi.co/api/v2/pokemon/${pokemonName}`;
    const cached = state.pokeapi["cache"]?.get<Pokemon>(url); // Try to use cache if possible
    let pokemon: Pokemon;
    if (cached) {
      pokemon = cached;
    } else {
      const res = await fetch(url);
      if (!res.ok) {
        console.log(`${pokemonName} could not be found!`);
        return;
      }
      pokemon = await res.json();
      state.pokeapi["cache"]?.add(url, pokemon);
    }
    // Catch logic: harder if base_experience is high
    const baseExp = pokemon.base_experience || 50;
    const catchChance = Math.max(0.2, 1 - baseExp / 400); // never less than 20%
    if (Math.random() < catchChance) {
      if (state.pokedex[pokemon.name]) {
        console.log(`${pokemon.name} is already in your Pokedex!`);
      } else {
        state.pokedex[pokemon.name] = pokemon;
        console.log(`${pokemon.name} was caught!`);
      }
    } else {
      console.log(`${pokemon.name} escaped!`);
    }
  } catch (err) {
    console.error("Failed to catch Pokemon:", err);
  }
}
