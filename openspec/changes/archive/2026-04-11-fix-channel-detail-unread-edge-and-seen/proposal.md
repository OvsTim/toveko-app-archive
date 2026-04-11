## Why

В Channel Detail счётчик непрочитанных на FAB/баннере не появлялся при входе в канал с непрочитанными, а `POST .../seen` мог не вызываться или вызываться с преждевременным «догоном» до нуля из‑за ошибочного определения «newest edge» сразу после программного скролла к первому непрочитанному.

## What Changes

- После входа с непрочитанными и программного перехода к первому непрочитанному явно считать позицию не на «последнем» краю для FAB/баннера, пока геометрия не стабилизируется.
- Не вызывать финализацию unread + `seen` по «newest edge» для программного скролла к первому непрочитанному (отдельно от `scroll-to-latest`).
- Логировать сбои `reviewsMarkSeen` в dev для диагностики «запрос не ушёл».
- Не помечать initial scroll завершённым до появления `channel`, отзывов и валидного target; гидрация счётчика не откатывается guard’ом при первом 0 → N.
- Поддержка входа без строки канала в кэше: навигационный hint, provisional channel, fetch списка каналов.
- Уточнения scroll target / дедуп планирования; см. `design.md`.

## Capabilities

### Modified Capabilities

- `channel-detail-screen`: уточнение поведения `atNewestListEdge` и FAB после initial scroll-to-first-unread.
- `channel-detail-reviews-network-and-seen`: уточнение того, когда разрешена newest-edge финализация при программном скролле.

## Impact

- `src/screens/ChannelDetail/useChannelDetailController.ts`
- Спеки: `channel-detail-screen`, `channel-detail-reviews-network-and-seen`
