# Tic-Tac-Toe — React 19 + Vite

A classic Tic-Tac-Toe game built with React 19 and Vite, containerised with Docker for a zero-install local setup.

## Features

- Two-player turn-based gameplay (X and O)
- Win and draw detection
- Move history with time-travel — jump back to any previous board state
- Buttons disabled after game over to prevent extra moves

## Project structure

```
src/
├── index.jsx           # Entry point — mounts <App> into #root
├── App.jsx             # Root component — renders <Game>
├── styles.css          # Global styles
└── components/
    ├── Game.jsx        # Owns history and currentMove state; coordinates Board + History
    ├── Board.jsx       # Renders the 3×3 grid; detects winner/draw; fires onNewMove
    ├── Square.jsx      # Single button cell — stateless, receives value + click handler
    └── History.jsx     # Renders the move list; calls redoHistory on button click
```

### Component tree

```
App
└── Game          (state: history[], currentMove)
    ├── Board     (state: none — driven by props)
    │   └── Square × 9
    └── History
```

## Getting started

The dev environment runs inside Docker — no local Node.js required.

```bash
make up       # Build and start the container
make logs     # Watch the Vite dev server output
```

The app is served at `http://localhost:5173` by default.

## Available make targets

| Command | Description |
|---|---|
| `make up` | Start the container |
| `make down` | Stop and remove containers |
| `make restart` | Restart the dev server |
| `make logs` | Tail live logs |
| `make shell` | Open a shell inside the container |
| `make dev` | Start the Vite dev server manually |
| `make install` | Run `npm install` inside the container |
| `make add PKG=<name>` | Install a package |
| `make remove PKG=<name>` | Remove a package |
| `make build` | Production build inside the container |
| `make clean` | Stop containers and wipe the node_modules volume |

## Tech stack

| | |
|---|---|
| UI library | React 19 |
| Build tool | Vite 8 |
| Linter | ESLint 9 with `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh` |
| Runtime | Node inside Docker |

## Linting

```bash
make shell
npm run lint
```

There is no test suite configured in this project.