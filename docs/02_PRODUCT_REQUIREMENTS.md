# 02 — Product Requirements

> Статус: согласован  
> Предыдущий: [01_PRODUCT_VISION.md](./01_PRODUCT_VISION.md) ✓  
> Следующий: [03_MVP.md](./03_MVP.md)

Этот документ описывает **готовый продукт** (V1+), а не первую версию.  
Что входит в MVP — отдельно в `03_MVP.md`.

---

## 1. Аккаунты и профиль

- Регистрация (email / phone / OAuth — решение в Tech)
- Логин / логаут / восстановление доступа
- Профиль: аватар, ник, bio, статус
- Онлайн / офлайн / «в игре» / «в комнате»
- Блокировка пользователей
- Настройки приватности (кто может писать / приглашать)
- Возрастной статус / parental controls (см. moderation)

---

## 2. Друзья и социальный граф

- Поиск пользователей
- Запрос в друзья / принять / отклонить
- Список друзей + онлайн-статус
- «Friends are playing» — кто во что играет прямо сейчас
- Быстрый **Join** к активной сессии друга (с учётом приватности комнаты)
- Приглашение в room / игру по deep link
- Недавние контакты / люди, с кем недавно играл

---

## 3. Мессенджер

### 3.1 1-to-1 чат

- Текст
- Изображения
- Файлы
- Голосовые сообщения
- Реакции
- Reply / quote
- Forward
- Read / delivery status (по возможности)
- Typing indicator

### 3.2 Групповые чаты

- Создание группы («My Friends»)
- Участники, роли, настройки
- Текстовый чат
- Голосовой канал (опционально привязанный)
- Быстрый переход: группа → room → game

### 3.3 Системные сообщения в чате

- «X joined the room»
- «Game started: Drawing Battle»
- «Y invited you to play»

---

## 4. Rooms (ядро продукта)

Room / Party / Space содержит:

| Компонент | Описание |
|-----------|----------|
| Participants | Список + статусы (mute, speaking, in-game) |
| Text chat | Чат комнаты |
| Voice | Общий voice для всех участников |
| Current game | Текущая / выбранная игра |
| Controls | Invite, Play, Leave, Settings |
| Privacy | Public / Friends / Invite-only |

Возможности:

- Создать room
- Пригласить друзей
- Присоединиться по ссылке / коду
- Kick / promote host (базовые роли)
- Сменить игру, не разрушая room
- Play Again / New Game без выхода из сессии

---

## 5. Voice

### Must-have (продукт)

- Join / leave voice
- Mute / unmute mic
- Deafen (отключить входящий звук)
- Mute конкретного пользователя у себя
- Индикатор говорящего
- Громкость на пользователя (желательно)

### Later

- Push-to-talk
- Noise suppression
- Screen sharing
- Video
- Spatial audio

Принцип: **при старте игры voice уже часть сессии**, отдельный «подключись к Discord» не нужен.

---

## 6. Игры

### 6.1 Каталог

Разделы discovery:

- Trending
- Your Friends Play
- New Games
- Recommended
- 5-Minute Games
- Funny Games
- Games for 2 / Games for 4+
- Voice Games
- Continue Playing
- Popular

Категории контента (примеры):

| Тип | Примеры |
|-----|---------|
| Quick Games | Chess, Checkers, Tic-Tac-Toe, Connect Four, word games |
| Party | Drawing, Quiz, Guessing, Uno-like |
| Social deduction | Лёгкие social games |
| Multiplayer | Более сложные кооперативные |

### 6.2 Игровая сессия

- Выбор игры из room
- Lobby: ready / not ready
- Start game (host)
- Единая сессия: Room → Voice → Game
- Результаты / победитель
- Play Again / New Game / Invite Friend
- Покинуть игру, остаться в room

### 6.3 Уровни игр на платформе

| Level | Что это | Когда |
|-------|---------|-------|
| 1 | Web / HTML5 игры в контейнере | MVP+ |
| 2 | Platform games через официальный Game SDK | Beta / V1 |
| 3 | Native (Unity / Godot) модули | Позже |

Ограничение: нельзя просто заливать произвольный APK/EXE внутрь приложения.

---

## 7. Communities

- Создание / вступление в community
- Announcements
- Channels (text)
- Voice rooms
- Game rooms
- Events / tournaments (позже)
- Community leaderboard (позже)
- Роли и модерация community

Примеры: Minecraft Community, University Gaming, Uzbekistan Gamers.

---

## 8. Notifications

- Friend request
- Invite to room / game
- «Friend started playing»
- Message notifications
- Community announcements
- Push + in-app

---

## 9. Developer Platform (позже)

См. подробно `09_GAME_SDK.md`. Кратко:

- Developer account
- Game SDK (auth, players, rooms, matchmaking, voice hooks, state, payments…)
- Upload / publish web game
- Game page: description, screenshots, age rating, player count
- Moderation queue
- Analytics для разработчика
- Revenue share

Модель: **App Store + Discord + gaming platform** в одном продукте — но поэтапно.

---

## 10. Monetization surfaces (продукт)

- Free tier: messaging, voice, basic rooms, games, friends, communities
- Premium / PRO
- Cosmetics (avatars, room themes, emotes, badges)
- Marketplace
- Promoted / sponsored games & communities
- Revenue share с разработчиками

Детали: `07_BUSINESS_MODEL.md`, `12_MONETIZATION.md`.

---

## 11. Home screen (продуктовые блоки)

После запуска пользователь видит:

- Friends Online
- Playing Now / Friends are playing → **Join**
- Popular Games
- Continue Playing
- Recent Chats
- Your Rooms

Важнейший блок: **Friends are playing**.

---

## 12. Non-functional requirements

| Область | Требование |
|---------|------------|
| Latency | Voice и game events ощущаются «живыми» |
| Reliability | Room не должна разваливаться при смене игры |
| Privacy | Контроль, кто видит статус «playing» и может Join |
| Safety | Жалобы, бан, NSFW, возрастные ограничения |
| Scalability | От маленьких party (2–8) к большим communities позже |
| Offline | Базовый UX при плохой сети (reconnect, не silent fail) |

---

## 13. Out of scope / later

### Не делаем как продукт-ядро (и не позиционируемся так)

- Полноценный AAA-launcher уровня Steam
- Произвольный запуск любых EXE/APK
- Dating-позиционирование
- Стриминг как **основной** продукт (мы не «ещё один Twitch»)

### Не в MVP, но в целевом продукте позже

- Знакомства / play with strangers (random rooms, discovery незнакомцев) — **после** friends-first ядра и усиленной moderation (Vision: out → later in)
- Возрастная модель **12+** с rating на игры и parental/safety controls (см. moderation)

### Дальний горизонт (после V1 / Dev Platform)

- **Streaming** (смотреть / вести трансляции в духе Twitch) — возможное расширение: например stream room/game session для друзей или публичная аудитория.  
  Не строить сейчас; не должно ломать ядро Room + Voice + Play Together.  
  Когда дойдём — отдельный продуктовый док (кто стримит, друзья vs public, discover, модерация, monetization).

---

## Решение по этому документу

- [x] Список функций согласован как целевой продукт
- [x] Streaming зафиксирован как дальний горизонт
- [x] Можно переходить к `03_MVP.md` (вырезать scope)
