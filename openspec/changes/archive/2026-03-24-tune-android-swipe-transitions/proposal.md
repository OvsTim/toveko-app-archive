## Why

На Android свайп-назад уже включен, но визуальный переход экранов ощущается менее нативным из-за fade-подобного эффекта. Это снижает предсказуемость UX во время back-жеста.

## What Changes

- Настроить для `RootStack` на Android iOS-подобный горизонтальный card transition вместо fade.
- Сохранить текущее поведение iOS без изменений.
- Зафиксировать требование, что swipe-back на Android сопровождается горизонтальной анимацией при возврате.

## Capabilities

### New Capabilities
- *(none)*

### Modified Capabilities
- `android-swipe-back`: обновить требования по визуальному поведению transition при swipe-back на Android.

## Impact

- `src/navigation/RootStack.tsx` (настройки `screenOptions` и анимации перехода)
- `openspec/specs/android-swipe-back/spec.md` (delta spec в change)
