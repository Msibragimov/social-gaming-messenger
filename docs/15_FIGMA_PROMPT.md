# Design prompt — Social Gaming Messenger (MVP UI)

Куда вставлять и как пользоваться — внизу файла.  
Скопируй блок **PROMPT** целиком.

---

## PROMPT (скопировать отсюда)

```
Ты — продуктовый UI/UX дизайнер мобильного приложения. Сделай полный UI kit + экраны для MVP social gaming messenger.

КОНТЕКСТ ПРОДУКТА
Название (временное): Social Gaming Messenger
Суть: друзья заходят потусить и поиграть вместе без Discord-организации.
Ядро флоу: Home → кнопка Play → Lobby (host) → invite / join request → Voice + Room chat → Host выбирает игру → Start → Game → Results → Play Again / New Game в том же лобби.
Аудитория: 12+, компании друзей 2–8 человек, mobile-first (Android + iOS).
Friends-first: незнакомцы в MVP не входят. Лобби private или open только для друзей.
Язык UI: English labels ок, но заложи место под RU/UZ позже. Копирайт тёплый, короткий, дружеский — не корпоративный.

ЧТО ЭТО НЕ ЕСТЬ
Не Discord-клон с серверами/каналами.
Не dating app.
Не игровой store-first UI.
Не purple-glow AI slop, не cream+terracotta editorial, не тяжёлый esports neon chaos.

ВИЗУАЛЬНОЕ НАПРАВЛЕНИЕ
Тёмный, но тёплый фон (не стерильный pure black).
Один яркий action-цвет для Play / Join / Start.
Высокий контраст текста.
Крупная кнопка Play как главный CTA на Home.
Room/Lobby читается за 1 секунду: кто тут, voice, chat, выбранная игра.
Типографика: выразительный display для brand/wordmark + чистый UI sans для чата/форм.
Атмосфера: evening hangout with friends — тепло, движение, ясность.
Минимум карточек; карточки только где реально список сущностей (друзья, инвайты, лобби друзей).
Без pill-clusters, stat strips, floating badges поверх hero.

ЭКРАНЫ (обязательно все)
1) Splash / Onboarding hint
   - Brand wordmark
   - Одна фраза: “Play with friends in one tap”
   - CTA: Get started

2) Login
   - Username, password
   - Log in
   - Create account link
   - Hint для демо можно не рисовать

3) Register
   - Username, display name, password, birth year
   - Note: 12+
   - Sign up

4) Home
   - Greeting + avatar
   - HUGE primary CTA: Play
   - Subtext: “Open a lobby · invite friends · pick a game”
   - Section: Invites (list empty state + item state)
   - Section: Friends’ open lobbies (item with host name, member count, Request join)
   - Bottom tabs: Home / Friends / DM

5) Friends
   - Search/add by username
   - Friend rows: name, online/in lobby status
   - Incoming request Accept
   - DM shortcut

6) DM (1-to-1)
   - Message bubbles
   - Composer
   - Optional “Invite to play” button in header

7) Lobby (главный экран продукта)
   Layout сверху вниз:
   - Lobby name + privacy badge (Private / Open · Friends)
   - Game shelf ABOVE participants (3 games selected visually):
     Rock Paper Scissors · Snake Together · Drawing Guess
   - Selected game highlighted
   - Host-only Start button
   - Participants list with host crown + speaking indicator dots
   - Voice controls bar: Mic on/off, Leave voice (можно stub visuals)
   - Join requests (host)
   - Invite friends field/button
   - Room chat panel (compact) + composer
   - Leave lobby

8) In-game shell
   - Top chrome: game title + Back to lobby
   - Large game canvas area (WebView placeholder)
   - Persistent mini voice controls

9) Results overlay
   - Rankings / winner
   - Buttons: Play Again · New Game · Invite Friend

10) Empty / error states
   - No friends
   - No invites
   - Need more players to start
   - Mic permission denied

КОМПОНЕНТЫ / UI KIT
- Color tokens (bg, surface, text, muted, accent, danger, success, online)
- Type scale
- Buttons: primary / secondary / danger / ghost
- Inputs
- Avatar
- Presence dot (online / in lobby / speaking)
- Game chip / selected game card
- List row (friend, invite, lobby)
- Chat bubble
- Tab bar
- Badges: Host, Private, Open

ИГРЫ В UI (только обложки/чипы, не полный game art)
- RPS
- Snake
- Drawing

ОГРАНИЧЕНИЯ
Mobile 390×844 (iPhone) + Android reference frame.
Покажи light annotations: что делает host vs member.
Сделай 1 flow-map: Play → Lobby → Invite → Start → Results → Play Again.
Экспорт: отдельные frames по экранам + components page.
Не добавляй communities, marketplace, premium, streaming, stranger discovery — это не MVP.

DELIVERABLE
1. Flow map
2. All screens above in high-fidelity dark UI
3. Component library
4. Short style notes (colors hex, fonts)
```

---

## Куда вставлять

### Вариант A — Figma Make (рекомендую для экранов)

1. Открой https://www.figma.com и войди.
2. В поиске/сайдбаре найди **Figma Make** / **AI** (или зайди на https://www.figma.com/make — если доступно в аккаунте).
3. Создай новый Make-проект / prompt.
4. Вставь весь блок **PROMPT** выше.
5. Дополнительно одной строкой:  
   `Generate mobile screens for iPhone 14/15 size, dark theme, exportable frames.`
6. Дождись генерации → попроси iterate:  
   `Make Play button larger. Lobby: games above participants. Less cards.`
7. Когда ок: **Share link** (view) пришли мне + экспорт PNG/PDF экранов.

Если Make нет в аккаунте:
- Создай обычный Figma file → Plugins → найди AI plugin (например “Magician”, “FigJam AI”, или встроенный Figma AI в Dev/Design seat) → paste prompt.
- Либо используй Вариант B.

### Вариант B — Lovable (быстрый кликабельный UI в браузере)

1. Открой https://lovable.dev и залогинься.
2. **New project**.
3. В чат проекта вставь **PROMPT**.
4. В конце добавь:  
   `Build this as a React + Tailwind mobile web prototype (max-width 390px centered). Use react-router screens matching the list. No backend — mock data for alice/bob lobby.`
5. Когда готово: Share URL пришли мне.  
   Важно: Lovable даст веб-прототип, не готовый Expo-код. Мы потом перенесём визуал в наш `apps/mobile`.

### Вариант C — Figma Design вручную + AI только на тексты

Если хочешь контроль: создай blank Figma Design file → Frame 390×844 → я потом сверстаю по скринам. Промпт всё равно полезен как бриф.

---

## Что прислать мне после генерации

1. Ссылку на Figma/Lovable  
2. 5–8 скринов ключевых экранов: Home, Friends, Lobby, In-game, Results  
3. Если Lovable — ссылку на preview  

Я скажу:
- что оставляем
- что упростить под MVP/конкурс
- как перенести токены/layout в наш Expo UI

---

## Не проси дизайнера делать

- Voice waveforms сложные
- 20 тем оформления
- Desktop/PC
- Onboarding из 8 шагов
- Marketplace / PRO paywall
