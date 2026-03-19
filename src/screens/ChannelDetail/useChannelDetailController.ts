import { useMemo, useCallback } from 'react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useChannelsList, useReviewsByChannel, useChannelAccounts } from '@query';
import type { ChannelItem } from '@api/types/channel';
import type { ReviewItem } from '@api/types/review';
import type { RootStackParamList } from '@navigation/types';

export type ChannelDetailAvatarVariant = 'simple' | 'multi';

export interface ChannelDetailController {
  channel: ChannelItem | null;
  reviews: ReviewItem[];
  reviewsLoading: boolean;
  reviewsRefetching: boolean;
  reviewsError: Error | null;
  refetch: () => void;
  participantsCount: number;
  avatarVariant: ChannelDetailAvatarVariant;
  /** Type 2 = 18, type 1 & 3 = circle. */
  avatarBorderRadius: number | undefined;
  onOpenChannelInfo: () => void;
}

function channelTypeToAvatarVariant(channelType: number): ChannelDetailAvatarVariant {
  return Number(channelType) === 1 ? 'simple' : 'multi';
}

export type ChannelDetailInitialParams = {
  avatarBorderRadius?: number;
};

export function useChannelDetailController(
  channelId: string,
  initialParams?: ChannelDetailInitialParams | null
): ChannelDetailController {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList, 'ChannelDetail'>>();
  const channelIdNum = Number(channelId);
  const { data: channels } = useChannelsList();
  const { data: accountsData, refetch: refetchAccounts } = useChannelAccounts(channelIdNum);
  const { data: reviewsData, isLoading: reviewsLoading, isFetching: reviewsRefetching, error: reviewsError, refetch } = useReviewsByChannel(channelIdNum);

  useFocusEffect(
    useCallback(() => {
      refetch();
      refetchAccounts();
    }, [refetch, refetchAccounts])
  );

  const channel = useMemo(() => {
    if (!channels) return null;
    return channels.find((c) => String(c.id) === channelId) ?? null;
  }, [channels, channelId]);

  const reviews = useMemo(() => {
    if (!reviewsData) return [];
    return [...reviewsData].reverse();
  }, [reviewsData]);

  const participantsCount = accountsData?.length ?? 0;
  const avatarVariant = channel ? channelTypeToAvatarVariant(Number(channel.channelType)) : 'multi';
  const avatarBorderRadius =
    channel != null
      ? Number(channel.channelType) === 2
        ? 18
        : undefined
      : (initialParams?.avatarBorderRadius ?? undefined);

  const onOpenChannelInfo = useCallback(() => {
    navigation.navigate('ChannelInfo', { channelId });
  }, [navigation, channelId]);

  return {
    channel,
    reviews,
    reviewsLoading,
    reviewsRefetching,
    reviewsError: reviewsError ?? null,
    refetch,
    participantsCount,
    avatarVariant,
    avatarBorderRadius,
    onOpenChannelInfo,
  };
}
