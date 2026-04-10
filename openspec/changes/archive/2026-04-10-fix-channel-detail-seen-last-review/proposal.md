## Why

В `ChannelDetail` для инвертированного списка есть расхождение между ожидаемым и фактическим `seen`-курсором: при `scroll-to-latest` и при обычном скролле может не фиксироваться самый нижний отзыв (часто доходит только до предпоследнего). Это ломает синхронизацию unread-счетчика с сервером.

## What Changes

- Уточнить поведение `seen` для инвертированного списка: при нажатии FAB отправлять курсор именно по самому нижнему (latest-edge) элементу.
- Исправить обработку `viewableItems`, чтобы при скролле не блокироваться на уже consumed элементе и корректно дочитывать последний отзыв.
- Сохранить существующие ограничения по батчингу/троттлингу `seen`-запросов.

## Capabilities

### New Capabilities
- *(none)*

### Modified Capabilities
- `channel-detail-reviews-network-and-seen`: корректировка правил определения и отправки финального `seen`-курсора в инвертированном списке.
- `channel-detail-screen`: уточнение поведения FAB `scroll-to-latest` для списка с `inverted`.

## Impact

- `src/screens/ChannelDetail/useChannelDetailController.ts`
- Логика `seen` и unread-прогрессии в `ChannelDetail`.
