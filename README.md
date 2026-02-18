# Toveko — мобильное приложение

Кроссплатформенное приложение на React Native для iOS и Android. Вход по логину, список каналов, поиск, профиль и детали канала.

## Стек

- **React Native** 0.83, **React** 19
- **TypeScript**
- **Навигация:** React Navigation (native stack)
- **Состояние:** MobX + сохранение сессии (mobx-persist-store)
- **Сеть:** axios, слой API в `src/api/`
- **Валидация:** Zod

Требуется **Node.js 20+**.

## Структура проекта

```
src/
├── api/           — запросы к бэкенду (auth, user, channels, devices, reviews)
├── components/    — переиспользуемые UI (Button, Input, Text, Avatar, ChannelCard)
├── navigation/   — стек навигации и типы маршрутов
├── screens/      — экраны приложения
├── stores/       — MobX-сторе (например, authStore)
├── types/        — общие типы
└── utils/        — утилиты
```

У каждого экрана есть контроллер-хук `use<ScreenName>Controller`: вся логика и состояние в нём, экран только отображает и вешает обработчики. Стили рядом с компонентами в файлах `.styles.ts`.

Импорты через алиасы: `@components`, `@screens`, `@navigation`, `@stores`, `@api` и т.д. (настроено в `tsconfig.json`).

## Запуск

Перед первым запуском: [окружение для React Native](https://reactnative.dev/docs/set-up-your-environment).

**1. Зависимости**

```bash
npm install
```

**2. Metro (в одном терминале)**

```bash
npm start
```

**3. Сборка и запуск (в другом терминале)**

**Android:**

```bash
npm run android
```

**iOS** (нужен macOS, Xcode):

```bash
cd ios && pod install && cd ..
npm run ios
```

Приложение откроется в эмуляторе или на подключённом устройстве.

## Скрипты

| Команда | Описание |
|--------|----------|
| `npm start` | Запуск Metro |
| `npm run android` | Сборка и запуск на Android |
| `npm run ios` | Сборка и запуск на iOS |
| `npm run android:release` | Релизная сборка Android |
| `npm run android:clean` | Очистка и пересборка Android |
| `npm run lint` | ESLint |
| `npm test` | Jest |

## Экраны

- **Auth** — вход (логин/пароль)
- **Channels** — список каналов
- **ChannelSearch** — поиск каналов
- **ChannelDetail** — карточка канала
- **ChannelInfo** — информация о канале
- **Profile** — профиль пользователя

После входа сессия сохраняется; при следующем запуске пользователь попадает сразу на список каналов.

## Полезные ссылки

- [React Native — документация](https://reactnative.dev/docs/getting-started)
- [Устранение неполадок](https://reactnative.dev/docs/troubleshooting)
