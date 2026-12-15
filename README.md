![Social Gaming Messenger](docs/banner-sgm.png)

# Social Gaming Messenger

**A mobile messenger with party mini-games built in.** Hit **Play**, invite friends into a lobby, chat, launch a game, play again. No switching apps, no sending links.

It sits between my two interests, game development and full-stack engineering: a real-time social backend that hosts sandboxed HTML5 games inside a React Native app.

![Expo](https://img.shields.io/badge/Expo_SDK-54-000020?logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-0.81-61DAFB?logo=react&logoColor=black)
![NestJS](https://img.shields.io/badge/NestJS-11-E0234E?logo=nestjs&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-6-2D3748?logo=prisma&logoColor=white)
![Socket.IO](https://img.shields.io/badge/Socket.IO-4-010101?logo=socketdotio&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)

> Solo project, built as a working MVP for the President Tech Award (Uzbekistan) track.

## Highlights

- **The loop is Play → Lobby → Game → Play Again.** A host creates a lobby, invites friends or accepts join requests from friends who see an "open" lobby, chats in the room, picks a game and starts it. When the game ends, everyone lands back in the lobby.
- **Pluggable HTML5 game runtime.** Games are standalone `index.html` files served by the API under `/games/*` and rendered in a `WebView`. The app passes `sessionId`, `userId`, `apiBase` and a JWT through the query string. Games report back via `ReactNativeWebView.postMessage` and `POST /games/sessions/:id/end`.
- **Real-time layer on Socket.IO.** A JWT-authenticated NestJS gateway joins each socket to `user:<id>` and `lobby:<id>` rooms, then pushes presence updates, lobby events and relayed in-game events (`game.event`).
- **One source of truth for types.** `@sgm/shared` (npm workspaces) holds the domain types and the `GAME_CATALOG` (RPS 2p, Snake Together 2–4p, Drawing) used by both API and app.
- **Safety from day one.** Block/report endpoints and a moderation module come with the MVP, alongside friendships, invites, join requests, DMs and game-session history in Prisma.

## Tech stack

| Layer | Tech |
|---|---|
| Mobile | Expo SDK 54, React Native 0.81, Expo Router, `react-native-webview`, `socket.io-client` |
| API | NestJS 11, Prisma 6, Passport-JWT, bcrypt, class-validator, Socket.IO |
| Database | SQLite for the local demo (PostgreSQL + Redis planned, see `docs/08_TECH_STACK.md`) |
| Games | Plain HTML5/JS: Rock Paper Scissors, Snake Together, Drawing |
| Tooling | TypeScript, npm workspaces monorepo |

## Architecture

```mermaid
flowchart LR
  subgraph Mobile["Expo app (apps/mobile)"]
    UI["Screens: auth, friends, DM, lobby"]
    WV["WebView game host"]
  end
  subgraph API["NestJS API (apps/api)"]
    REST["REST: auth, users, friends, lobby, chat, games, moderation"]
    GW["Socket.IO gateway (JWT)"]
    STATIC["Static /games/*"]
  end
  DB[("Prisma + SQLite")]
  GAMES["games/: rps, snake, drawing"]
  SHARED["packages/shared: types + GAME_CATALOG"]

  UI -- "HTTP + JWT" --> REST
  UI <-- "presence, lobby, game events" --> GW
  WV -- "loads index.html" --> STATIC
  STATIC --- GAMES
  WV -- "POST session end" --> REST
  REST --> DB
  SHARED -.-> UI
  SHARED -.-> REST
```

## Getting started

Requirements: Node.js 20+, and the Expo Go app (SDK 54) on a phone or an emulator.

```bash
# from the repository root
npm install --legacy-peer-deps

# API config (SQLite file DB, dev JWT secret)
cp apps/api/.env.example apps/api/.env

npm run db:push      # create the SQLite schema
npm run db:seed      # demo users
npm run api          # http://localhost:3001
```

In a second terminal:

```bash
npm run mobile         # Expo dev server: scan the QR code with Expo Go (same Wi-Fi)
npm run mobile:tunnel  # alternative: Expo tunnel for devices off your LAN
```

The app finds the API on the Expo dev host at port `3001` automatically (`apps/mobile/src/config.ts`). If that fails, set your PC's LAN IP there.

**Demo accounts** (already friends): `alice` / `password123` and `bob` / `password123`.

### Two-device demo

1. Log in as `alice` on one device and `bob` on the other.
2. Alice taps **Play**, which opens a lobby with her as host.
3. Alice invites `bob`, or Bob sees the open lobby and sends a join request.
4. Chat in the lobby room.
5. Host selects **Rock Paper Scissors** and taps **Start game**.
6. Finish the round, return to the lobby, pick another game.

## Project structure

```
.
├── apps/
│   ├── api/             # NestJS + Prisma: auth, friends, lobby, chat, games, presence, realtime, moderation
│   └── mobile/          # Expo Router app: (auth) and (app) route groups
├── games/               # HTML5 mini-games served at /games/*
│   ├── rps/  snake/  drawing/
├── packages/shared/     # Shared TS types + game catalog
└── docs/                # Product docs (vision, MVP, UX, competitors, business model, architecture, roadmap; in Russian)
```

## Status and roadmap

MVP. The core social and game loop works end to end on two devices.

- [x] Auth, friends, DMs, lobbies, invites and join requests
- [x] Three HTML5 games running in a WebView, with session results
- [x] Socket.IO presence and lobby events
- [ ] Voice chat in lobbies (currently a UI stub, LiveKit/WebRTC planned)
- [ ] PostgreSQL + Redis for production, push notifications
- [ ] Public Game SDK so third parties can ship games (see `docs/09_GAME_SDK.md`)

---

Built by **Muhammadsaid Ibragimov** · [msibragimov.github.io](https://msibragimov.github.io)
