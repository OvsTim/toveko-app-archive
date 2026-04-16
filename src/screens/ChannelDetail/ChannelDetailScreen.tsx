import React, { useEffect, useLayoutEffect, useCallback, useMemo, useState, useRef } from 'react';
import {
  View,
  SectionList,
  ActivityIndicator,
  RefreshControl,
  Platform,
  ScrollView,
  Pressable,
  Image,
} from 'react-native';
import type { ViewToken } from 'react-native';
import { BlurView } from '@sbaiahmed1/react-native-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import { Text } from '@components/Text';
import type { RootStackParamList } from '@navigation/types';
import type { ReviewItem } from '@api/types/review';
import {
  useChannelDetailController,
  estimatedFlatCellCount,
  flatListIndexForSectionDataCell,
  buildChannelDetailListLayoutTables,
  CHANNEL_DETAIL_GET_ITEM_LAYOUT_ROW_MIN,
  CHANNEL_DETAIL_UNREAD_DEBUG,
  bannerTrace,
  type ChannelDetailSection,
} from './useChannelDetailController';
import {
  collectUnreadRowsForChannel,
  findOldestUnreadScrollIndices,
  maxReviewIdInList,
  shouldClearUnreadMarkerAfterReviewsRefetch,
} from './unreadBadgeLifecycle';
import { ChannelDetailHeader } from './ChannelDetailHeader';
import { ChannelDetailEmptyState } from './ChannelDetailEmptyState';
import { ReviewRow } from '@components/ReviewRow';
import { iconBack } from '@assets/icons';
import { styles } from './ChannelDetailScreen.styles';

void CHANNEL_DETAIL_UNREAD_DEBUG;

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

type ChannelDetailRouteProp = RouteProp<RootStackParamList, 'ChannelDetail'>;

type Props = {
  route: ChannelDetailRouteProp;
};

export function ChannelDetailScreen({ route }: Props) {
  const {
    channelId,
    avatarBorderRadius: initialAvatarBorderRadius,
    listUnreadCount,
    entrySource,
  } = route.params;
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const {
    channel,
    reviews,
    reviewsLoading,
    reviewsRefetching,
    reviewsError,
    refetch,
    onManualReviewsRefresh,
    participantsCount,
    avatarVariant,
    avatarBorderRadius,
    onOpenChannelInfo,
    unreadDisplayCount,
    atNewestListEdge,
    entryUnreadGuardActive,
    showUnreadFabBadge,
    sectionListRef,
    onViewableForUnread,
    onUnreadListScrollBeginDrag,
    onUnreadListScroll,
    onUnreadListMomentumEnd,
    onPressScrollToLatest,
    onScrollToFirstUnreadFailed,
    runInitialUnreadScrollIfNeeded,
    syncFirstUnreadTargetRef,
    suppressFirstReviewsRefetchAnchorSettlementRef,
  } = useChannelDetailController(channelId, {
    avatarBorderRadius: initialAvatarBorderRadius,
    listUnreadCount,
    entrySource,
  });

  const onBack = useCallback(() => navigation.goBack(), [navigation]);
  const channelName = channel?.name ?? '';
  const lastHeaderOptionsSignatureRef = useRef<string | null>(null);

  useLayoutEffect(() => {
    const signature = [
      channelName,
      String(participantsCount),
      avatarVariant,
      String(avatarBorderRadius ?? 'none'),
    ].join('|');
    if (lastHeaderOptionsSignatureRef.current === signature) {
      return;
    }
    lastHeaderOptionsSignatureRef.current = signature;

    navigation.setOptions({
      headerShown: true,
      title: '',
      headerShadowVisible: false,
      headerStyle: { backgroundColor: '#F5F5F5' },
      header: () => (
        <ChannelDetailHeader
          channelName={channelName}
          participantsCount={participantsCount}
          onBack={onBack}
          onAvatarPress={onOpenChannelInfo}
          onCenterPress={onOpenChannelInfo}
          avatarVariant={avatarVariant}
          avatarBorderRadius={avatarBorderRadius}
        />
      ),
    });
  }, [
    navigation,
    onBack,
    channelName,
    participantsCount,
    avatarVariant,
    avatarBorderRadius,
    onOpenChannelInfo,
  ]);

  const sections = useMemo((): ChannelDetailSection[] => {
    const byDate = new Map<string, ReviewItem[]>();
    for (const r of reviews) {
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
  }, [reviews]);

  const sectionsNewestFirst = useMemo(() => [...sections].reverse(), [sections]);

  const unreadRowsForScroll = useMemo(
    () => collectUnreadRowsForChannel(channel, reviews),
    [channel, reviews],
  );

  const firstUnreadScrollTargetRaw = useMemo(() => {
    if (unreadRowsForScroll.length === 0) return null;
    return findOldestUnreadScrollIndices(sectionsNewestFirst, unreadRowsForScroll);
  }, [sectionsNewestFirst, unreadRowsForScroll]);

  const [initialUnreadScrollTarget, setInitialUnreadScrollTarget] = useState<{
    sectionIndex: number;
    itemIndex: number;
  } | null>(null);
  const [initialUnreadReviewId, setInitialUnreadReviewId] = useState<number | null>(null);
  const reviewsListRefetching = reviewsRefetching && !reviewsLoading;
  const reviewsListRefetchingRef = useRef(reviewsListRefetching);
  const maxReviewIdBeforeRefetchRef = useRef<number | null>(null);
  /** Provisional channel uses lastSeen (0,0); when the real cursor arrives, re-seed the inline marker once. */
  const channelHadProvisionalSeenCursorRef = useRef(false);

  useEffect(() => {
    maxReviewIdBeforeRefetchRef.current = null;
    reviewsListRefetchingRef.current = false;
    channelHadProvisionalSeenCursorRef.current = false;
    setInitialUnreadScrollTarget(null);
    setInitialUnreadReviewId(null);
  }, [channelId]);

  useEffect(() => {
    if (reviewsListRefetching) return;
    if (unreadRowsForScroll.length > 0) return;
    // Once anchored, only the refetch-end path or scroll-to-newest-edge can clear the marker.
    // Background cache updates that temporarily empty unreadRowsForScroll must not reset it.
    if (initialUnreadReviewId !== null) return;
    setInitialUnreadScrollTarget(null);
    setInitialUnreadReviewId(null);
  }, [reviewsListRefetching, unreadRowsForScroll.length, initialUnreadReviewId]);

  useEffect(() => {
    const wasRefetching = reviewsListRefetchingRef.current;

    if (wasRefetching && !reviewsListRefetching) {
      const prevMax = maxReviewIdBeforeRefetchRef.current;
      maxReviewIdBeforeRefetchRef.current = null;
      const nextMax = maxReviewIdInList(reviews);
      const expectedFirstUnreadReviewId =
        firstUnreadScrollTargetRaw == null
          ? null
          : (sectionsNewestFirst[firstUnreadScrollTargetRaw.sectionIndex]?.data[
              firstUnreadScrollTargetRaw.itemIndex
            ]?.reviewID ?? null);
      const allowRefetchAnchorSettlement = !suppressFirstReviewsRefetchAnchorSettlementRef.current;
      if (suppressFirstReviewsRefetchAnchorSettlementRef.current) {
        suppressFirstReviewsRefetchAnchorSettlementRef.current = false;
      }
      const shouldAdjustMarker = shouldClearUnreadMarkerAfterReviewsRefetch({
        hasUnreadRows: unreadRowsForScroll.length > 0,
        prevMaxReviewId: prevMax,
        nextMaxReviewId: nextMax,
        initialUnreadReviewId,
        expectedFirstUnreadReviewId,
      });
      if (allowRefetchAnchorSettlement && shouldAdjustMarker) {
        bannerTrace('inlineMarkerRefetch', {
          prevMax,
          nextMax,
          initialUnreadReviewId,
          expectedFirstUnreadReviewId,
          unreadRowsLen: unreadRowsForScroll.length,
        });
        if (unreadRowsForScroll.length === 0) {
          setInitialUnreadScrollTarget(null);
          setInitialUnreadReviewId(null);
        } else if (firstUnreadScrollTargetRaw != null && expectedFirstUnreadReviewId != null) {
          const sameAnchor =
            initialUnreadReviewId === expectedFirstUnreadReviewId &&
            initialUnreadScrollTarget != null &&
            initialUnreadScrollTarget.sectionIndex === firstUnreadScrollTargetRaw.sectionIndex &&
            initialUnreadScrollTarget.itemIndex === firstUnreadScrollTargetRaw.itemIndex;
          if (!sameAnchor) {
            setInitialUnreadScrollTarget(firstUnreadScrollTargetRaw);
            setInitialUnreadReviewId(expectedFirstUnreadReviewId);
          }
        } else {
          setInitialUnreadScrollTarget(null);
          setInitialUnreadReviewId(null);
        }
      }
    }

    if (!wasRefetching && reviewsListRefetching) {
      maxReviewIdBeforeRefetchRef.current = maxReviewIdInList(reviews);
    }

    reviewsListRefetchingRef.current = reviewsListRefetching;
  }, [
    reviewsListRefetching,
    reviews,
    unreadRowsForScroll.length,
    firstUnreadScrollTargetRaw,
    sectionsNewestFirst,
    initialUnreadReviewId,
    initialUnreadScrollTarget,
  ]);

  useEffect(() => {
    if (initialUnreadScrollTarget != null) return;
    if (firstUnreadScrollTargetRaw == null) return;
    const reviewId =
      sectionsNewestFirst[firstUnreadScrollTargetRaw.sectionIndex]?.data[firstUnreadScrollTargetRaw.itemIndex]?.reviewID ?? null;
    setInitialUnreadScrollTarget(firstUnreadScrollTargetRaw);
    setInitialUnreadReviewId(reviewId);
  }, [initialUnreadScrollTarget, firstUnreadScrollTargetRaw, sectionsNewestFirst]);

  useEffect(() => {
    if (channel == null) {
      channelHadProvisionalSeenCursorRef.current = false;
      return;
    }
    const provisionalSeen =
      channel.lastSeenReviewID === 0 && channel.lastSeenTimeCreated === 0;
    if (provisionalSeen) {
      channelHadProvisionalSeenCursorRef.current = true;
      return;
    }
    if (!channelHadProvisionalSeenCursorRef.current) return;
    channelHadProvisionalSeenCursorRef.current = false;

    if (firstUnreadScrollTargetRaw == null) {
      setInitialUnreadScrollTarget(null);
      setInitialUnreadReviewId(null);
      return;
    }
    const reviewId =
      sectionsNewestFirst[firstUnreadScrollTargetRaw.sectionIndex]?.data[firstUnreadScrollTargetRaw.itemIndex]?.reviewID ??
      null;
    if (reviewId == null) return;
    setInitialUnreadScrollTarget(firstUnreadScrollTargetRaw);
    setInitialUnreadReviewId(reviewId);
  }, [channel, firstUnreadScrollTargetRaw, sectionsNewestFirst]);

  const firstUnreadScrollTarget = useMemo(() => {
    if (initialUnreadReviewId == null) return null;
    for (let si = 0; si < sectionsNewestFirst.length; si++) {
      const ii = sectionsNewestFirst[si]!.data.findIndex(item => item.reviewID === initialUnreadReviewId);
      if (ii >= 0) return { sectionIndex: si, itemIndex: ii };
    }
    return null;
  }, [initialUnreadReviewId, sectionsNewestFirst]);

  /** Same indices as raw on first paint; avoids one frame of `null` that marked initial scroll "done" without scrolling. */
  const firstUnreadScrollTargetResolved = useMemo(
    () => firstUnreadScrollTarget ?? initialUnreadScrollTarget ?? firstUnreadScrollTargetRaw,
    [firstUnreadScrollTarget, initialUnreadScrollTarget, firstUnreadScrollTargetRaw],
  );

  useEffect(() => {
    syncFirstUnreadTargetRef(firstUnreadScrollTargetResolved);
  }, [syncFirstUnreadTargetRef, firstUnreadScrollTargetResolved, channelId]);

  useEffect(() => {
    if (channel == null || reviews.length === 0) return;
    if (unreadRowsForScroll.length > 0 && firstUnreadScrollTargetRaw == null) return;
    const target = firstUnreadScrollTargetResolved;
    const anchor = unreadRowsForScroll.length > 0 ? 1 : 0;
    runInitialUnreadScrollIfNeeded(target, anchor);
  }, [
    channel,
    reviews.length,
    runInitialUnreadScrollIfNeeded,
    firstUnreadScrollTargetResolved,
    firstUnreadScrollTargetRaw,
    unreadRowsForScroll.length,
  ]);

  const [stickyDateTitle, setStickyDateTitle] = useState<string>('');

  const onViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: Array<ViewToken<ReviewItem>> }) => {
      if (viewableItems.length === 0) return;
      const indices = viewableItems
        .map((v) => v.section && sectionsNewestFirst.indexOf(v.section as ChannelDetailSection))
        .filter((i): i is number => i !== undefined && i >= 0);
      if (indices.length > 0) {
        const topSectionIndex = Math.max(...indices);
        const title = sectionsNewestFirst[topSectionIndex]?.title;
        if (title != null) setStickyDateTitle(title);
      }

      onViewableForUnread(viewableItems);
    },
    [sectionsNewestFirst, onViewableForUnread],
  );

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 25,
    minimumViewTime: 0,
  }).current;

  useEffect(() => {
    if (sectionsNewestFirst.length > 0 && stickyDateTitle === '') {
      setStickyDateTitle(sectionsNewestFirst[0]!.title);
    }
  }, [sectionsNewestFirst, stickyDateTitle]);

  const listInitialRenderCount = useMemo(() => {
    const flatCellCount = estimatedFlatCellCount(sectionsNewestFirst);
    const base = Math.min(48, Math.max(14, flatCellCount));
    if (firstUnreadScrollTargetResolved == null) return base;
    const need =
      flatListIndexForSectionDataCell(
        sectionsNewestFirst,
        firstUnreadScrollTargetResolved.sectionIndex,
        firstUnreadScrollTargetResolved.itemIndex,
      ) + 24;
    return Math.min(flatCellCount, Math.max(base, need));
  }, [sectionsNewestFirst, firstUnreadScrollTargetResolved]);

  const listLayoutTables = useMemo(
    () => buildChannelDetailListLayoutTables(sectionsNewestFirst),
    [sectionsNewestFirst],
  );
  const getItemLayout = useCallback(
    (_data: ChannelDetailSection[] | null, index: number) => {
      if (index < 0 || index >= listLayoutTables.cellCount) {
        return { length: CHANNEL_DETAIL_GET_ITEM_LAYOUT_ROW_MIN, offset: 0, index };
      }
      return {
        length: listLayoutTables.lengths[index]!,
        offset: listLayoutTables.offsets[index]!,
        index,
      };
    },
    [listLayoutTables],
  );

  const listWindowSize = firstUnreadScrollTargetResolved != null ? 27 : 21;

  if (reviewsLoading && reviews.length === 0) {
    return (
      <View style={[styles.container, styles.loadingCenter]}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (reviewsError && reviews.length === 0) {
    return (
      <View style={[styles.container, styles.errorCenter]}>
        <Text variant="body" style={styles.errorMessage}>{reviewsError.message}</Text>
        <Text variant="body" onPress={refetch} style={styles.retryLink}>
          Повторить
        </Text>
      </View>
    );
  }

  const noReviews = !reviewsLoading && !reviewsError && reviews.length === 0;
  if (noReviews) {
    return (
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ flex: 1 }}
        refreshControl={
          <RefreshControl refreshing={reviewsRefetching} onRefresh={onManualReviewsRefresh} />
        }
      >
        <ChannelDetailEmptyState />
      </ScrollView>
    );
  }

  const fabLabel =
    showUnreadFabBadge
      ? unreadDisplayCount > 99
        ? '99+'
        : String(unreadDisplayCount)
      : '';
  const showScrollFab = (!entryUnreadGuardActive && unreadDisplayCount > 0) || !atNewestListEdge;
  const showInlineUnreadMarker = initialUnreadReviewId != null;

  return (
    <View style={styles.container}>
      <View style={styles.listOuter}>
        <View style={styles.stickyPillWrap} pointerEvents="none">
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
          ref={sectionListRef}
          style={styles.sectionList}
          sections={sectionsNewestFirst}
          getItemLayout={getItemLayout}
          keyExtractor={(item, index) => `${item.reviewID}-${index}`}
          contentContainerStyle={[
            styles.listContent,
            { paddingTop: 16 + insets.bottom, paddingBottom: 48 },
          ]}
          inverted
          removeClippedSubviews={false}
          stickySectionHeadersEnabled={false}
          initialNumToRender={listInitialRenderCount}
          maxToRenderPerBatch={firstUnreadScrollTargetResolved != null ? 64 : 32}
          windowSize={listWindowSize}
          refreshControl={
            <RefreshControl refreshing={reviewsRefetching} onRefresh={onManualReviewsRefresh} />
          }
          onScroll={onUnreadListScroll}
          onScrollBeginDrag={onUnreadListScrollBeginDrag}
          onMomentumScrollEnd={onUnreadListMomentumEnd}
          scrollEventThrottle={16}
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={viewabilityConfig}
          onScrollToIndexFailed={onScrollToFirstUnreadFailed}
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
              {showInlineUnreadMarker && item.reviewID === initialUnreadReviewId ? (
                <View style={styles.unreadBannerInline}>
                  <Text style={styles.unreadBannerText}>Непросмотренные отзывы</Text>
                </View>
              ) : null}
              <View style={styles.listRowInsetWrap}>
                <ReviewRow review={item} />
              </View>
            </View>
          )}
        />
        {showScrollFab ? (
          <View style={[styles.fabWrap, { paddingBottom: 16 + insets.bottom }]} pointerEvents="box-none">
            <View style={styles.fabColumn}>
              {fabLabel ? (
                <View style={styles.fabBadgeAbove} pointerEvents="none">
                  <Text style={styles.fabBadgeText}>{fabLabel}</Text>
                </View>
              ) : null}
              <Pressable
                onPress={onPressScrollToLatest}
                style={({ pressed }) => [styles.fabButton, pressed && styles.fabButtonPressed]}
                accessibilityRole="button"
                accessibilityLabel="Прокрутить к последним отзывам"
              >
                <View style={styles.fabScrollIconRotate}>
                  <Image source={iconBack} style={styles.fabScrollIconImg} resizeMode="contain" />
                </View>
              </Pressable>
            </View>
          </View>
        ) : null}
      </View>
    </View>
  );
}
