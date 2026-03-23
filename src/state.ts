import { createInterface, type Interface } from "readline";
import { PokeAPI } from "./pokeapi.js";

export type State = {
  rl: Interface;
  commands: Record<string, CLICommand>;
  pokeapi: PokeAPI;
  nextLocationsURL: string | null;
  prevLocationsURL: string | null;
  pokedex: Record<string, Pokemon>;
};

export type Pokemon = {
  id: number;
  name: string;
  base_experience: number;
  [key: string]: any;
};

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export function initState(): State {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > "
  });
  const commands = {} as Record<string, CLICommand>; // Will be filled after import
  const pokeapi = new PokeAPI(30000); // 30 seconds cache interval
  const pokedex: Record<string, Pokemon> = {};
  return { rl, commands, pokeapi, nextLocationsURL: null, prevLocationsURL: null, pokedex };
}
