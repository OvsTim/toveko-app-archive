## Context

`RootStack` использует `createStackNavigator` из `@react-navigation/stack`, где на Android swipe-back работает при `gestureEnabled: true`. Текущая проблема в том, что визуальный переход не совпадает с ожидаемым iOS-подобным horizontal slide.

## Goals / Non-Goals

**Goals:**
- Сделать Android-переходы в `RootStack` горизонтальными и визуально совместимыми со swipe-back.
- Не менять поведение iOS.
- Изменить минимальный участок кода, не затрагивая screen-level override.

**Non-Goals:**
- Полная унификация всех platform-анимаций во всем приложении.
- Изменение кастомных анимаций модалок/компонентов внутри экранов.

## Decisions

- Использовать `CardStyleInterpolators.forHorizontalIOS` только на Android через `Platform.OS === 'android'`.
  - Это дает предсказуемый slide-transition, который хорошо сочетается со свайпом назад.
  - Альтернатива с кастомным interpolator отклонена как избыточная для текущей задачи.
- Оставить `gestureEnabled: true` без изменений и применять только анимационный override.
  - Это сохраняет текущую функциональность и минимизирует риск побочных эффектов.

## Risks / Trade-offs

- [Различия восприятия анимации между Android-девайсами] -> Проверка на физическом Android и эмуляторе.
- [Локальные screen-level options могут переопределить переход] -> Сохранить текущие per-screen override и проверять критичные экраны вручную.
