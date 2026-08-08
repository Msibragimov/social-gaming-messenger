# Social Gaming Messenger

Mobile social gaming MVP: **Play → lobby → friends → voice/chat → game → Play Again**.

Built for a working demo (President Tech Award track).

## Stack

- `apps/mobile` — Expo React Native (Android + iOS)
- `apps/api` — NestJS + Prisma (SQLite for local demo)
- `games/` — HTML5 games (RPS, Snake, Drawing)
- `packages/shared` — shared types
- `docs/` — product docs

## Quick start

```bash
cd "games chat"
npm install --legacy-peer-deps
npm run db:push -w @sgm/api
npm run db:seed -w @sgm/api
npm run api
```

In another terminal:

```bash
npm run mobile
```

Project uses **Expo SDK 54** (matches current Expo Go).  
Scan QR with Expo Go on the phone (same Wi‑Fi), or:

```bash
npm run mobile:tunnel
```

for friends not on your LAN (Expo tunnel). API must still be reachable — for same-Wi‑Fi friends set phone to your PC LAN IP in `apps/mobile/src/config.ts` if auto-detect fails.

Demo users after seed:

- `alice` / `password123`
- `bob` / `password123`  
(already friends)

## Demo script (2 phones / 2 simulators)

1. Log in as alice and bob
2. Alice taps **Play** → lobby opens (host)
3. Alice invites `bob` (or Bob sees open lobby → join request)
4. Room chat in lobby
5. Host selects **Rock Paper Scissors** → **Start game**
6. Play → back to lobby → pick another game

## Notes

- Voice: UI stub for now; LiveKit wiring is next (managed WebRTC).
- SQLite is for fast local MVP; production path is PostgreSQL + Redis (see `docs/08_TECH_STACK.md`).
- API default: `http://localhost:3001` (Android emulator uses LAN IP from Expo).

## Docs

See [`docs/README.md`](./docs/README.md).
