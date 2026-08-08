# 05 — Competitors

> Статус: согласован  
> Предыдущий: [04_UX_FLOW.md](./04_UX_FLOW.md) ✓  
> Следующий: [06_DIFFERENTIATION.md](./06_DIFFERENTIATION.md)

Разбор по схеме: **есть → плохо / не то → берём → не берём → наша возможность**.

Наш клин (уже согласован в MVP/UX): **Играть → лобби → друзья → игра**, friends-first, mobile.

---

## 1. Карта рынка

Пользователь сегодня склеивает несколько продуктов:

| Задача | Куда идут |
|--------|-----------|
| Общение | Discord, Telegram, WhatsApp, iMessage |
| Voice | Discord, Telegram, Zoom |
| Найти/купить игру | Steam, Mobile stores, Roblox |
| Casual party games | Plato, Houseparty-likes, Discord Activities, mobile party apps |
| UGC games | Roblox, (частично) Fortnite Creative |
| Знакомства + игры | Yubo и social apps |

Наша зона: **пересечение messenger + voice + play-together**, без превращения в «ещё один Discord» или «ещё один Roblox».

---

## 2. Discord

### Что есть
- Лучший voice в массовом сознании
- Servers, channels, communities
- Friends, DMs, groups
- Activities / embedded apps (игры и watch party внутри Discord)
- Огромная привычка у геймеров

### Что плохо / не то для нашей задачи
- UX заточен под **серверы и каналы**, а не под «быстро сыграть с 3 друзьями»
- Организация fun всё ещё на пользователе
- Activities есть, но продукт в целом ощущается как communication hub, не social gaming session
- Перегружен для casual «просто потусить и поиграть»
- Мобильный опыт тяжёлый относительно простого party loop

### Берём
- Качество ожидания от voice
- Идею embedded activities
- Presence: кто онлайн / в голосовом

### Не берём
- Обязательную модель «сначала сервер, потом каналы»
- Сложность ролей/пермишенов на старте
- Позиционирование «для всех сообществ интернета»

### Возможность
Сделать продукт, где **room+game — first-class**, а не activity внутри чата.  
Меньше организации → больше «Play together».

---

## 3. Telegram

### Что есть
- Быстрый мессенджер, привычка в СНГ/многих регионах
- Группы, супергруппы, voice chats
- Mini Apps / bots / games ecosystem
- Лёгкий UX сообщений

### Что плохо / не то
- Игры — приложение внутри приложения, не ядро
- Нет сильного «social gaming session» loop
- Voice chats не ощущаются как gaming party space
- Discovery игр слабый как продукт
- Друзья/статусы «во что играют» не являются центром

### Берём
- Скорость и простоту messaging UX
- Идею лёгких mini-experiences
- Низкий friction приглашений

### Не берём
- Модель «бот/мини-апп как основной game layer»
- Бесконечный general-purpose messenger scope

### Возможность
Telegram выигрывает переписку. Мы можем выиграть **совместную активность после «давай поиграем»**.

---

## 4. Steam

### Что есть
- Лучший PC catalog + friends + invites в играх
- Presence: во что друзья играют
- Overlay, join game (где поддерживается)
- Marketplace / workshop / economy вокруг игр

### Что плохо / не то
- Не мобильный social hub
- Не casual party-first
- Между «хочу поиграть» и «все в одной сессии с voice» часто нужен Discord
- Тяжёлый для 5-минутных социальных игр

### Берём
- Friends are playing → Join как социальный крючок
- Уважение к библиотеке/каталогу и статусу «in game»
- Долгосрочную идею platform для разработчиков (осторожно, не копировать масштаб)

### Не берём
- Позиционирование store-first
- PC-first на старте

### Возможность
Steam почти решил join-in-game на PC. На мобильном **social party layer** всё ещё дырявый.

---

## 5. Roblox

### Что есть
- Огромная UGC-платформа
- Игры + аватар + социальность
- Сильный «зайди и сразу в опыт»
- Creator economy

### Что плохо / не то
- Это мир Roblox, не messenger для реальных друзей извне
- Другая аудитория/ожидания (часто младже)
- Слабее как «наш чат + наш voice + наши party rooms» для обычных друзей 18–25
- Безопасность/бренд ассоциируются с kids/UGC chaos
- Не закрывает обычный мессенджер

### Берём
- Силу creator platform (долгосрок)
- Instant join into experience
- Аватары/cosmetics как social expression

### Не берём
- Полный UGC sandbox как MVP
- Детский metaverse-позиционинг
- Необходимость «жить внутри одного game OS»

### Возможность
Быть ближе к **реальным друзьям и комнатам**, а не к бесконечному UGC-метаверсу.

---

## 6. Plato

### Что есть
- Mobile social gaming с друзьями
- Board/party games + chat
- Ближе всех к «игры + друзья» на телефоне
- Простой multiplayer loop

### Что плохо / не то
- Voice не является таким же сильным first-class столпом, как у Discord
- Меньше ощущения современной room/party session
- Слабее как полноценный messenger + community platform
- Меньше амбиции «платформа для разработчиков игр»
- Рост/бренд ограничены нишей board/party apps

### Берём
- Фокус на async/sync играх с друзьями
- Простоту «выбрал игру — играете»
- Mobile-first social games

### Не берём
- Ограничение «только party board games» как потолок продукта
- Отказ от серьёзного voice+room ядра

### Возможность
Plato ≈ games with friends. Мы ≈ **always-on social space where games happen**, с voice и будущим SDK.

---

## 7. Yubo / social dating-adjacent apps

### Что есть
- Live rooms, знакомства, социальный discovery
- Голосовые/видео тусовки
- Игры иногда как icebreaker

### Что плохо / не то
- Другая мотивация: meet new people, не «потусить со своими»
- Выше риск toxic/NSFW/safety
- Слабее trust для «позови своих друзей на вечер»
- Игры вторичны

### Берём
- Силу live room energy
- Понимание, что social session = продукт

### Не берём (на старте)
- Dating positioning
- Random stranger-first matchmaking как ядро

### Возможность
Сначала **friends-first safety**. Знакомства — только осознанно и позже, если вообще.

---

## 8. Другие релевантные игроки

| Продукт | Коротко | Вывод |
|---------|---------|--------|
| WhatsApp | Всеобщая переписка, слабые games | Берём frictionless chat habit, не game platform |
| Snapchat | Social presence, lenses, bitmoji | Берём playful identity; не копируем feed |
| Twitch | Audience + watch | Не наш core сейчас; **streaming возможен позже** как расширение, не замена Room+Play |
| Gartic / Skribbl / Jackbox | Отличные party games | Берём game design паттерны; они не social OS |
| Discord Activities / Netflix Party-likes | Watch/play together overlays | Подтверждают спрос на shared session |
| Mobile legends / party game apps | Одна игра = одно приложение | Наша сила — много игр в одном social layer |

---

## 9. Сводная матрица

| Критерий | Discord | Telegram | Steam | Roblox | Plato | Yubo | Мы (цель) |
|----------|---------|----------|-------|--------|-------|------|-----------|
| Messaging | ★★★★ | ★★★★★ | ★★ | ★★ | ★★★ | ★★ | ★★★★ |
| Voice | ★★★★★ | ★★★ | ★★ | ★★ | ★★ | ★★★★ | ★★★★ |
| Play with friends in 1 tap | ★★★ | ★★ | ★★★★ | ★★★★ | ★★★★ | ★★ | ★★★★★ |
| Room as social unit | ★★★ | ★★ | ★★ | ★★★ | ★★★ | ★★★★ | ★★★★★ |
| Game catalog / party games | ★★★ | ★★ | ★★★★★ | ★★★★★ | ★★★★ | ★★ | ★★★★ |
| Creator/SDK platform | ★★★ | ★★★ | ★★★★ | ★★★★★ | ★ | ★ | ★★★★ (later) |
| Friends-first safety | ★★★★ | ★★★★ | ★★★★ | ★★ | ★★★★ | ★★ | ★★★★★ |
| Mobile-native social hub | ★★★ | ★★★★★ | ★ | ★★★★ | ★★★★★ | ★★★★★ | ★★★★★ |

---

## 10. Главный вывод

Рынок доказал спрос по частям:

- Discord доказал voice + presence
- Telegram доказал messaging habit
- Steam доказал «friends playing → join»
- Roblox доказал creator + instant experiences
- Plato доказал mobile games-with-friends

**Никто убедительно не собрал:**

> Friends + lightweight messenger + great mobile voice + room session + one-click games + (позже) open game platform

без перегруза серверами (Discord) или без ухода в kids/UGC metaverse (Roblox).

Это и есть щель.

---

## Решение по этому документу

- [x] Список конкурентов и выводы согласованы
- [x] Можно переходить к `06_DIFFERENTIATION.md`
