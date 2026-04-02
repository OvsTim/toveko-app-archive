## Why

Чтобы пользователи могли сохранять контент из общего доступа через системное меню Share, приложению на iOS нужен доступ к фото/медиатеке. Без корректного значения `NSPhotoLibraryUsageDescription` iOS может не показывать диалог разрешений или блокировать функциональность.

## What Changes

- Добавить в iOS `Info.plist` ключ `NSPhotoLibraryUsageDescription` с поясняющей строкой на русском для запроса доступа к медиатеке.

## Capabilities

### New Capabilities
- `ios-photo-library-usage-description`: Наличие в iOS `Info.plist` пользовательского текста для запроса доступа к медиатеке (Photo Library) с объяснением, зачем приложению доступ.

### Modified Capabilities

## Impact

- iOS: `ios/tovecoApp/Info.plist` (Privacy - Photo Library usage description)
- Никаких изменений API/сетевого слоя/логики в приложении не требуется.
