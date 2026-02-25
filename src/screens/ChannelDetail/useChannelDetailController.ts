import { useMemo, useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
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
  reviewsError: Error | null;
  refetch: () => void;
  participantsCount: number;
  avatarVariant: ChannelDetailAvatarVariant;
  onReviewAnswer: (review: ReviewItem) => void;
  onReviewCopy: (review: ReviewItem) => void;
  onReviewOpen: (review: ReviewItem) => void;
  onOpenChannelInfo: () => void;
}

function channelTypeToAvatarVariant(channelType: number): ChannelDetailAvatarVariant {
  return channelType === 1 ? 'simple' : 'multi';
}

export function useChannelDetailController(channelId: string): ChannelDetailController {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList, 'ChannelDetail'>>();
  const channelIdNum = Number(channelId);
  const { data: channels } = useChannelsList();
  const { data: accountsData } = useChannelAccounts(channelIdNum);
  const { data: reviewsData, isLoading: reviewsLoading, error: reviewsError, refetch } = useReviewsByChannel(channelIdNum);

  const channel = useMemo(() => {
    if (!channels) return null;
    return channels.find((c) => String(c.id) === channelId) ?? null;
  }, [channels, channelId]);

  const reviews = useMemo(() => {
    if (!reviewsData) return [];
    return [...reviewsData].reverse();
  }, [reviewsData]);

  const participantsCount = accountsData?.length ?? 0;
  const avatarVariant = channel ? channelTypeToAvatarVariant(channel.channelType) : 'multi';

  const onReviewAnswer = useCallback((_review: ReviewItem) => {}, []);
  const onReviewCopy = useCallback((_review: ReviewItem) => {}, []);
  const onReviewOpen = useCallback((_review: ReviewItem) => {}, []);
  const onOpenChannelInfo = useCallback(() => {
    navigation.navigate('ChannelInfo', { channelId });
  }, [navigation, channelId]);

  return {
    channel,
    reviews,
    reviewsLoading,
    reviewsError: reviewsError ?? null,
    refetch,
    participantsCount,
    avatarVariant,
    onReviewAnswer,
    onReviewCopy,
    onReviewOpen,
    onOpenChannelInfo,
  };
}
