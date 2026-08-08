# 14 — Roadmap

> Статус: согласован (fast-track под President Tech Award)  
> Предыдущий: [13_BRAND.md](./13_BRAND.md) ✓  
> Индекс: [README.md](./README.md)

---

## Режим работы

Документы **01–06** согласованы вручную.  
**07–14** закрыты fast-track под конкурс: дальше я — главный разработчик, ты — product owner (решения по спорным местам).

---

## Цель конкурса (President Tech Award UZ)

Нужно не «идея», а:

1. **Рабочий MVP** (демо на 2 устройствах)
2. **3-мин video pitch**
3. **PDF pitch deck + logo**
4. Материалы **UZ / RU / EN**
5. Желательно чистый **GitHub** (для AI Award / экспертов — обязательно)
6. Команда **2–5** (Incubation) или по треку — граждане UZ / ВНЖ

Треки: Incubation / Acceleration / Best Startup. Нам ближе **Incubation** (early MVP).  
Проверь актуальный дедлайн на [awards.gov.uz](https://awards.gov.uz) — по открытым источникам Incubation ~**10 Aug 2026** (если сегодня ~8 Aug — крайне срочно).

---

## Competition MVP = must demo

| # | Фича | Статус цели |
|---|------|-------------|
| 1 | Auth + profile | Must |
| 2 | Friends + DM text | Must |
| 3 | Play → Lobby (host) | Must |
| 4 | Invite + push (хотя бы in-app + push best-effort) | Must |
| 5 | Open friends: join request | Must |
| 6 | Voice (managed) | Must |
| 7 | Room chat | Must |
| 8 | Host picks game + Start | Must |
| 9 | 3 games: snake, RPS, drawing | Must (хотя бы 2 solid + 1 light ok) |
| 10 | Results + Play Again | Must |
| 11 | Host migration | Should |
| 12 | Block/report + age 12+ | Should |

Cut if time dies: drawing polish, perfect push, host migration edge cases — **не** режем лобби+voice+хотя бы 2 игры.

---

## Coding order (сразу после этого дока)

1. Monorepo scaffold: `apps/api` + `apps/mobile` + `games/`
2. Auth + profile + friends
3. Lobby create / invite / join request / WS presence
4. Room chat + DM
5. Voice (LiveKit)
6. Game bridge + RPS (самая быстрая) → snake → drawing
7. Play Again + host migrate
8. README / demo script / pitch assets

---

## После заявки / после MVP

Beta → V1 → Dev Platform → strangers-in → streaming → PC  
(как в исходной стратегии; не блокирует конкурс.)

---

## Решение по этому документу

- [x] Fast-track доков включён
- [x] Competition MVP scope зафиксирован
- [x] Можно переходить к **написанию кода**
