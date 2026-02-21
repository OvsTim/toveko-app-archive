export const queryKeys = {
  channels: {
    all: ['channels'] as const,
    accounts: (channelId: number) => ['channels', channelId, 'accounts'] as const,
    places: (channelId: number) => ['channels', channelId, 'places'] as const,
  },
  user: {
    info: ['user', 'info'] as const,
  },
  devices: {
    all: ['devices'] as const,
    one: (deviceId: number) => ['devices', deviceId] as const,
  },
  reviews: (channelId: number) => ['reviews', channelId] as const,
} as const;
