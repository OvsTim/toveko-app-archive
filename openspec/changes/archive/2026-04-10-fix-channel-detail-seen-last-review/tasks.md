## 1. Seen cursor correctness

- [x] 1.1 Вынести/обновить выбор latest-review курсора в контроллере, чтобы использовать фактический latest review (max `reviewID`) для latest-edge seen путей.
- [x] 1.2 Применить этот курсор в `onPressScrollToLatest` и в latest-edge finalize path.

## 2. Unread progression on scroll

- [x] 2.1 Исправить выбор unread-кандидата из `viewableItems`, исключив уже consumed unread ids.
- [x] 2.2 Проверить, что дочитывание до последнего unread работает и не застревает на предпоследнем.
- [x] 2.3 Перевести локальную unread-деривацию на курсор `(lastSeenTimeCreated, lastSeenReviewID)` с fallback по id.

## 3. Verification

- [x] 3.1 Прогнать линтер по измененным файлам и подтвердить отсутствие новых ошибок.

## 4. Docs and specs

- [x] 4.1 Обновить delta-spec change и main spec: зафиксировать курсорное правило (time-first, id tie-break) вместо монотонного id.
