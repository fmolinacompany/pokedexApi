# Pokedex REPL

**Author:** Fran Molina

## Description

This project is a command-line Pokedex REPL (Read-Eval-Print Loop) that interacts with the PokeAPI. It was developed as a practical exercise for the Boot.dev course. The application is implemented in TypeScript and Node.js, featuring a caching system and a variety of commands to explore, catch, and inspect Pokémon.

## Features

- Explore Pokémon location areas and paginate through them
- View Pokémon available in a specific area
- Catch Pokémon and add them to your personal Pokedex
- Inspect detailed stats and types of caught Pokémon
- List all Pokémon you have caught
- Caching system for fast repeated API requests
- Modular command system for easy extension

## How to Use

### Commands

- `help` — Show available commands
- `map` — Show the next 20 location areas
- `mapb` — Go back to the previous 20 location areas
- `explore <area_name>` — List Pokémon in a location area
- `catch <pokemon>` — Attempt to catch a Pokémon
- `inspect <pokemon>` — Show details about a caught Pokémon
- `pokedex` — List all caught Pokémon
- `exit` — Exit the Pokedex

### Running the Application

```sh
npm install
npm run dev
```

## Extending the Project

Here are some ideas to expand and improve the project:

- Implement the repl Node module for advanced input handling
- Simulate battles between Pokémon
- Add more unit tests
- Refactor code for better organization and testability
- Keep Pokémon in a "party" and allow them to level up
- Allow caught Pokémon to evolve after a set amount of time
- Persist a user's Pokedex to disk for saving progress
- Use the PokeAPI to make exploration more interactive (e.g., area choices)
- Add random wild Pokémon encounters
- Support different types of Poké Balls with varying catch rates

## Technologies

- TypeScript
- Node.js

## Credits

Project developed as part of the [Boot.dev](https://boot.dev) course
