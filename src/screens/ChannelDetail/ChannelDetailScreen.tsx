import React, { useEffect, useCallback } from 'react';
import { View, FlatList, ActivityIndicator } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import { Text } from '@components/Text';
import type { RootStackParamList } from '@navigation/types';
import { useChannelDetailController } from './useChannelDetailController';
import { ChannelDetailHeader } from './ChannelDetailHeader';
import { ChannelDetailEmptyState } from './ChannelDetailEmptyState';
import { ReviewRow } from '@components/ReviewRow';
import { styles } from './ChannelDetailScreen.styles';

type ChannelDetailRouteProp = RouteProp<RootStackParamList, 'ChannelDetail'>;

type Props = {
  route: ChannelDetailRouteProp;
};

export function ChannelDetailScreen({ route }: Props) {
  const { channelId } = route.params;
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const c = useChannelDetailController(channelId);

  const onBack = useCallback(() => navigation.goBack(), [navigation]);

  useEffect(() => {
    navigation.setOptions({
      headerShown: true,
      title: '',
      headerShadowVisible: false,
      headerStyle: { backgroundColor: '#F5F5F5' },
      header: () => (
        <ChannelDetailHeader
          channel={c.channel}
          participantsCount={c.participantsCount}
          onBack={onBack}
          onAvatarPress={c.onOpenChannelInfo}
          avatarVariant={c.avatarVariant}
        />
      ),
    });
  }, [navigation, onBack, c.channel, c.participantsCount, c.avatarVariant, c.onOpenChannelInfo]);

  if (c.reviewsLoading && c.reviews.length === 0) {
    return (
      <View style={[styles.container, styles.loadingCenter]}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (c.reviewsError && c.reviews.length === 0) {
    return (
      <View style={[styles.container, styles.errorCenter]}>
        <Text variant="body" style={styles.errorMessage}>{c.reviewsError.message}</Text>
        <Text variant="body" onPress={c.refetch} style={styles.retryLink}>
          Повторить
        </Text>
      </View>
    );
  }

  const noReviews = !c.reviewsLoading && !c.reviewsError && c.reviews.length === 0;
  if (noReviews) {
    return (
      <View style={styles.container}>
        <ChannelDetailEmptyState />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={c.reviews}
        keyExtractor={(item) => String(item.reviewID)}
        contentContainerStyle={[
          styles.listContent,
          { paddingTop: 16 + insets.bottom },
        ]}
        inverted
        renderItem={({ item }) => (
          <View style={styles.listItemWrap}>
            <ReviewRow
              review={item}
              onAnswer={() => c.onReviewAnswer(item)}
              onCopy={() => c.onReviewCopy(item)}
              onOpen={() => c.onReviewOpen(item)}
            />
          </View>
        )}
      />
    </View>
  );
}
