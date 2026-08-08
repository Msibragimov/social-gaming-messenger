# 10 — Architecture

> Статус: согласован (fast-track под конкурс)  
> Предыдущий: [09_GAME_SDK.md](./09_GAME_SDK.md) ✓  
> Следующий: [11_MODERATION_AND_SECURITY.md](./11_MODERATION_AND_SECURITY.md)

---

## 1. Схема MVP

```
Expo App (Android + iOS)
        │
        ▼
NestJS modular monolith
  Auth · Users · Friends · Chat(DM)
  Lobby · GameSession · Notifications
        │
   PostgreSQL · Redis · Object Storage
        │
Realtime: WebSocket
Voice:    LiveKit (managed)
Games:    WebView + HTML5 + game bridge
```

Не дробим на микросервисы до PMF.

---

## 2. Ключевые доменные объекты

- **User / Profile**
- **Friendship**
- **Lobby** (host, privacy private|open_friends, members, voiceRoomId)
- **LobbyInvite** / **JoinRequest**
- **GameDefinition** + **GameSession**
- **Message** (dm thread | lobby channel)
- **Push devices**

---

## 3. Зафиксированные решения

| Вопрос | Решение |
|--------|---------|
| Монолит vs services | Modular monolith |
| Voice | Managed (LiveKit) |
| Game sync | Host-authoritative + WS для простых игр |
| Active lobbies | 1 active lobby на пользователя |
| Auth MVP | Email+password **или** username+password (быстрее); OAuth later |
| Host leave | Host migration → следующий участник |

---

## 4. Demo-path (для жюри)

Счастливый путь на 2 телефонах:

1. Два аккаунта, друзья
2. A жмёт Играть → лобби
3. Invite B (или B join request)
4. Voice + chat
5. Host выбирает игру → Start
6. Доиграть → Play Again

GitHub: читаемые `apps/`, `games/`, `docs/`, README с запуском.

---

## Решение по этому документу

- [x] Архитектура MVP согласована
- [x] Можно переходить к `11_MODERATION_AND_SECURITY.md`
