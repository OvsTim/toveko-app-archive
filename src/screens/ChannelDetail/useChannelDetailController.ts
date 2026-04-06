import { useMemo, useCallback, useEffect, useRef, useState } from 'react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { SectionList, ViewToken, NativeSyntheticEvent, NativeScrollEvent } from 'react-native';
import { InteractionManager } from 'react-native';
import type { RefObject } from 'react';
import { useChannelsList, useReviewsByChannel, useChannelAccounts } from '@query';
import type { ChannelItem } from '@api/types/channel';
import type { ReviewItem } from '@api/types/review';
import type { RootStackParamList } from '@navigation/types';

export type ChannelDetailAvatarVariant = 'simple' | 'multi';

export type ChannelDetailSection = { title: string; data: ReviewItem[] };

/** Extra offset for sticky date pill when aligning first unread after scroll. */
export const CHANNEL_DETAIL_UNREAD_BANNER_OFFSET = 18;

/** Inverted SectionList: default viewport is “newest first”; that sits near small `contentOffset.y`. */
const AT_NEWEST_EDGE_PX = 56;

/** After scroll-to-first-unread, treat ≤ this many local unreads as read without extra finger scroll. */
const MAX_AUTO_CONSUME_UNREAD_AFTER_INITIAL_SCROLL = 5;

/**
 * VirtualizedSectionList `scrollToLocation` maps (sectionIndex, itemIndex) to a flat index without
 * adding the per-section header slot; flat index 0 is always the section header row (even when
 * `renderSectionHeader` is omitted). Data row *i* uses flat index *i + 1* within that section.
 */
const SECTION_LIST_DATA_ITEM_SCROLL_INDEX_OFFSET = 1;

/**
 * `scrollToIndex`: offset = cellOffset − viewPosition×(visible−frame) − viewOffset.
 * Middle anchor tends to behave better across inverted + variable row height than 0 or 1.
 */
const FIRST_UNREAD_SCROLL_VIEW_POSITION = 0.52;

const MAX_UNREAD_SCROLL_INDEX_FAILURE_ATTEMPTS = 3;

export type ChannelDetailScrollToIndexFailedInfo = {
  index: number;
  highestMeasuredFrameIndex: number;
  averageItemLength: number;
};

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
  unreadDisplayCount: number;
  atNewestListEdge: boolean;
  /** «Непросмотренные отзывы»: unread, off newest edge, and not dismissed after reaching list end this visit. */
  showUnreadStripBanner: boolean;
  sectionListRef: RefObject<SectionList<ReviewItem, ChannelDetailSection> | null>;
  onViewableForUnread: (viewableItems: ViewToken<ReviewItem>[]) => void;
  onUnreadListScroll: (e: NativeSyntheticEvent<NativeScrollEvent>) => void;
  onPressScrollToLatest: () => void;
  /** `hasUnreadAnchor` is 1 if `target` is non-null (caller derives from first-unread indices). */
  runInitialUnreadScrollIfNeeded: (
    target: { sectionIndex: number; itemIndex: number } | null,
    hasUnreadAnchor: number,
  ) => void;
  onScrollToFirstUnreadFailed: (info: ChannelDetailScrollToIndexFailedInfo) => void;
  refineFirstUnreadScrollPosition: (
    target: { sectionIndex: number; itemIndex: number } | null,
  ) => void;
  /** Prime internal refs so `onScrollToFirstUnreadFailed` can retry before `runInitialUnreadScrollIfNeeded` runs. */
  syncFirstUnreadTargetRef: (target: { sectionIndex: number; itemIndex: number } | null) => void;
}

function channelTypeToAvatarVariant(channelType: number): ChannelDetailAvatarVariant {
  return Number(channelType) === 1 ? 'simple' : 'multi';
}

function reviewTimeMs(review: ReviewItem): number {
  return review.time_created_raw != null ? review.time_created_raw * 1000 : new Date(review.createdAt).getTime();
}

export type ChannelDetailInitialParams = {
  avatarBorderRadius?: number;
};

export function useChannelDetailController(
  channelId: string,
  initialParams?: ChannelDetailInitialParams | null,
): ChannelDetailController {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList, 'ChannelDetail'>>();
  const channelIdNum = Number(channelId);
  const { data: channels } = useChannelsList();
  const { data: accountsData, refetch: refetchAccounts } = useChannelAccounts(channelIdNum);
  const { data: reviewsData, isLoading: reviewsLoading, isFetching: reviewsRefetching, error: reviewsError, refetch } =
    useReviewsByChannel(channelIdNum);

  const sectionListRef = useRef<SectionList<ReviewItem, ChannelDetailSection>>(null);
  const consumedUnreadIdsRef = useRef<Set<number>>(new Set());
  const unreadIdsRef = useRef<Set<number>>(new Set());
  const initialUnreadScrollDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const initialUnreadScrollCompleteTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  /** One alignment pass per focus session + channel; avoids repeated jumps from retries and effect re-runs. */
  const initialUnreadScrollFinishedRef = useRef(false);
  const initialUnreadScrollConsumedRef = useRef(false);
  const lastFirstUnreadTargetRef = useRef<{ sectionIndex: number; itemIndex: number } | null>(null);
  const lastServerUnreadForScrollRef = useRef(0);
  const scrollSessionRef = useRef(0);
  const lastOffsetYRef = useRef<number | null>(null);
  const towardNewestRef = useRef(false);
  const hasUserScrolledRef = useRef(false);
  const programmaticScrollRef = useRef(false);
  const unreadDisplayCountRef = useRef(0);
  const effectiveUnreadTotalRef = useRef(0);
  const unreadScrollIndexFailAttemptsRef = useRef(0);

  const [unreadDisplayCount, setUnreadDisplayCount] = useState(0);
  const [atNewestListEdge, setAtNewestListEdge] = useState(true);
  const [unreadStripDismissedAfterNewest, setUnreadStripDismissedAfterNewest] = useState(false);

  useFocusEffect(
    useCallback(() => {
      refetch();
      refetchAccounts();
    }, [refetch, refetchAccounts]),
  );

  const channel = useMemo(() => {
    if (!channels) return null;
    return channels.find((c) => String(c.id) === channelId) ?? null;
  }, [channels, channelId]);

  const reviews = useMemo(() => {
    if (!reviewsData) return [];
    return [...reviewsData].reverse();
  }, [reviewsData]);

  const effectiveUnreadTotal = useMemo(() => {
    if (!channel) {
      unreadIdsRef.current = new Set();
      return 0;
    }
    const lastSeen = channel.lastSeenReviewID;
    const localUnread = reviews.filter((r) => r.reviewID > lastSeen);
    unreadIdsRef.current = new Set(localUnread.map((r) => r.reviewID));
    return Math.min(channel.unreadCount, localUnread.length);
  }, [channel, reviews]);

  useEffect(() => {
    effectiveUnreadTotalRef.current = effectiveUnreadTotal;
  }, [effectiveUnreadTotal]);

  const autoConsumeSmallUnreadBatch = useCallback(() => {
    const n = effectiveUnreadTotalRef.current;
    const ids = unreadIdsRef.current;
    if (n <= 0 || n > MAX_AUTO_CONSUME_UNREAD_AFTER_INITIAL_SCROLL) return;
    if (ids.size > MAX_AUTO_CONSUME_UNREAD_AFTER_INITIAL_SCROLL) return;
    if (unreadDisplayCountRef.current <= 0) return;
    ids.forEach((id) => consumedUnreadIdsRef.current.add(id));
    setUnreadDisplayCount(0);
  }, []);

  const applyServerUnreadBaseline = useCallback(() => {
    consumedUnreadIdsRef.current.clear();
    setUnreadDisplayCount(effectiveUnreadTotal);
  }, [effectiveUnreadTotal]);

  useFocusEffect(
    useCallback(() => {
      scrollSessionRef.current += 1;
      unreadScrollIndexFailAttemptsRef.current = 0;
      initialUnreadScrollFinishedRef.current = false;
      initialUnreadScrollConsumedRef.current = false;
      if (initialUnreadScrollCompleteTimeoutRef.current != null) {
        clearTimeout(initialUnreadScrollCompleteTimeoutRef.current);
        initialUnreadScrollCompleteTimeoutRef.current = null;
      }
      lastOffsetYRef.current = null;
      towardNewestRef.current = false;
      hasUserScrolledRef.current = false;
      programmaticScrollRef.current = false;
      setUnreadStripDismissedAfterNewest(false);
      applyServerUnreadBaseline();
    }, [applyServerUnreadBaseline]),
  );

  // Only channel/cursor/unread baseline changes reset consumption; `reviews` refetch alone must not.
  useEffect(() => {
    consumedUnreadIdsRef.current.clear();
    setUnreadDisplayCount(effectiveUnreadTotal);
  }, [channelId, channel?.unreadCount, channel?.lastSeenReviewID, effectiveUnreadTotal]);

  /* If scroll-to-unread never completes (index failures, timing), still clear a tiny unread badge. */
  useEffect(() => {
    if (channel == null || reviewsLoading) return;
    if (effectiveUnreadTotal <= 0 || effectiveUnreadTotal > MAX_AUTO_CONSUME_UNREAD_AFTER_INITIAL_SCROLL) return;

    const tid = setTimeout(() => {
      autoConsumeSmallUnreadBatch();
    }, 880);

    return () => clearTimeout(tid);
  }, [autoConsumeSmallUnreadBatch, channel, effectiveUnreadTotal, reviewsLoading]);

  useEffect(() => {
    unreadDisplayCountRef.current = unreadDisplayCount;
    if (unreadDisplayCount === 0) setUnreadStripDismissedAfterNewest(false);
  }, [unreadDisplayCount]);

  useEffect(() => {
    hasUserScrolledRef.current = false;
    lastOffsetYRef.current = null;
    setAtNewestListEdge(true);
    setUnreadStripDismissedAfterNewest(false);
    unreadScrollIndexFailAttemptsRef.current = 0;
    initialUnreadScrollFinishedRef.current = false;
    initialUnreadScrollConsumedRef.current = false;
    if (initialUnreadScrollCompleteTimeoutRef.current != null) {
      clearTimeout(initialUnreadScrollCompleteTimeoutRef.current);
      initialUnreadScrollCompleteTimeoutRef.current = null;
    }
  }, [channelId]);

  useEffect(() => {
    return () => {
      if (initialUnreadScrollDebounceRef.current != null) {
        clearTimeout(initialUnreadScrollDebounceRef.current);
        initialUnreadScrollDebounceRef.current = null;
      }
      if (initialUnreadScrollCompleteTimeoutRef.current != null) {
        clearTimeout(initialUnreadScrollCompleteTimeoutRef.current);
        initialUnreadScrollCompleteTimeoutRef.current = null;
      }
    };
  }, [channelId]);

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

  const markUnreadRowConsumed = useCallback(
    (review: ReviewItem) => {
      if (!channel) return;
      if (unreadDisplayCountRef.current <= 0) return;
      const smallUnread =
        effectiveUnreadTotalRef.current > 0 &&
        effectiveUnreadTotalRef.current <= MAX_AUTO_CONSUME_UNREAD_AFTER_INITIAL_SCROLL;
      if (!smallUnread && !hasUserScrolledRef.current) return;
      if (!smallUnread && !towardNewestRef.current) return;
      if (!unreadIdsRef.current.has(review.reviewID)) return;
      if (consumedUnreadIdsRef.current.has(review.reviewID)) return;
      consumedUnreadIdsRef.current.add(review.reviewID);
      setUnreadDisplayCount((c) => Math.max(0, c - 1));
      // TODO: POST /reviews/:channelID/seen — wire when product confirms timing.
      console.log('[reviews-seen TODO]', {
        channelId,
        reviewID: review.reviewID,
        time_created_raw: review.time_created_raw,
      });
    },
    [channel, channelId],
  );

  const onViewableForUnread = useCallback((viewableItems: ViewToken<ReviewItem>[]) => {
      for (const t of viewableItems) {
        if (!t.isViewable || t.item == null) continue;
        markUnreadRowConsumed(t.item);
      }
    }, [markUnreadRowConsumed]);

  const onUnreadListScroll = useCallback((e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset, contentSize, layoutMeasurement } = e.nativeEvent;
    const y = contentOffset.y;
    const layoutH = layoutMeasurement.height;
    const contentH = contentSize.height;
    const maxY = Math.max(0, contentH - layoutH);
    const nextAtNewest =
      layoutH >= contentH - 8 || maxY <= 8 ? true : y <= AT_NEWEST_EDGE_PX;

    if (programmaticScrollRef.current) {
      programmaticScrollRef.current = false;
      lastOffsetYRef.current = y;
      setAtNewestListEdge(nextAtNewest);
      if (nextAtNewest && unreadDisplayCountRef.current > 0) {
        setUnreadStripDismissedAfterNewest(true);
      }
      return;
    }

    if (lastOffsetYRef.current != null) {
      const dy = y - lastOffsetYRef.current;
      if (Math.abs(dy) > 0.5) {
        hasUserScrolledRef.current = true;
        // Finger “down” / reading new → offset decreases here; matches product expectation (not dy > 0).
        towardNewestRef.current = dy < 0;
      }
    }
    lastOffsetYRef.current = y;

    setAtNewestListEdge(nextAtNewest);
    if (nextAtNewest && unreadDisplayCountRef.current > 0) {
      setUnreadStripDismissedAfterNewest(true);
    }
  }, []);

  const syncFirstUnreadTargetRef = useCallback(
    (target: { sectionIndex: number; itemIndex: number } | null) => {
      lastFirstUnreadTargetRef.current = target;
      lastServerUnreadForScrollRef.current = target != null ? 1 : 0;
    },
    [],
  );

  const refineFirstUnreadScrollPosition = useCallback(
    (target: { sectionIndex: number; itemIndex: number } | null) => {
      const list = sectionListRef.current;
      const t = target ?? lastFirstUnreadTargetRef.current;
      if (!list || !t) return;
      lastFirstUnreadTargetRef.current = t;
      programmaticScrollRef.current = true;
      try {
        list.scrollToLocation({
          sectionIndex: t.sectionIndex,
          itemIndex: t.itemIndex + SECTION_LIST_DATA_ITEM_SCROLL_INDEX_OFFSET,
          animated: false,
          viewPosition: FIRST_UNREAD_SCROLL_VIEW_POSITION,
          viewOffset: CHANNEL_DETAIL_UNREAD_BANNER_OFFSET,
        });
        list.recordInteraction?.();
      } catch {
        /* ignore */
      }
    },
    [],
  );

  const onPressScrollToLatest = useCallback(() => {
    const list = sectionListRef.current;
    if (!list) return;
    programmaticScrollRef.current = true;
    try {
      list.scrollToLocation({
        sectionIndex: 0,
        itemIndex: SECTION_LIST_DATA_ITEM_SCROLL_INDEX_OFFSET,
        animated: true,
        viewPosition: 0.5,
      });
    } catch {
      list.recordInteraction?.();
    }
    hasUserScrolledRef.current = true;
    towardNewestRef.current = true;
    // TODO: POST /reviews/:channelID/seen when jumping to latest — batch with seen endpoint.
    console.log('[reviews-seen TODO]', { channelId, scrollToLatest: true });
  }, [channelId]);

  const markInitialUnreadScrollFinished = useCallback(() => {
    initialUnreadScrollFinishedRef.current = true;
  }, []);

  /** Layout settle after scroll-to-first-unread; do not cancel this from `markInitialUnreadScrollFinished`. */
  const finishInitialUnreadScrollAfterSuccessTimeout = useCallback(() => {
    if (initialUnreadScrollCompleteTimeoutRef.current != null) {
      clearTimeout(initialUnreadScrollCompleteTimeoutRef.current);
      initialUnreadScrollCompleteTimeoutRef.current = null;
    }
    initialUnreadScrollFinishedRef.current = true;
    autoConsumeSmallUnreadBatch();
  }, [autoConsumeSmallUnreadBatch]);

  const runInitialUnreadScrollIfNeeded = useCallback(
    (target: { sectionIndex: number; itemIndex: number } | null, hasUnreadAnchor: number) => {
      if (target == null || hasUnreadAnchor <= 0) return;
      if (initialUnreadScrollFinishedRef.current) return;
      if (initialUnreadScrollConsumedRef.current) return;

      lastFirstUnreadTargetRef.current = target;
      lastServerUnreadForScrollRef.current = hasUnreadAnchor;

      if (initialUnreadScrollDebounceRef.current != null) {
        clearTimeout(initialUnreadScrollDebounceRef.current);
      }

      initialUnreadScrollDebounceRef.current = setTimeout(() => {
        initialUnreadScrollDebounceRef.current = null;

        if (initialUnreadScrollFinishedRef.current || initialUnreadScrollConsumedRef.current) return;

        const scrollToFirstUnreadPrecise = () => {
          const list = sectionListRef.current;
          const t = lastFirstUnreadTargetRef.current;
          if (!list || !t) return;
          programmaticScrollRef.current = true;
          try {
            list.scrollToLocation({
              sectionIndex: t.sectionIndex,
              itemIndex: t.itemIndex + SECTION_LIST_DATA_ITEM_SCROLL_INDEX_OFFSET,
              animated: false,
              viewPosition: FIRST_UNREAD_SCROLL_VIEW_POSITION,
              viewOffset: CHANNEL_DETAIL_UNREAD_BANNER_OFFSET,
            });
            list.recordInteraction?.();
          } catch {
            /* rare: ref/native not ready */
          }
        };

        const applyScroll = () => {
          const list = sectionListRef.current;
          const t = lastFirstUnreadTargetRef.current;
          if (!list || !t) {
            markInitialUnreadScrollFinished();
            return;
          }
          initialUnreadScrollConsumedRef.current = true;

          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              scrollToFirstUnreadPrecise();
              if (initialUnreadScrollCompleteTimeoutRef.current != null) {
                clearTimeout(initialUnreadScrollCompleteTimeoutRef.current);
              }
              initialUnreadScrollCompleteTimeoutRef.current = setTimeout(
                finishInitialUnreadScrollAfterSuccessTimeout,
                480,
              );
            });
          });
        };

        const run = () => {
          if (!sectionListRef.current) {
            requestAnimationFrame(() => {
              if (initialUnreadScrollFinishedRef.current) return;
              if (!sectionListRef.current) {
                markInitialUnreadScrollFinished();
                return;
              }
              applyScroll();
            });
            return;
          }
          applyScroll();
        };

        InteractionManager.runAfterInteractions(() => {
          requestAnimationFrame(() => {
            requestAnimationFrame(run);
          });
        });
      }, 32);
    },
    [finishInitialUnreadScrollAfterSuccessTimeout, markInitialUnreadScrollFinished],
  );

  const onScrollToFirstUnreadFailed = useCallback(
    (_info: ChannelDetailScrollToIndexFailedInfo) => {
      if (initialUnreadScrollFinishedRef.current) return;

      const target = lastFirstUnreadTargetRef.current;
      const serverUnread = lastServerUnreadForScrollRef.current;
      if (target == null || serverUnread <= 0) {
        markInitialUnreadScrollFinished();
        return;
      }

      unreadScrollIndexFailAttemptsRef.current += 1;
      if (unreadScrollIndexFailAttemptsRef.current > MAX_UNREAD_SCROLL_INDEX_FAILURE_ATTEMPTS) {
        markInitialUnreadScrollFinished();
        autoConsumeSmallUnreadBatch();
        return;
      }

      /* Avoid manual `scrollToOffset`: with `inverted` it easily ends up ~many rows off. Retry `scrollToLocation` after layout catches up. */
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          refineFirstUnreadScrollPosition(target);
        });
      });
    },
    [autoConsumeSmallUnreadBatch, markInitialUnreadScrollFinished, refineFirstUnreadScrollPosition],
  );

  const showUnreadStripBanner =
    unreadDisplayCount > 0 && !atNewestListEdge && !unreadStripDismissedAfterNewest;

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
    unreadDisplayCount,
    atNewestListEdge,
    showUnreadStripBanner,
    sectionListRef,
    onViewableForUnread,
    onUnreadListScroll,
    onPressScrollToLatest,
    runInitialUnreadScrollIfNeeded,
    onScrollToFirstUnreadFailed,
    refineFirstUnreadScrollPosition,
    syncFirstUnreadTargetRef,
  };
}

/** Oldest row strictly after `(lastSeenTimeCreated, lastSeenReviewID)` when time is set; else ID-unread set. */
export function findFirstUnreadScrollIndices(
  sections: ChannelDetailSection[],
  lastSeenReviewID: number,
  lastSeenTimeCreated: number,
): { sectionIndex: number; itemIndex: number } | null {
  const byIdUnread: ReviewItem[] = [];
  for (const s of sections) {
    for (const r of s.data) {
      if (r.reviewID > lastSeenReviewID) byIdUnread.push(r);
    }
  }
  if (byIdUnread.length === 0) return null;

  const afterSeenCursor = (r: ReviewItem) => {
    if (lastSeenTimeCreated <= 0) return true;
    const t = r.time_created_raw ?? 0;
    return t > lastSeenTimeCreated || (t === lastSeenTimeCreated && r.reviewID > lastSeenReviewID);
  };

  const strict = byIdUnread.filter(afterSeenCursor);
  const pool = strict.length > 0 ? strict : byIdUnread;

  let oldest = pool[0]!;
  for (const r of pool) {
    if (
      reviewTimeMs(r) < reviewTimeMs(oldest) ||
      (reviewTimeMs(r) === reviewTimeMs(oldest) && r.reviewID < oldest.reviewID)
    ) {
      oldest = r;
    }
  }
  for (let si = 0; si < sections.length; si++) {
    const ii = sections[si]!.data.findIndex((r) => r.reviewID === oldest.reviewID);
    if (ii >= 0) return { sectionIndex: si, itemIndex: ii };
  }
  return null;
}

export function estimatedFlatCellCount(sections: ChannelDetailSection[]): number {
  let n = 0;
  for (const s of sections) {
    n += 2 + s.data.length;
  }
  return n;
}

/** Flat index passed to VirtualizedList `scrollToIndex` for a section data row (`scrollToLocation` layout). */
export function flatListIndexForSectionDataCell(
  sections: ChannelDetailSection[],
  sectionIndex: number,
  dataItemIndex: number,
): number {
  let index = dataItemIndex + SECTION_LIST_DATA_ITEM_SCROLL_INDEX_OFFSET;
  for (let i = 0; i < sectionIndex; i++) {
    index += sections[i]!.data.length + 2;
  }
  return index;
}

export const CHANNEL_DETAIL_GET_ITEM_LAYOUT_FOOTER_HEIGHT = 24;

/** When a row has no review yet (should not happen for data slots), use this floor. */
export const CHANNEL_DETAIL_GET_ITEM_LAYOUT_ROW_MIN = 72;

const CHANNEL_DETAIL_ROW_LINE_HEIGHT = 20;
const CHANNEL_DETAIL_ROW_CHARS_PER_LINE = 38;
const CHANNEL_DETAIL_ROW_BASE = 88;
const CHANNEL_DETAIL_ROW_MAX_ESTIMATE = 400;

function stripReviewPlainText(message: string): string {
  return message.replace(/<[^>]*>/g, '').trim();
}

/** Height hint for `getItemLayout` from review body + chrome (card, buttons strip). */
export function estimateChannelDetailReviewRowHeight(review: ReviewItem): number {
  const len = stripReviewPlainText(review.message ?? '').length;
  const lines = Math.max(1, Math.ceil(len / CHANNEL_DETAIL_ROW_CHARS_PER_LINE));
  return Math.min(
    CHANNEL_DETAIL_ROW_MAX_ESTIMATE,
    CHANNEL_DETAIL_ROW_BASE + lines * CHANNEL_DETAIL_ROW_LINE_HEIGHT,
  );
}

function channelDetailLayoutCellLength(sections: ChannelDetailSection[], flatIndex: number): number {
  const cellCount = estimatedFlatCellCount(sections);
  if (flatIndex < 0 || flatIndex >= cellCount) {
    return CHANNEL_DETAIL_GET_ITEM_LAYOUT_ROW_MIN;
  }
  let itemIdx = flatIndex - 1;
  for (const s of sections) {
    const n = s.data.length;
    if (itemIdx === -1) return 0;
    if (itemIdx < n) return estimateChannelDetailReviewRowHeight(s.data[itemIdx]!);
    if (itemIdx === n) return CHANNEL_DETAIL_GET_ITEM_LAYOUT_FOOTER_HEIGHT;
    itemIdx -= n + 2;
  }
  return CHANNEL_DETAIL_GET_ITEM_LAYOUT_ROW_MIN;
}

export type ChannelDetailListLayoutTables = {
  offsets: number[];
  lengths: number[];
  cellCount: number;
};

export function buildChannelDetailListLayoutTables(sections: ChannelDetailSection[]): ChannelDetailListLayoutTables {
  const cellCount = estimatedFlatCellCount(sections);
  const offsets: number[] = new Array<number>(cellCount);
  const lengths: number[] = new Array<number>(cellCount);
  let o = 0;
  for (let i = 0; i < cellCount; i++) {
    const L = channelDetailLayoutCellLength(sections, i);
    offsets[i] = o;
    lengths[i] = L;
    o += L;
  }
  return { offsets, lengths, cellCount };
}
