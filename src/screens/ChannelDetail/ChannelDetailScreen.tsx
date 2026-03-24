import React, { useEffect, useLayoutEffect, useCallback, useMemo, useState, useRef } from 'react';
import { View, SectionList, ActivityIndicator, RefreshControl, Platform, PanResponder, Dimensions } from 'react-native';
import { BlurView } from '@sbaiahmed1/react-native-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import { Text } from '@components/Text';
import type { RootStackParamList } from '@navigation/types';
import type { ReviewItem } from '@api/types/review';
import { useChannelDetailController } from './useChannelDetailController';
import { ChannelDetailHeader } from './ChannelDetailHeader';
import { ChannelDetailEmptyState } from './ChannelDetailEmptyState';
import { ReviewRow } from '@components/ReviewRow';
import { styles } from './ChannelDetailScreen.styles';

function getReviewTimeMs(review: ReviewItem): number {
  return review.time_created_raw != null ? review.time_created_raw * 1000 : new Date(review.createdAt).getTime();
}

function getReviewDateKey(review: ReviewItem): string {
  const d = new Date(getReviewTimeMs(review));
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function formatDateLabel(dateKey: string): string {
  const [y, m, day] = dateKey.split('-').map(Number);
  const now = new Date();
  const todayY = now.getUTCFullYear();
  const todayM = now.getUTCMonth();
  const todayD = now.getUTCDate();
  if (y === todayY && m - 1 === todayM && day === todayD) return 'Сегодня';
  const months = [
    'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
    'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря',
  ];
  return `${day} ${months[m - 1]}`;
}

type ReviewSection = { title: string; data: ReviewItem[] };

type ChannelDetailRouteProp = RouteProp<RootStackParamList, 'ChannelDetail'>;

type Props = {
  route: ChannelDetailRouteProp;
};

export function ChannelDetailScreen({ route }: Props) {
  const { channelId, avatarBorderRadius: initialAvatarBorderRadius } = route.params;
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const c = useChannelDetailController(channelId, {
    avatarBorderRadius: initialAvatarBorderRadius,
  });

  const screenWidth = Dimensions.get('window').width;
  const backSwipeEdgeWidth = Math.max(32, Math.round(screenWidth * 0.12));
  const backSwipeMinDx = Math.max(28, Math.round(screenWidth / 4));
  const onBack = useCallback(() => navigation.goBack(), [navigation]);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: true,
      title: '',
      gestureEnabled: true,
      gestureResponseDistance: 60,
      headerShadowVisible: false,
      headerStyle: { backgroundColor: '#F5F5F5' },
      header: () => (
        <ChannelDetailHeader
          channel={c.channel}
          participantsCount={c.participantsCount}
          onBack={onBack}
          onAvatarPress={c.onOpenChannelInfo}
          onCenterPress={c.onOpenChannelInfo}
          avatarVariant={c.avatarVariant}
          avatarBorderRadius={c.avatarBorderRadius}
        />
      ),
    });
  }, [navigation, onBack, c.channel, c.participantsCount, c.avatarVariant, c.avatarBorderRadius, c.onOpenChannelInfo]);

  const sections = useMemo((): ReviewSection[] => {
    const byDate = new Map<string, ReviewItem[]>();
    for (const r of c.reviews) {
      const key = getReviewDateKey(r);
      if (!byDate.has(key)) byDate.set(key, []);
      byDate.get(key)!.push(r);
    }
    const sortedKeys = [...byDate.keys()].sort();
    return sortedKeys.map((key) => {
      const items = byDate.get(key)!;
      const sorted = [...items].sort((a, b) => getReviewTimeMs(b) - getReviewTimeMs(a));
      return { title: formatDateLabel(key), data: sorted };
    });
  }, [c.reviews]);

  const sectionsNewestFirst = useMemo(() => [...sections].reverse(), [sections]);

  const [stickyDateTitle, setStickyDateTitle] = useState<string>('');

  const onViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: Array<{ item: ReviewItem; section?: ReviewSection }> }) => {
      if (viewableItems.length === 0) return;
      const indices = viewableItems
        .map((v) => v.section && sectionsNewestFirst.indexOf(v.section))
        .filter((i): i is number => i !== undefined && i >= 0);
      if (indices.length === 0) return;
      const topSectionIndex = Math.max(...indices);
      const title = sectionsNewestFirst[topSectionIndex]?.title;
      if (title != null) setStickyDateTitle(title);
    },
    [sectionsNewestFirst],
  );

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 1,
  }).current;
  const emptyStatePanResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_evt, gestureState) => (
        gestureState.x0 <= backSwipeEdgeWidth
        && gestureState.dx > 8
        && Math.abs(gestureState.dx) > Math.abs(gestureState.dy) * 1.5
      ),
      onPanResponderRelease: (_evt, gestureState) => {
        const isRightSwipe = gestureState.x0 <= backSwipeEdgeWidth
          && gestureState.dx >= backSwipeMinDx
          && Math.abs(gestureState.dy) < 56;
        if (isRightSwipe && navigation.canGoBack()) {
          navigation.goBack();
        }
      },
    }),
  ).current;

  useEffect(() => {
    if (sectionsNewestFirst.length > 0 && stickyDateTitle === '') {
      setStickyDateTitle(sectionsNewestFirst[0].title);
    }
  }, [sectionsNewestFirst, stickyDateTitle]);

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
        <View
          style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 }}
          pointerEvents="auto"
          {...emptyStatePanResponder.panHandlers}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={[styles.stickyPillWrap, { paddingTop: 8 }]} pointerEvents="none">
        <BlurView
          blurAmount={100}
          overlayColor={Platform.select({ ios: '#00000026', default: '#0000000A' })}
          blurType="light"
          style={styles.datePill}
        >
          <Text style={styles.datePillText}>{stickyDateTitle}</Text>
        </BlurView>
      </View>
      <SectionList
        sections={sectionsNewestFirst}
        keyExtractor={(item, index) => `${item.reviewID}-${index}`}
        contentContainerStyle={[
          styles.listContent,
          { paddingTop: 16 + insets.bottom, paddingBottom: 48 },
        ]}
        inverted
        refreshControl={
          <RefreshControl refreshing={c.reviewsRefetching} onRefresh={c.refetch} />
        }
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        renderSectionFooter={({ section }) => (
          <View style={styles.sectionHeaderSpacer}>
            <BlurView
              blurAmount={100}
              overlayColor={Platform.select({ ios: '#00000026', default: '#0000000A' })}
              blurType="light"
              style={styles.datePill}
            >
              <Text style={styles.datePillText}>{section.title}</Text>
            </BlurView>
          </View>
        )}
        renderItem={({ item }) => (
          <View style={styles.listItemWrap}>
            <ReviewRow review={item} />
          </View>
        )}
      />
    </View>
  );
}
