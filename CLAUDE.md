# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Setup

This project runs inside Docker. All commands go through `make` targets that delegate to `docker compose`.

```bash
make up        # Start the container
make down      # Stop and remove containers
make logs      # Tail live logs from the dev server
make shell     # Open a shell inside the container
```

### Common workflows

```bash
make install          # npm install inside the container
make add PKG=<name>   # Install a package
make remove PKG=<name># Remove a package
make build            # Production build inside the container
make clean            # Stop containers and wipe node_modules volume
```

To run the Vite dev server manually (without restarting the container):
```bash
make dev
```

To lint:
```bash
make shell
# then inside the container:
npm run lint
```

There is no test suite configured in this project.

## Architecture

A minimal React 19 + Vite app implementing a tic-tac-toe board.

- `src/index.jsx` — entry point; mounts `<App>` into `#root` via `createRoot`
- `src/App.jsx` — `Board` component; owns all game state (`squares` array of 9, current player `char`)
- `src/components/Square.jsx` — stateless button component; receives `value` and `onSquareClick` props
- `src/styles.css` — global styles

**State management note:** `char` and `setChar` are declared as module-level `let` variables and populated from `useState` inside `Board`. This is a non-standard pattern — `char`/`setChar` are not properly scoped to the component and `handleSquareClick`/`nextPlayer` are plain functions outside the component that close over these module-level references. This works only because there is a single `Board` instance, but it is not idiomatic React.