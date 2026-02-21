/** Channels + filter for Channels and Channel Search; single source for list and filter-by-query. */

export interface ChannelItem {
  id: string;
  channelName: string;
  locationName?: string;
  previewText?: string;
  time: string;
  variant: 'simple' | 'multi';
  unreadCount?: number;
  isSelected?: boolean;
}

export const MOCK_CHANNELS: ChannelItem[] = [
  {
    id: '1',
    channelName: 'Сыроварня',
    locationName: 'Локация',
    previewText: 'Роскошный ресторан с отличной кухней и внимательными сотру...',
    time: '14:42',
    variant: 'simple',
    isSelected: true,
  },
  {
    id: '2',
    channelName: 'Pro.Хинкали СПб',
    locationName: 'Pro.Хинкали Гелерея',
    previewText: 'Хорошее заведение, всем совет...',
    time: '14:02',
    variant: 'multi',
    unreadCount: 17,
  },
  {
    id: '3',
    channelName: 'Кафе Веранда',
    locationName: 'Локация',
    previewText: 'Вкусно, а главное сытно! Блюда отличные, по хорошим ценам. Н...',
    time: '13:42',
    variant: 'simple',
  },
  {
    id: '4',
    channelName: 'Отчёты',
    locationName: 'Кафе Веранда',
    previewText: 'Отчёт_86_03_12_2025.xlsx',
    time: '13:50',
    variant: 'simple',
  },
  {
    id: '5',
    channelName: 'Сыроварня Поле',
    locationName: 'Локация',
    previewText: 'Последнее сообщение в канале',
    time: '12:30',
    variant: 'simple',
  },
  {
    id: '6',
    channelName: 'Хинкали Поинт',
    locationName: 'Локация',
    previewText: 'Вкусно, а главное сытно! Блюда отличные, по хорошим ценам. Н...',
    time: 'Пт',
    variant: 'simple',
  },
  {
    id: '7',
    channelName: 'Есть хинкали, пить вино',
    locationName: 'Локация',
    previewText: 'Классное место',
    time: 'Вт',
    variant: 'simple',
  },
  {
    id: '8',
    channelName: 'Пекарня на углу',
    locationName: 'Центр',
    previewText: 'Свежий хлеб каждое утро',
    time: 'Пн',
    variant: 'simple',
    unreadCount: 2,
  },
  {
    id: '9',
    channelName: 'Кофейня Без названия',
    locationName: 'Локация',
    previewText: 'Отличный капучино и вай-фай',
    time: 'Вс',
    variant: 'multi',
  },
  {
    id: '10',
    channelName: 'Суши бар',
    locationName: 'Торговый центр',
    previewText: 'Доставка до 23:00',
    time: 'Сб',
    variant: 'simple',
  },
  {
    id: '11',
    channelName: 'Пиццерия Додо',
    locationName: 'Локация',
    previewText: 'Акция: две пиццы по цене одной',
    time: 'Пт',
    variant: 'simple',
    unreadCount: 5,
  },
  {
    id: '12',
    channelName: 'Барбершоп Старый друг',
    locationName: 'Улица Мира',
    previewText: 'Запись на стрижку',
    time: 'Чт',
    variant: 'simple',
  },
  {
    id: '13',
    channelName: 'Фитнес клуб',
    locationName: 'Спортзал',
    previewText: 'Расписание групповых занятий обновлено',
    time: 'Ср',
    variant: 'multi',
    unreadCount: 1,
  },
  {
    id: '14',
    channelName: 'Книжный клуб',
    locationName: 'Локация',
    previewText: 'Обсуждаем «Мастер и Маргарита» в пятницу',
    time: 'Вт',
    variant: 'simple',
  },
];

/** Case-insensitive on channelName, locationName, previewText. */
export function filterChannels<T extends { channelName: string; locationName?: string; previewText?: string }>(
  channels: T[],
  query: string,
): T[] {
  const q = query.trim().toLowerCase();
  if (!q) return channels;
  return channels.filter(
    (c) =>
      c.channelName.toLowerCase().includes(q) ||
      (c.locationName?.toLowerCase().includes(q) ?? false) ||
      (c.previewText?.toLowerCase().includes(q) ?? false),
  );
}
