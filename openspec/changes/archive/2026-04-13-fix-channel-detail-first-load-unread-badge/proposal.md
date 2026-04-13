## Why

В ряде сценариев Channel Detail на первом входе показывает нулевой unread-бейдж, хотя в списке каналов для этого же канала есть непрочитанные. После выхода и повторного входа бейдж появляется. Это выглядит как регресс и ломает ожидание пользователя от счётчика.

## What Changes

- Уточнить источник baseline unread при первом входе: если навигация передала `listUnreadCount`, а строка канала в кэше ещё не гидратирована/устарела, использовать более свежий hint для начального расчёта бейджа.
- Сохранить все действующие ограничения unread lifecycle: монотонность счётчика, bounded decrement, запрет ложной finalize на initial first-unread scroll.
- Добавить регрессионную проверку на сценарий «кэш канала даёт 0, route hint > 0».

## Capabilities

### Modified Capabilities

- `channel-detail-screen`: first-load инициализация unread-бейджа учитывает route-level unread hint, если кэш канала отстаёт.

## Impact

- `src/screens/ChannelDetail/useChannelDetailController.ts`
- `src/screens/ChannelDetail/useChannelDetailController.test.ts`
- Спека: `channel-detail-screen`
