export type RootStackParamList = {
  Auth: undefined;
  Register: undefined;
  Channels: undefined;
  ChannelSearch: undefined;
  Profile: undefined;
  DeleteAccount: undefined;
  ChannelDetail: { channelId: string; avatarBorderRadius?: number };
  ChannelInfo: { channelId?: string };
};
