# 07 — Business Model

> Статус: согласован (fast-track под конкурс)  
> Предыдущий: [06_DIFFERENTIATION.md](./06_DIFFERENTIATION.md) ✓  
> Следующий: [08_TECH_STACK.md](./08_TECH_STACK.md)

Связанный документ с операционными деталями: [12_MONETIZATION.md](./12_MONETIZATION.md)

---

## 1. Принцип

Монетизация **вторична** относительно общения и игр.

> Платформа не должна стать «донатной помойкой».

Сначала: Successful Social Gaming Sessions.  
Потом: способы платить, которые усиливают social expression и creator economy — не ломают fun.

---

## 2. Кто платит (сегменты выручки)

| Плательщик | За что |
|------------|--------|
| Игрок (B2C) | Premium, cosmetics, battle-pass-like (осторожно) |
| Разработчик игр (B2B2C) | Revenue share с IAP/premium games |
| Бренд / студия (B2B) | Promoted games, sponsored communities, discovery ads |
| Community / org (позже) | Pro community tools |

---

## 3. Free tier (всегда свободный core)

Бесплатно должно оставаться то, из-за чего приходят:

- Messaging (базовый DM + room chat)
- Voice (базовый)
- Basic lobbies / Play Together
- Friends
- Доступ к базовым играм
- Communities (базово, когда появятся)

Если core закрыть paywall — умрёт вирусный loop.

---

## 4. Premium / PRO

Подписка за удобство, статус и кастомизацию — **не за право играть с друзьями**.

### Возможный пакет PRO

- Расширенная кастомизация профиля
- Premium avatars / frames
- Room themes / эффекты
- Больше контроля над rooms (лимиты, история, роли)
- Доп. voice features (например noise suppression раньше других)
- Расширенная статистика сессий
- Расширенные community features (позже)
- Badge PRO

### Чего PRO не должен делать

- Отключать базовый voice
- Прятать возможность Play Together
- Pay-to-win в социальных party games

---

## 5. Cosmetics & social goods

Продаём выражение личности, не силу:

- Avatars / skins
- Profile decorations
- Emotes
- Badges
- Room themes
- Game cosmetics (если игра поддерживает, через платформу)

Это хорошо стыкуется с social hangout продуктом.

---

## 6. Revenue share с разработчиками

Когда появится Game SDK / publishing:

```
Игра зарабатывает → Developer 70–80% → Platform 20–30%
```

Точные % — после анализа рынка (Roblox/App Store/Discord/Steam как ориентиры, не копия).

### Что может делиться

- In-game purchases через платёжку платформы
- Paid games / unlock packs
- Cosmetic items, продаваемые в контексте игры

### Обязанности платформы

- Аудитория + social graph
- Auth, rooms, voice hooks, invite
- Payments, moderation, discovery
- Payout / reporting

### Обязанности разработчика

- Сама игра и контент
- Соблюдение policy
- Age rating / safety metadata

---

## 7. Marketplace

Долгосрок:

- Косметика платформы
- Игровые предметы (где уместно)
- Возможно creator assets (очень позже)

На старте marketplace **не нужен**. Сначала 1–2 простые cosmetic surfaces.

---

## 8. Promoted / advertising

Реклама — да, но осторожно.

### Можно
- Sponsored games в discovery
- Promoted communities
- Promoted placements в catalog («Featured»)

### Нельзя
- Реклама поверх voice
- Реклама mid-game в party session
- Навязчивые interstitial, ломающие One Click flow

Discovery advertising > interruption advertising.

---

## 9. Модель по этапам

| Этап | Монетизация |
|------|-------------|
| MVP | **Нет** (или нулевая). Только продукт |
| Beta | Возможно первые cosmetics / waitlist PRO |
| V1 | PRO + cosmetics |
| Developer Platform | Revenue share |
| Scale | Promoted games + community pro tools |

---

## 10. Unit-логика (очень грубо)

Северная экономика крутится вокруг сессий:

1. Больше успешных сессий → выше retention
2. Выше retention → больше social graph density
3. Плотнее граф → проще продавать cosmetics/PRO
4. Больше time-in-room → привлекательнее для разработчиков игр
5. Больше игр → сильнее discovery → можно продавать promotion

Нельзя начинать с шага 5, не имея шага 1.

---

## 11. Риски бизнес-модели

| Риск | Митигация |
|------|-----------|
| Paywall убивает рост | Free core неприкосновенен |
| Creators не приходят | Честный share + реальная аудитория сначала |
| Ads портят trust | Только discovery placements |
| Cosmetics без спроса | Сначала session loop, потом skin |
| Сложные платежи на mobile | Сразу учесть App Store / Play fees |

---

## Решение по этому документу

- [x] Направления выручки согласованы (fast-track)
- [x] MVP без монетизации
- [x] Можно переходить к `08_TECH_STACK.md`
