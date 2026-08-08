# 09 — Game SDK

> Статус: согласован (fast-track)  
> Предыдущий: [08_TECH_STACK.md](./08_TECH_STACK.md) ✓  
> Следующий: [10_ARCHITECTURE.md](./10_ARCHITECTURE.md)

---

## Для конкурса / MVP

Публичный SDK **не делаем**.  
Делаем **внутренний game bridge** (заготовка под будущий SDK):

```ts
getSession() / players / onStart / endGame(results) / realtime events
```

Три игры (змейка, КНБ, рисовалка) используют один и тот же контракт.  
В питче можно сказать: архитектура готова к открытой платформе игр (Phase Dev Platform).

Полный developer journey / publish / revenue share — после MVP (см. исходный черновик идей в git history / roadmap).

### Уровни (напоминание)

| Level | MVP |
|-------|-----|
| L1 Web HTML5 | ✅ наши 3 игры |
| L2 Public SDK | ❌ после конкурса |
| L3 Native | ❌ позже |

---

## Решение по этому документу

- [x] Для MVP: внутренний bridge, не public SDK
- [x] Можно переходить к `10_ARCHITECTURE.md`
