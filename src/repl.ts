
import { initState, State } from "./state.js";
import { getCommands } from "./commands.js";

export function startREPL() {
  const state: State = initState();
  state.commands = getCommands();

  state.rl.prompt();

  state.rl.on("line", async (line: string) => {
    const words = cleanInput(line);
    if (words.length === 0) {
      state.rl.prompt();
      return;
    }
    const command = words[0];
    const args = words.slice(1);
    const cmdHandler = state.commands[command];
    if (cmdHandler) {
      try {
        await cmdHandler.callback(state, ...args);
      } catch (err) {
        console.error("Error executing command:", err);
      }
    } else {
      console.log("Unknown command");
    }
    state.rl.prompt();
  });
}
  export function cleanInput(input: string): string[] {
  return input
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
}

