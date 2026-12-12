# Architecture

## Platform layers

- **Web shell:** Next.js, React and TypeScript. Owns navigation, discovery, player profile UI and game launching.
- **Game runtime:** Three.js and React Three Fiber. Each game is an isolated module registered in a typed game catalog.
- **Platform data:** Supabase Auth and Postgres for accounts, profiles and persistent progression (planned).
- **Multiplayer:** separate Node.js + Socket.IO service. The server validates race state and results; clients send inputs only.

## Target repository layout

- `app/` — routes, layouts and API endpoints.
- `components/platform/` — navigation, game cards and catalog shelves.
- `components/game-host/` — loading, errors and fullscreen game container.
- `games/racing-3d/` — scene, vehicle, track, input, physics and race rules.
- `lib/games/` — game registry and shared game contracts.
- `lib/auth/` and `lib/database/` — account and data access.
- `server/multiplayer/` — authoritative multiplayer server (future).
- `supabase/migrations/` — database migrations (future).
- `docs/decisions/` — architecture decisions.

## Delivery order for Racing 3D

1. Responsive 3D render loop.
2. Keyboard and mobile touch controls.
3. Track boundaries, vehicle movement and follow camera.
4. Lap/checkpoint validation and race timer.
5. AI opponents, garage and local records.
6. Online rooms, matchmaking and authoritative server simulation.

## Security and quality

- Never expose Supabase service-role keys in browser code.
- Enable row-level security before storing player data.
- Validate multiplayer inputs and race results on the server.
- Run type-check, lint, production build and game-rule tests before releases.
- Inspect existing code before adding/removing features and record all changes in CHANGELOG.md.
