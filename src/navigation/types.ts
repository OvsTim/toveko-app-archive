export type RootStackParamList = {
  Auth: undefined;
  Register: undefined;
  Channels: undefined;
  Profile: undefined;
  DeleteAccount: undefined;
  ChannelDetail: {
    channelId: string;
    avatarBorderRadius?: number;
    /** Unread count from the channel list row; used when the channels query has not hydrated this id yet. */
    listUnreadCount?: number;
    /** Helps unread lifecycle apply platform-specific reconciliation logic. */
    entrySource?: 'list' | 'notification' | 'deep-link' | 'unknown';
  };
  ChannelInfo: { channelId?: string };
  ReportsChannelDetail: { channelId: string; avatarBorderRadius?: number };
};
