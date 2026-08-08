# 08 — Tech Stack

> Статус: согласован (fast-track под конкурс)  
> Предыдущий: [07_BUSINESS_MODEL.md](./07_BUSINESS_MODEL.md) ✓  
> Следующий: [09_GAME_SDK.md](./09_GAME_SDK.md)

---

## 1. Принцип

Один язык: **TypeScript** — app, API, realtime, будущий SDK.  
Цель конкурса: рабочий MVP + чистый GitHub, не идеальный enterprise.

---

## 2. Стек MVP (зафиксировано)

| Слой | Выбор | Почему |
|------|--------|--------|
| Mobile | **Expo + React Native + TypeScript** | Быстрый старт Android+iOS, один код |
| Backend | **NestJS + TypeScript** | Структура, скорость, один язык |
| DB | **PostgreSQL** | Users, friends, lobbies, messages, games |
| Cache / presence | **Redis** | Online, lobby ephemeral, sessions |
| Realtime | **WebSocket** (Nest gateway) | Lobby, chat, game events |
| Voice | **Managed WebRTC** (LiveKit Cloud или аналог) | Не писать SFU с нуля до демо |
| Games | **HTML5 в WebView** | Змейка, КНБ, рисовалка |
| Storage | S3-compatible | Аватары |
| Push | FCM + APNs (Expo Notifications) | Инвайты оффлайн |
| Monorepo | pnpm / npm workspaces | `apps/mobile`, `apps/api`, `games/*` |

---

## 3. Non-choices (сейчас)

- Unity как оболочка приложения
- Microservices zoo
- Self-hosted SFU в день 1
- Native game modules
- GraphQL обязательно

---

## 4. Voice provider (решение по умолчанию)

**LiveKit Cloud** (или Daily/Agora, если проще подключить) — managed, быстрее до демо.  
Самописный WebRTC — только если упрёмся в стоимость/лимиты.

---

## Решение по этому документу

- [x] Стек согласован
- [x] Voice: managed first
- [x] Можно переходить к `09_GAME_SDK.md`
