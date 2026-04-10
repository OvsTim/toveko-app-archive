## Context

`ChannelDetail` использует `SectionList` с `inverted`. В контроллере часть логики все еще опирается на позицию элемента в массиве (`reviews[0]`) и выбор только одного `candidate` из `viewableItems`. Из-за этого:

- `scroll-to-latest` может отправлять не тот cursor review в `POST /seen`;
- при видимости нескольких unread-элементов обработка застревает на уже consumed элементе и не доходит до последнего.

## Goals / Non-Goals

### Goals

- При FAB `scroll-to-latest` и при финализации на latest-edge отправлять `seen` по корректному latest-review курсору.
- При обычном скролле продолжать unread-прогрессию до последнего unread-элемента, даже если в `viewableItems` присутствуют уже consumed элементы.

### Non-Goals

- Не менять API контракты `POST /reviews/:channelID/seen`.
- Не перестраивать общий batching/throttling pipeline.

## Design Decisions

1. Ввести единое вычисление latest-review курсора по максимальному `reviewID` в загруженном списке (вместо предположения через `reviews[0]`).
2. В `onViewableForUnread` выбирать первого видимого unread, который еще не был consumed в текущей сессии.
3. Сохранить текущие тайминги debounce/throttle и cache patching.

## Risks and Mitigations

- Риск: изменение выбора курсора может повлиять на edge-кейсы с одинаковым `time_created_raw`.
  - Митигируем: используем уже существующий helper `reviewSeenTimeCreated` для выбранного review.
- Риск: более агрессивная обработка `viewableItems` может ускорить decrement.
  - Митигируем: сохраняем ограничение "по одному consumed за callback".

## Verification

- Ручной сценарий: FAB `scroll-to-latest` отправляет `seen` с review, соответствующим нижнему элементу инвертированного списка.
- Ручной сценарий: при последовательном скролле unread доходит до 0, включая последний отзыв (не только предпоследний).
