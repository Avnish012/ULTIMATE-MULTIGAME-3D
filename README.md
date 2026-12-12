# MULTIGAME 3D

A browser-based multi-game platform with a Netflix-inspired discovery experience. The first playable title is **Racing 3D**.

## Product direction

- One platform, multiple independently developed games.
- Solo play first; online multiplayer added after the core game loop is stable.
- Responsive desktop and mobile interface.
- Player accounts, cloud saves, achievements and leaderboards planned as platform services.
- Every feature addition and removal is recorded in [CHANGELOG.md](./CHANGELOG.md).

## Planned technology

- Next.js + React + TypeScript for the web platform.
- Three.js with React Three Fiber for browser-based 3D games.
- Node.js + Socket.IO for authoritative real-time multiplayer sessions.
- Supabase for authentication, player profiles and persistent progression.
- GitHub Actions for lint, type checks and build verification.

## Development milestones

1. **Foundation:** app shell, game catalog, responsive UI, architecture and changelog.
2. **Racing 3D – solo prototype:** 3D track, controllable car, camera, laps, timer and local results.
3. **Racing progression:** garage, car selection, settings and saved best times.
4. **Multiplayer:** rooms, matchmaking, server-authoritative race state and reconnect handling.
5. **Platform services:** accounts, cloud saves, leaderboards and achievements.
6. **Game expansion:** add more games through isolated game modules.

## Local development

The application scaffold will be added in the first implementation milestone. Once the package files are present:

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Project principles

- Inspect existing code before adding or removing features.
- Keep each game isolated from the platform shell.
- Do not expose Supabase service-role keys or multiplayer secrets in browser code.
- Do not claim multiplayer is available until server-side validation and tests pass.
- Keep documentation and changelog synchronized with code changes.
