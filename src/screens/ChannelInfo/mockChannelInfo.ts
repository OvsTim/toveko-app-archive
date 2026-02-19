import type {
  ChannelItem,
  ChannelAccountItem,
  ChannelPlaceItem,
} from '@api/types/channel';

export const MOCK_CHANNEL_INFO: ChannelItem = {
  id: 1,
  createdAt: '2024-01-15T10:00:00Z',
  updatedAt: '2024-02-01T12:00:00Z',
  name: 'Канал поддержки',
  description: 'Официальный канал поддержки клиентов',
  logo: '',
  active: true,
  includedIn: null,
  turnedOffIn: null,
  channelType: 1,
};

export const MOCK_CHANNEL_ACCOUNTS: ChannelAccountItem[] = [
  { id: 1, login: 'agent.ivanov', name: 'Иван Иванов', email: 'ivanov@example.com', idClient: 10 },
  { id: 2, login: 'agent.petrova', name: 'Мария Петрова', email: 'petrova@example.com', idClient: 11 },
  { id: 3, login: 'agent.sidorov', name: 'Алексей Сидоров', email: 'sidorov@example.com', idClient: 12 },
  { id: 4, login: 'agent.kozlov', name: 'Дмитрий Козлов', email: 'kozlov@example.com', idClient: 13 },
  { id: 5, login: 'agent.novikova', name: 'Елена Новикова', email: 'novikova@example.com', idClient: 14 },
];

export const MOCK_CHANNEL_PLACES: ChannelPlaceItem[] = [
  { id: 1, nameClient: 'Магазин Центральный', address: 'ул. Ленина, 10', nameReal: 'Центральный филиал' },
  { id: 2, nameClient: 'Магазин Северный', address: 'пр. Мира, 5', nameReal: 'Северный филиал' },
  { id: 3, nameClient: 'Магазин Южный', address: 'ул. Гагарина, 22', nameReal: 'Южный филиал' },
  { id: 4, nameClient: 'Магазин Восточный', address: 'ул. Советская, 8', nameReal: 'Восточный филиал' },
  { id: 5, nameClient: 'Магазин Западный', address: 'ул. Победы, 3', nameReal: 'Западный филиал' },
  { id: 6, nameClient: 'Точка выдачи №1', address: 'ул. Садовая, 1', nameReal: 'ПВЗ Садовая' },
];
