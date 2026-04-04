# Application Toweco API

## Общая информация

- **Версия API**: 1.1.1
- **Базовый URL**: `https://api-v5.toweco.ru`
- **Базовый префикс**: `/api/v1/app`
- **Аутентификация**: Bearer Token

## Описание

API сервис для мобильного приложения Toweco, предоставляющий функциональность для работы с аутентификацией, устройствами, каналами, пользователями и отзывами.

---

## 1. Аутентификация (Auth)

### 1.1 Получение токена по логину и паролю.

- **POST /api/v1/app/token**

- __**Request:**__

  ```
  curl 'https://api-v5.toweco.ru/api/v1/app/token' -H 'Content-Type: application/json' -H 'Authorization: Bearer Token' -d '{"username":"user@example.com","password":"password123"}'
  ```

| Параметр          |Тип       | Описание                                                   |
| :-------          | :------- | :-------                                                   | 
| username          | String   | Имя пользователя                                           | 
| password          | String   | Пароль пользователя                                        | 

- **Response:**
```json
{
  "accessToken": "eyJhbGciOiJIUzM4NCIsInR5cCI6IkpXVCJ9..."
}
```

| Параметр          |Тип       | Описание                                    |
| :-------          | :------- | :-------                                    | 
| accessToken       | String   | Токен доступа                               | 

---

### 1.2 Авторизация пользователя по логину и паролю.

- **POST /api/v1/app/login**

- __**Request:**__

  ```
  curl 'https://api-v5.toweco.ru/api/v1/app/login' -H 'Content-Type: application/json' -H 'Authorization: Bearer Token' -d '{"login":"user@example.com","password":"password123"}'
  ```

| Параметр          |Тип       | Описание                                                   |
| :-------          | :------- | :-------                                                   | 
| login             | String   | Логин пользователя                                         | 
| password          | String   | Пароль пользователя                                        | 

- **Response:**
```json
{
  "token": {
    "refreshKey": "eyJhbGciOiJIUzM4NCIsInR5cCI6IkpXVCJ9...",
    "refreshKeyExpires": 1738022400,
    "accessKey": "eyJhbGciOiJIUzM4NCIsInR5cCI6IkpXVCJ9...",
    "accessKeyExpires": 1737936000,
    "id": 123
  }
}
```

| Параметр          |Тип       | Описание                                    |
| :-------          | :------- | :-------                                    | 
| token             | Object   | Объект токена                               | 
| token.refreshKey  | String   | Refresh токен                               | 
| token.refreshKeyExpires | Integer | Время истечения refresh токена (Unix timestamp) |
| token.accessKey   | String   | Access токен                                | 
| token.accessKeyExpires | Integer | Время истечения access токена (Unix timestamp) |
| token.id          | Integer  | Идентификатор токена                        | 

---

### 1.3 Получение нового токена доступа.

- **POST /api/v1/app/refresh**

- __**Request:**__

  ```
  curl 'https://api-v5.toweco.ru/api/v1/app/refresh' -H 'Content-Type: application/json' -H 'Authorization: Bearer Token' -d '{"refreshKey":"eyJhbGciOiJIUzM4NCIsInR5cCI6IkpXVCJ9..."}'
  ```

| Параметр          |Тип       | Описание                                                   |
| :-------          | :------- | :-------                                                   | 
| refreshKey        | String   | Refresh токен                                              | 

- **Response:**
```json
{
  "token": {
    "refreshKey": "eyJhbGciOiJIUzM4NCIsInR5cCI6IkpXVCJ9...",
    "refreshKeyExpires": 1738022400,
    "accessKey": "eyJhbGciOiJIUzM4NCIsInR5cCI6IkpXVCJ9...",
    "accessKeyExpires": 1737936000,
    "id": 123
  }
}
```

| Параметр          |Тип       | Описание                                    |
| :-------          | :------- | :-------                                    | 
| token             | Object   | Новый объект токена                        | 
| token.refreshKey  | String   | Новый refresh токен                         | 
| token.refreshKeyExpires | Integer | Время истечения refresh токена (Unix timestamp) |
| token.accessKey   | String   | Новый access токен                          | 
| token.accessKeyExpires | Integer | Время истечения access токена (Unix timestamp) |
| token.id          | Integer  | Идентификатор токена                        | 

---

## 2. Устройства (Devices)

### 2.1 Сохранение данных об устройстве аккаунта.

- **POST /api/v1/app/device/save**

- __**Request:**__

  ```
  curl 'https://api-v5.toweco.ru/api/v1/app/device/save' -H 'Content-Type: application/json' -H 'Authorization: Bearer Token' -H 'X-Account-Id: 12345' -d '{"platform":"iOS","pushToken":"abc123def456ghi789"}'
  ```

| Параметр          |Тип       | Описание                                                   |
| :-------          | :------- | :-------                                                   | 
| platform          | String   | Платформа устройства (iOS, Android и т.д.)                 | 
| pushToken         | String   | Токен для push-уведомлений                                 | 

**Заголовки:**
- `X-Account-Id` (Integer) - идентификатор аккаунта
- `Authorization` (String) - Bearer токен

- **Response:**
```
HTTP/1.1 204 No Content
```

---

### 2.2 Обновление данных устройства аккаунта по ID девайса.

- **PUT /api/v1/app/device/:deviceID**

- __**Request:**__

  ```
  curl 'https://api-v5.toweco.ru/api/v1/app/device/789' -X PUT -H 'Content-Type: application/json' -H 'Authorization: Bearer Token' -H 'X-Account-Id: 12345' -d '{"platform":"Android","pushToken":"xyz789abc123def456"}'
  ```

| Параметр          |Тип       | Описание                                                   |
| :-------          | :------- | :-------                                                   | 
| deviceID           | Integer  | Идентификатор устройства (в пути URL)                     | 
| platform          | String   | Платформа устройства                                       | 
| pushToken         | String   | Токен для push-уведомлений                                 | 

**Заголовки:**
- `X-Account-Id` (Integer) - идентификатор аккаунта
- `Authorization` (String) - Bearer токен

- **Response:**
```
HTTP/1.1 204 No Content
```

---

### 2.3 Удаление устройства аккаунта по ID девайса.

- **DELETE /api/v1/app/device/:deviceID**

- __**Request:**__

  ```
  curl 'https://api-v5.toweco.ru/api/v1/app/device/789' -X DELETE -H 'Authorization: Bearer Token' -H 'X-Account-Id: 12345'
  ```

| Параметр          |Тип       | Описание                                                   |
| :-------          | :------- | :-------                                                   | 
| deviceID           | Integer  | Идентификатор устройства (в пути URL)                     | 

**Заголовки:**
- `X-Account-Id` (Integer) - идентификатор аккаунта
- `Authorization` (String) - Bearer токен

- **Response:**
```
HTTP/1.1 204 No Content
```

---

### 2.4 Получение сведений об устройстве аккаунта по ID девайса.

- **GET /api/v1/app/device/:deviceID**

- __**Request:**__

  ```
  curl 'https://api-v5.toweco.ru/api/v1/app/device/789' -H 'Authorization: Bearer Token' -H 'X-Account-Id: 12345'
  ```

| Параметр          |Тип       | Описание                                                   |
| :-------          | :------- | :-------                                                   | 
| deviceID           | Integer  | Идентификатор устройства (в пути URL)                     | 

**Заголовки:**
- `X-Account-Id` (Integer) - идентификатор аккаунта
- `Authorization` (String) - Bearer токен

- **Response:**
```json
{
  "device": {
    "id": 789,
    "accountID": 12345,
    "platform": "iOS",
    "pushToken": "abc123def456ghi789",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-20T14:45:00Z"
  }
}
```

| Параметр          |Тип       | Описание                                    |
| :-------          | :------- | :-------                                    | 
| device            | Object   | Объект устройства                          | 
| device.id         | Integer  | Идентификатор устройства                   | 
| device.accountID  | Integer  | Идентификатор аккаунта                     | 
| device.platform   | String   | Платформа устройства                        | 
| device.pushToken  | String   | Токен для push-уведомлений                 | 
| device.createdAt  | String   | Дата создания (ISO 8601)                   | 
| device.updatedAt  | String   | Дата обновления (ISO 8601)                 | 

---

## 3. Каналы (Channels)

### 3.1 Получение всех каналов, доступных аккаунту.

- **GET /api/v1/app/channels**

- __**Request:**__

  ```
  curl 'https://name.service.ru/api/v1/app/channels' -H 'Authorization: Bearer Token' -H 'X-Account-Id: 12345'
  ```

**Заголовки:**
- `X-Account-Id` (Integer) - идентификатор аккаунта
- `Authorization` (String) - Bearer токен

- **Response:**
```json
{
  "result": [
    {
      "id": 1,
      "createdAt": "2024-01-10T08:00:00Z",
      "updatedAt": "2024-01-15T12:00:00Z",
      "name": "Основной канал",
      "description": "Описание канала",
      "logo": "https://example.com/logo.png",
      "active": true,
      "channelType": 1,
      "unreadCount": 0,
      "lastSeenTimeCreated": 1763479709,
      "lastSeenReviewID": 7465966
    },
    {
      "id": 2,
      "createdAt": "2024-01-12T09:00:00Z",
      "updatedAt": "2024-01-18T15:00:00Z",
      "name": "Дополнительный канал",
      "description": "Второй канал",
      "logo": "https://example.com/logo2.png",
      "active": true,
      "channelType": 2,
      "unreadCount": 5,
      "lastSeenTimeCreated": 1763470000,
      "lastSeenReviewID": 7465000
    }
  ]
}
```

| Параметр          |Тип       | Описание                                    |
| :-------          | :------- | :-------                                    | 
| result            | Array    | Массив каналов                              | 
| result[].id       | Integer  | Идентификатор канала                        | 
| result[].createdAt | String  | Дата создания (ISO 8601)                    | 
| result[].updatedAt | String  | Дата обновления (ISO 8601)                  | 
| result[].name     | String   | Наименование канала                         | 
| result[].description | String | Описание канала                             | 
| result[].logo     | String   | Ссылка на логотип канала                    | 
| result[].active   | Boolean  | Статус активности канала                    | 
| result[].channelType | Integer | Тип канала                                  | 
| result[].unreadCount | Integer | Количество непрочитанных отзывов в канале (после курсора; для `channelType = 3` всегда 0) |
| result[].lastSeenTimeCreated | Integer | Курсор: время (`time_created`) последнего просмотренного отзыва (Unix timestamp; для `channelType = 3` всегда 0) |
| result[].lastSeenReviewID | Integer | Курсор: ID последнего просмотренного отзыва (для `channelType = 3` всегда 0) |

#### 3.1.1 Счётчик непрочитанных и курсор просмотра (для каналов отзывов)

Правила:
- Курсор хранится на связке **аккаунт+канал** (таблица `account_channel_seen`) и **двигается только вперёд**.
- Курсор **читается только из ответа `GET /channels`** (отдельной ручки “получить курсор” нет).
- При **первом** запросе `GET /channels` для каналов отзывов, где ещё нет курсора, на бэке создаётся baseline-запись (с текущим временем БД). Это означает, что при первом входе `unreadCount` будет **0**, и дальше начнёт расти только на новые отзывы.
- Для каналов отчётов (`channelType = 3`) `unreadCount = 0` и `lastSeen* = 0` (логика отзывов не применяется).

**Мобильное приложение:** на экране списка каналов для каждой строки отображается счётчик непрочитанных, если `unreadCount > 0` (значение берётся из этого ответа; при `0` индикатор не показывается).
---

### 3.2 Получение всех аккаунтов, имеющих доступ к каналу.

- **GET /api/v1/app/channel/:channelID/accounts**

- __**Request:**__

  ```
  curl 'https://api-v5.toweco.ru/api/v1/app/channel/1/accounts' -H 'Authorization: Bearer Token' -H 'X-Account-Id: 12345'
  ```

| Параметр          |Тип       | Описание                                                   |
| :-------          | :------- | :-------                                                   | 
| channelID         | Integer  | Идентификатор канала (в пути URL)                         | 

**Заголовки:**
- `X-Account-Id` (Integer) - идентификатор аккаунта
- `Authorization` (String) - Bearer токен

- **Response:**
```json
{
  "result": [
    {
      "id": 12345,
      "login": "user@example.com",
      "name": "Иван Иванов",
      "email": "user@example.com",
      "idClient": 100
    },
    {
      "id": 12346,
      "login": "admin@example.com",
      "name": "Администратор",
      "email": "admin@example.com",
      "idClient": 100
    }
  ]
}
```

| Параметр          |Тип       | Описание                                    |
| :-------          | :------- | :-------                                    | 
| result            | Array    | Массив аккаунтов канала                     | 
| result[].id       | Integer  | Идентификатор аккаунта                      | 
| result[].login    | String   | Логин аккаунта                              | 
| result[].name     | String   | Имя аккаунта                                | 
| result[].email    | String   | Email аккаунта                              | 
| result[].idClient | Integer | Идентификатор клиента                       | 

---

### 3.3 Получение всех плейсов, привязанных к каналу.

- **GET /api/v1/app/channel/:channelID/places**

- __**Request:**__

  ```
  curl 'https://api-v5.toweco.ru/api/v1/app/channel/1/places' -H 'Authorization: Bearer Token' -H 'X-Account-Id: 12345'
  ```

| Параметр          |Тип       | Описание                                                   |
| :-------          | :------- | :-------                                                   | 
| channelID         | Integer  | Идентификатор канала (в пути URL)                         | 

**Заголовки:**
- `X-Account-Id` (Integer) - идентификатор аккаунта
- `Authorization` (String) - Bearer токен

- **Response:**
```json
{
  "result": [
    {
      "id": 501,
      "nameClient": "Ресторан на Тверской",
      "address": "г. Москва, ул. Тверская, д. 1",
      "nameReal": "Ресторан на Тверской"
    },
    {
      "id": 502,
      "nameClient": "Кафе на Арбате",
      "address": "г. Москва, ул. Арбат, д. 10",
      "nameReal": "Кафе на Арбате"
    }
  ]
}
```

| Параметр          |Тип       | Описание                                    |
| :-------          | :------- | :-------                                    | 
| result            | Array    | Массив плейсов канала                       | 
| result[].id       | Integer  | Идентификатор плейса                        | 
| result[].nameClient | String | Наименование плейса для клиента             | 
| result[].address  | String   | Адрес плейса                                | 
| result[].nameReal | String   | Реальное наименование плейса                | 

---

## 4. Пользователи (User)

### 4.1 Получение общей информации о пользователе.

- **GET /api/v1/app/info**

- __**Request:**__

  ```
  curl 'https://api-v5.toweco.ru/api/v1/app/info' -H 'Authorization: Bearer Token' -H 'X-Account-Id: 12345'
  ```

**Заголовки:**
- `X-Account-Id` (Integer) - идентификатор аккаунта
- `Authorization` (String) - Bearer токен

- **Response:**
```json
{
  "user": {
    "id": "12345",
    "name": "Иван Иванов",
    "clientId": "100",
    "clientName": "ООО Компания",
    "login": "user@example.com",
    "telegram": "@username",
    "domain": "example.com",
    "lastLoginTime": "2024-01-20T10:00:00Z",
    "countPlaces": 5,
    "emailSendRating": [1, 2, 3, 4, 5],
    "telegramSendRating": [1, 2, 3, 4, 5],
    "admin": false,
    "superAdmin": false,
    "isTeam": true,
    "darkTheme": false,
    "responsibilityAutoReplies": true,
    "autoRepliesAvailable": true
  }
}
```

| Параметр          |Тип       | Описание                                    |
| :-------          | :------- | :-------                                    | 
| user              | Object   | Информация о пользователе                   | 
| user.id           | String   | Идентификатор пользователя                  | 
| user.name         | String   | Имя пользователя                            | 
| user.clientId     | String   | Идентификатор клиента                       | 
| user.clientName   | String   | Наименование клиента                        | 
| user.login        | String   | Логин пользователя                          | 
| user.telegram     | String   | Telegram пользователя                       | 
| user.domain       | String   | Домен пользователя                          | 
| user.lastLoginTime | String  | Время последнего входа (ISO 8601)           | 
| user.countPlaces  | Integer  | Количество мест                             | 
| user.emailSendRating | Array | Массив рейтингов для отправки по email      | 
| user.telegramSendRating | Array | Массив рейтингов для отправки в Telegram    | 
| user.admin        | Boolean  | Является ли администратором                 | 
| user.superAdmin   | Boolean  | Является ли супер-администратором           | 
| user.isTeam       | Boolean  | Является ли командой                        | 
| user.darkTheme    | Boolean  | Используется ли темная тема                 | 
| user.responsibilityAutoReplies | Boolean | Ответственность за автоответы               | 
| user.autoRepliesAvailable | Boolean | Доступны ли автоответы                      | 

---

## 5. Отзывы (Reviews)

### 5.1 Получение всех отзывов, доступных каналу.

- **GET /api/v1/app/reviews/:channelID**

- __**Request:**__

  ```
  curl 'https://api-v5.toweco.ru/api/v1/app/reviews/1' -H 'Authorization: Bearer Token' -H 'X-Account-Id: 12345'
  ```

| Параметр          |Тип       | Описание                                                   |
| :-------          | :------- | :-------                                                   | 
| channelID         | Integer  | Идентификатор канала (в пути URL)                         | 

**Заголовки:**
- `X-Account-Id` (Integer) - идентификатор аккаунта
- `Authorization` (String) - Bearer токен

- **Response:**
```json
{
  "reviews": [
    {
      "reviewID": 1001,
      "time_created_raw": 1705752000,
      "timezone": "Europe/Moscow",
      "providerSign": "GL",
      "providerName": "Google",
      "locationName": "Ресторан на Тверской",
      "locationAddress": "г. Москва, ул. Тверская, д. 1",
      "userName": "Петр Петров",
      "userUrl": "https://www.google.com/maps/contrib/123456",
      "reviewBody": "Отличный ресторан, рекомендую!",
      "reviewUrl": "https://www.google.com/maps/place/review/123",
      "answerId": "",
      "placeId": "ChIJ123456789",
      "providerIdReview": "review123",
      "telegramID": "123456789",
      "accountID": 12345,
      "clientID": 100,
      "ownerId": 100,
      "rating": 5.0,
      "telegramSendRatingPack": 31,
      "isTeam": true,
      "id_location": 501,
      "channels_settings_id": 1,
      "id_channel": 1,
      "id_place": 501,
      "createdAt": "20/01/2024 15:00",
      "ratingView": "★★★★★",
      "message": "★★★★★\n<b>Google</b>, 20/01/2024 15:00\n\n<b>Ресторан на Тверской</b>, г. Москва, ул. Тверская, д. 1\n\nОтличный ресторан, рекомендую!\n",
      "answerUrl": "https://www.google.com/maps/place/review/123"
    }
  ]
}
```

| Параметр          |Тип       | Описание                                    |
| :-------          | :------- | :-------                                    | 
| reviews           | Array    | Массив отзывов канала                       | 
| reviews[].reviewID | Integer  | Идентификатор отзыва                        | 
| reviews[].time_created_raw | Integer | Время создания отзыва (Unix timestamp)      | 
| reviews[].timezone | String   | Часовой пояс                                | 
| reviews[].providerSign | String | Код провайдера (GL, YA, 2G и т.д.)          | 
| reviews[].providerName | String | Наименование провайдера                     | 
| reviews[].locationName | String | Наименование места                          | 
| reviews[].locationAddress | String | Адрес места                                 | 
| reviews[].userName | String   | Имя пользователя (может быть null)           | 
| reviews[].userUrl | String   | URL профиля пользователя                     | 
| reviews[].reviewBody | String | Текст отзыва                                | 
| reviews[].reviewUrl | String   | URL отзыва                                  | 
| reviews[].answerId | String   | Идентификатор ответа                        | 
| reviews[].placeId | String   | Идентификатор места в системе провайдера     | 
| reviews[].providerIdReview | String | Идентификатор отзыва у провайдера           | 
| reviews[].telegramID | String | Telegram ID                                 | 
| reviews[].accountID | Integer  | Идентификатор аккаунта                      | 
| reviews[].clientID | Integer  | Идентификатор клиента                       | 
| reviews[].ownerId | Integer  | Идентификатор владельца                     | 
| reviews[].rating | Float    | Рейтинг отзыва                              | 
| reviews[].telegramSendRatingPack | Integer | Битовая маска рейтингов для Telegram         | 
| reviews[].isTeam | Boolean  | Является ли командой                        | 
| reviews[].id_location | Integer  | Идентификатор локации                       | 
| reviews[].channels_settings_id | Integer | Идентификатор настроек канала               | 
| reviews[].id_channel | Integer  | Идентификатор канала                        | 
| reviews[].id_place | Integer  | Идентификатор плейса                        | 
| reviews[].createdAt | String   | Дата создания отзыва (формат: DD/MM/YYYY HH:mm) |
| reviews[].ratingView | String   | Визуальное представление рейтинга (звезды)   | 
| reviews[].message | String   | Форматированное сообщение отзыва             | 
| reviews[].answerUrl | String   | URL для ответа на отзыв                     | 

---

### 5.2 Обновление курсора просмотра отзывов в канале (счётчик непрочитанных)

- **POST /api/v1/app/reviews/:channelID/seen**

Описание: обновляет курсор последнего просмотренного отзыва для связки **аккаунт+канал**. Курсор **двигается только вперёд**: если отправить более старое значение, оно будет проигнорировано.

Контракт:
- `accountID` берётся из заголовка `X-Account-Id` (не передаётся в теле).
- `channelID` берётся из path (`/reviews/:channelID/seen`).
- Тело запроса содержит курсор **последнего просмотренного** отзыва: `timeCreated` + `reviewID`.
- Сервер применяет обновление только если новый курсор строго больше старого: \(newTime > oldTime\) или \(newTime == oldTime \ \&\& \ newID > oldID\).

**Заголовки:**
- `X-Account-Id` (Integer) - идентификатор аккаунта
- `Authorization` (String) - Bearer токен
- `Content-Type: application/json`

**Request:**

```
curl 'https://name.service.ru/api/v1/app/reviews/30/seen' \
  -X POST \
  -H 'Authorization: Bearer <access_token>' \
  -H 'X-Account-Id: 12345' \
  -H 'Content-Type: application/json' \
  -d '{"reviewID":7465966,"timeCreated":1763479709}'
```

| Параметр | Тип | Описание |
| :------- | :-- | :------- |
| reviewID | Integer | ID отзыва, который считается последним просмотренным |
| timeCreated | Integer | `time_created` этого отзыва (Unix timestamp) |

**Response:**

```
HTTP/1.1 204 No Content
```
---

## 6. Отчёты (Reports)

### 6.1 Скачать стандартный отчёт в XLSX.

- **GET /api/v1/app/reports/standard/xlsx**

Описание: Скачать стандартный отчёт в формате XLSX. Отчёт формируется на основании данных того аккаунта, который его запрашивает. Период формирования фиксированный - полный предыдущий месяц. `accountID` берётся из заголовка `X-Account-Id`.

- __**Request:**__

  ```
  curl 'https://dev.app.toweco.ru/api/v1/app/reports/standard/xlsx' \
    -H 'Authorization: Bearer <access_token>' \
    -H 'X-Account-Id: 12345' \
    --output standard_report.xlsx
  ```

| Параметр          |Тип       | Описание |
| :-------          | :------- | :------- |
| —                 | —        | Параметры запроса отсутствуют |

**Заголовки:**
- `X-Account-Id` (Integer) - идентификатор аккаунта
- `Authorization` (String) - Bearer токен

- **Response:**

Тело ответа — бинарный файл XLSX.

Пример (заголовки ответа могут отличаться в зависимости от реализации):

```http
HTTP/1.1 200 OK
Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet
Content-Disposition: attachment; filename="standard_report.xlsx"
```

---

## Аутентификация

Большинство эндпоинтов требуют аутентификации через Bearer Token. Токен должен передаваться в заголовке `Authorization`:

```
Authorization: Bearer <your_access_token>
```

Для получения токена используйте эндпоинты `/api/v1/app/login` или `/api/v1/app/token`.

## Заголовки запросов

### Обязательные заголовки

- `X-Account-Id` - идентификатор аккаунта (для большинства эндпоинтов, кроме аутентификации)
- `Authorization` - Bearer токен для аутентифицированных запросов

### Пример использования заголовков

```http
GET /api/v1/app/info HTTP/1.1
Host: api-v5.toweco.ru
Authorization: Bearer <access_token>
X-Account-Id: 12345
```

## Коды ответов

- `200 OK` - успешный запрос с возвратом данных
- `204 No Content` - успешный запрос без возврата данных (обычно для операций создания/обновления/удаления)
- `400 Bad Request` - некорректный запрос
- `401 Unauthorized` - требуется аутентификация
- `403 Forbidden` - недостаточно прав доступа
- `404 Not Found` - ресурс не найден
- `500 Internal Server Error` - внутренняя ошибка сервера

## Примечания

- Все эндпоинты, кроме аутентификации, требуют передачи заголовка `X-Account-Id`
- Параметр `accountID` в методах интерфейсов автоматически заполняется из HTTP-заголовка `X-Account-Id`
- API использует JSON формат для обмена данными
- Все временные метки и даты передаются в формате ISO 8601
