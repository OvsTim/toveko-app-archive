import { useMemo, useCallback, useEffect, useRef, useState } from 'react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { SectionList, ViewToken, NativeSyntheticEvent, NativeScrollEvent } from 'react-native';
import { InteractionManager, Platform } from 'react-native';
import type { RefObject } from 'react';
import { useChannelsList, useReviewsByChannel, useChannelAccounts, queryClient, queryKeys } from '@query';
import { channelsList, reviewsMarkSeen } from '@api';
import type { ChannelItem } from '@api/types/channel';
import type { ReviewItem } from '@api/types/review';
import type { RootStackParamList } from '@navigation/types';
import {
  buildUnreadBaselineSignature,
  canAutoConsumeUnreadWithoutDirectionalScroll,
  countStrictUnreadRows,
  collectUnreadRowsForChannel,
  LOW_TAIL_UNREAD_FINALIZATION_THRESHOLD,
  type ChannelDetailEntrySource,
  MAX_AUTO_CONSUME_UNREAD_AFTER_INITIAL_SCROLL,
  normalizeChannelIdParam,
  normalizedReviewSeenSeconds,
  provisionalChannelForUnreadListHint,
  mergeRouteUnreadHint,
  reconcileUnreadDisplayCountOnBaselineChange,
  reconcileCanonicalUnreadCount,
  shouldPatchUnreadCountInChannelsCache,
  shouldPublishAndroidUnreadToChannelsCache,
  shouldFinalizeUnreadAtNewestEdge,
  shouldKeepUnreadAnchorOffNewestUntilUserScroll,
  shouldAllowInitialUnreadScrollRetry,
  shouldHoldPositiveUnreadDuringNotificationEntry,
  shouldReleaseNotificationUnreadGuard,
  shouldTriggerLowTailFinalization,
  shouldUseNotificationEntryGuard,
  shouldRefetchChannelsForUnreadHydration,
} from './unreadBadgeLifecycle';

export type ChannelDetailAvatarVariant = 'simple' | 'multi';

export type ChannelDetailSection = { title: string; data: ReviewItem[] };

/** Keep unread divider and first unread visible without overshooting above viewport. */
export const CHANNEL_DETAIL_UNREAD_BANNER_OFFSET = 0;

/** Inverted SectionList: default viewport is “newest first”; that sits near small `contentOffset.y`. */
const AT_NEWEST_EDGE_PX = 56;

/**
 * VirtualizedSectionList `scrollToLocation` maps (sectionIndex, itemIndex) to a flat index without
 * adding the per-section header slot; flat index 0 is always the section header row (even when
 * `renderSectionHeader` is omitted). Data row *i* uses flat index *i + 1* within that section.
 */
const SECTION_LIST_DATA_ITEM_SCROLL_INDEX_OFFSET = 1;

/** Base anchor for initial first-unread positioning. */
const FIRST_UNREAD_SCROLL_VIEW_POSITION = 0.22;
const FIRST_UNREAD_SCROLL_EDGE_OFFSET = 0;
const ENABLE_SEEN_UPDATES = true;

/** Metro: set to `false` locally if logs are too noisy. Default `true` in __DEV__. */
export const CHANNEL_DETAIL_UNREAD_DEBUG = __DEV__;

/** Pull-to-refresh + seen + strict unread: single prefix for filtering logcat. */
export const CHANNEL_DETAIL_PULL_REFRESH_DEBUG = __DEV__;

/** FAB / inline «непрочитанные» / route hint: filter `[ChannelDetail/banner]`. */
export const CHANNEL_DETAIL_BANNER_DEBUG = __DEV__;

const UNREAD_LOG_PREFIX = '[ChannelDetail/unread]';
const PULL_REFRESH_LOG_PREFIX = '[ChannelDetail/pullRefresh]';
const BANNER_LOG_PREFIX = '[ChannelDetail/banner]';

function pullRefreshTrace(phase: string, payload: Record<string, unknown>) {
  if (!CHANNEL_DETAIL_PULL_REFRESH_DEBUG) return;
  console.log(PULL_REFRESH_LOG_PREFIX, phase, payload);
}

export function bannerTrace(phase: string, payload: Record<string, unknown>) {
  if (!CHANNEL_DETAIL_BANNER_DEBUG) return;
  console.log(BANNER_LOG_PREFIX, phase, payload);
}

function logSeenFailure(channelId: number, context: string, err: unknown) {
  if (__DEV__) {
    console.warn(`${UNREAD_LOG_PREFIX} reviewsMarkSeen failed`, context, { channelId, err });
  }
}

function logSeenOk(
  context: string,
  channelId: number,
  body: { reviewID: number; timeCreated: number },
  extra?: Record<string, unknown>,
) {
  if (!CHANNEL_DETAIL_UNREAD_DEBUG) return;
  if (CHANNEL_DETAIL_PULL_REFRESH_DEBUG && (context === 'pull-to-refresh' || context === 'pull-catchup')) return;
  console.log(`${UNREAD_LOG_PREFIX} reviewsMarkSeen ok`, context, { channelId, ...body, ...extra });
}

const MAX_UNREAD_SCROLL_INDEX_FAILURE_ATTEMPTS = 8;
const UNREAD_SCROLL_RETRY_BASE_DELAY_MS = 60;
const UNREAD_SCROLL_RETRY_MAX_DELAY_MS = 280;

/** Same cap as short-list seen transport path. */
const SHORT_REVIEW_LIST_MAX = MAX_AUTO_CONSUME_UNREAD_AFTER_INITIAL_SCROLL;

const SEEN_DEBOUNCE_MS = 250;
const SEEN_MIN_INTERVAL_MS = 900;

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
  /** Pull-to-refresh: POST seen for the current newest loaded review, await it, then refetch reviews. */
  onManualReviewsRefresh: () => Promise<void>;
  participantsCount: number;
  avatarVariant: ChannelDetailAvatarVariant;
  /** Type 2 = 18, type 1 & 3 = circle. */
  avatarBorderRadius: number | undefined;
  onOpenChannelInfo: () => void;
  unreadDisplayCount: number;
  atNewestListEdge: boolean;
  /** True while the notification-entry stabilization guard is active (unread UI suppressed). */
  entryUnreadGuardActive: boolean;
  /** «Непросмотренные отзывы»: unread, off newest edge, and not dismissed after reaching list end this visit. */
  showUnreadStripBanner: boolean;
  /** Badge count above FAB while off newest edge and unread is positive. */
  showUnreadFabBadge: boolean;
  sectionListRef: RefObject<SectionList<ReviewItem, ChannelDetailSection> | null>;
  onViewableForUnread: (viewableItems: ViewToken<ReviewItem>[]) => void;
  onUnreadListScrollBeginDrag: () => void;
  onUnreadListScroll: (e: NativeSyntheticEvent<NativeScrollEvent>) => void;
  onUnreadListMomentumEnd: (e: NativeSyntheticEvent<NativeScrollEvent>) => void;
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
  /**
   * Skip inline first-unread marker settlement on the first reviews refetch completion (mount).
   * Set false when the user pulls to refresh so the first manual completion can clear/re-anchor.
   */
  suppressFirstReviewsRefetchAnchorSettlementRef: RefObject<boolean>;
}

function channelTypeToAvatarVariant(channelType: number): ChannelDetailAvatarVariant {
  return Number(channelType) === 1 ? 'simple' : 'multi';
}

function getLatestLoadedReview(reviews: ReviewItem[]): ReviewItem | null {
  if (reviews.length === 0) return null;
  let latest = reviews[0]!;
  for (const review of reviews) {
    const reviewTime = normalizedReviewSeenSeconds(review);
    const latestTime = normalizedReviewSeenSeconds(latest);
    if (
      reviewTime > latestTime ||
      (reviewTime === latestTime && review.reviewID > latest.reviewID)
    ) {
      latest = review;
    }
  }
  return latest;
}

/** Updates list cache only; do not `invalidateQueries(['channels'])` — that prefix-matches accounts/places too. */
function patchChannelSeenInListCache(
  channelId: number,
  lastSeenReviewID: number,
  lastSeenTimeCreated: number,
  unreadCountPatch: { type: 'zero' } | { type: 'subtract'; n: number },
) {
  queryClient.setQueryData<ChannelItem[]>(queryKeys.channels.all, (prev) => {
    if (prev == null) return prev;
    return prev.map((c) => {
      if (c.id !== channelId) return c;
      const unreadCount =
        unreadCountPatch.type === 'zero'
          ? 0
          : Math.max(0, c.unreadCount - unreadCountPatch.n);
      return { ...c, lastSeenReviewID, lastSeenTimeCreated, unreadCount };
    });
  });
}

function patchChannelUnreadCountInListCache(channelId: number, unreadCount: number) {
  const normalizedUnread = Math.max(0, unreadCount);
  queryClient.setQueryData<ChannelItem[]>(queryKeys.channels.all, (prev) => {
    if (prev == null) return prev;
    let changed = false;
    const next = prev.map((c) => {
      if (c.id !== channelId) return c;
      if (
        !shouldPatchUnreadCountInChannelsCache({
          currentUnreadCount: c.unreadCount,
          nextUnreadCount: normalizedUnread,
        })
      ) {
        return c;
      }
      changed = true;
      return { ...c, unreadCount: normalizedUnread };
    });
    return changed ? next : prev;
  });
}

function isAtNewestEdgeForInvertedList(args: {
  y: number;
  maxY: number;
  layoutH: number;
  contentH: number;
  insetTop: number;
  towardNewest: boolean;
}): boolean {
  const { y, maxY, layoutH, contentH, insetTop, towardNewest } = args;
  if (layoutH >= contentH - 8 || maxY <= 8) return true;

  const iosLikeNewest = y <= AT_NEWEST_EDGE_PX + insetTop;
  if (iosLikeNewest) return true;

  // Android inverted lists can report newest-edge proximity from the opposite side.
  if (Platform.OS === 'android' && towardNewest) {
    return maxY - y <= AT_NEWEST_EDGE_PX;
  }
  return false;
}

export type ChannelDetailInitialParams = {
  avatarBorderRadius?: number;
  /** From Channels list row; keeps unread/seen working before `GET /channels` includes this id. */
  listUnreadCount?: number;
  entrySource?: ChannelDetailEntrySource;
};

export function useChannelDetailController(
  channelId: string,
  initialParams?: ChannelDetailInitialParams | null,
): ChannelDetailController {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList, 'ChannelDetail'>>();
  const channelIdKey = useMemo(() => {
    const raw = normalizeChannelIdParam(channelId);
    if (raw === 'undefined' || raw === 'null' || raw.trim() === '') return '';
    return raw;
  }, [channelId]);
  const channelIdNum = useMemo(() => {
    const n = Number(channelIdKey);
    return Number.isFinite(n) ? n : NaN;
  }, [channelIdKey]);
  const { data: channels } = useChannelsList();
  const { data: accountsData, refetch: refetchAccounts } = useChannelAccounts(channelIdNum);
  const {
    data: reviewsData,
    isLoading: reviewsLoading,
    isFetching: reviewsRefetching,
    error: reviewsError,
    status: reviewsQueryStatus,
    fetchStatus: reviewsFetchStatus,
    refetch,
  } = useReviewsByChannel(channelIdNum);

  const sectionListRef = useRef<SectionList<ReviewItem, ChannelDetailSection>>(null);
  const consumedUnreadIdsRef = useRef<Set<number>>(new Set());
  const unreadIdsRef = useRef<Set<number>>(new Set());
  const initialUnreadScrollDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const initialUnreadScrollCompleteTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  /** One alignment pass per focus session + channel; avoids repeated jumps from retries and effect re-runs. */
  const initialUnreadScrollFinishedRef = useRef(false);
  const initialUnreadScrollConsumedRef = useRef(false);
  const lastFirstUnreadTargetRef = useRef<{ sectionIndex: number; itemIndex: number } | null>(null);
  /** Same scroll cell + pending debounce → skip duplicate scheduling (effect re-runs when resolved target reference changes). */
  const lastInitialScrollScheduleKeyRef = useRef<string | null>(null);
  const lastServerUnreadForScrollRef = useRef(0);
  const scrollSessionRef = useRef(0);
  const lastOffsetYRef = useRef<number | null>(null);
  const towardNewestRef = useRef(false);
  const hasUserScrolledRef = useRef(false);
  const programmaticScrollRef = useRef(false);
  /** `to-first-unread` scroll must not trigger newest-edge finalize (geometry often still reads “at newest” mid-jump). */
  const programmaticScrollIntentRef = useRef<'to-first-unread' | 'to-newest' | null>(null);
  const unreadDisplayCountRef = useRef(0);
  const effectiveUnreadTotalRef = useRef(0);
  const unreadScrollIndexFailAttemptsRef = useRef(0);
  const reviewsLengthRef = useRef(0);
  const seenDebounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const seenThrottleWaitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const seenMergeBestRef = useRef<ReviewItem | null>(null);
  const seenMergeCountRef = useRef(0);
  const lastSeenNetworkAtRef = useRef(0);
  const shortListSeenSentRef = useRef(false);
  const shortListSeenBestRef = useRef<ReviewItem | null>(null);
  const flushMergedSeenRef = useRef(() => {});
  const unreadBaselineSignatureRef = useRef<string | null>(null);
  const unreadBadgeInitializedRef = useRef(false);
  const unreadLastEmittedRef = useRef<number | null>(null);
  const channelsListHydrateAttemptedRef = useRef(false);
  const strictUnreadTotalRef = useRef(0);
  const unreadReconcileSourceRef = useRef<'server' | 'strict' | 'reconciled'>('server');
  const unreadMismatchLogKeyRef = useRef<string | null>(null);
  const latestSeenCursorRef = useRef<{ reviewID: number; timeCreated: number } | null>(null);
  const lowTailFinalizationInFlightRef = useRef(false);
  const lowTailFinalizationArmedRef = useRef(true);
  const notificationEntrySeenProgressRef = useRef(false);
  /**
   * Set when the user has consumed all visible unread reviews (via finalization or marking the last
   * review consumed). Guards the baseline reconciler from bouncing `unreadDisplayCount` from 0 back
   * to a stale positive value when the seen cursor update triggers a new baseline.
   */
  const allConsumedRef = useRef(false);
  const suppressFirstReviewsRefetchAnchorSettlementRef = useRef(true);

  const refetchAccountsRef = useRef(refetchAccounts);
  useEffect(() => {
    refetchAccountsRef.current = refetchAccounts;
  }, [refetchAccounts]);

  const [unreadDisplayCount, setUnreadDisplayCount] = useState(0);
  const [atNewestListEdge, setAtNewestListEdge] = useState(true);
  const [unreadStripDismissedAfterNewest, setUnreadStripDismissedAfterNewest] = useState(false);
  const [entryUnreadGuardActive, setEntryUnreadGuardActive] = useState(false);
  const [routeUnreadHintEnabled, setRouteUnreadHintEnabled] = useState(true);
  const notificationEntryGuardEnabled = useMemo(
    () => shouldUseNotificationEntryGuard({ entrySource: initialParams?.entrySource }),
    [initialParams?.entrySource],
  );

  useFocusEffect(
    useCallback(() => {
      refetchAccountsRef.current();
    }, []),
  );

  const channelFromList = useMemo(() => {
    if (!channels || !channelIdKey) return null;
    return channels.find((c) => String(c.id) === channelIdKey) ?? null;
  }, [channels, channelIdKey]);

  const channel = useMemo((): ChannelItem | null => {
    if (channelFromList) {
      return mergeRouteUnreadHint(
        channelFromList,
        initialParams?.listUnreadCount,
        routeUnreadHintEnabled,
      );
    }
    const hint = initialParams?.listUnreadCount;
    if (
      hint != null &&
      hint > 0 &&
      Number.isFinite(channelIdNum) &&
      channelIdNum > 0
    ) {
      return provisionalChannelForUnreadListHint(channelIdNum, hint);
    }
    return null;
  }, [channelFromList, channelIdNum, initialParams?.listUnreadCount, routeUnreadHintEnabled]);
  const hasChannel = channel != null;

  useEffect(() => {
    channelsListHydrateAttemptedRef.current = false;
    setRouteUnreadHintEnabled(true);
  }, [channelIdKey]);

  // Disable route hint once the cache row confirms the unread count (≥ hint), so hint removal
  // never causes a visible count drop. Fires whenever channelFromList.unreadCount updates.
  useEffect(() => {
    if (!routeUnreadHintEnabled) return;
    const hint = initialParams?.listUnreadCount ?? 0;
    if (hint <= 0) { setRouteUnreadHintEnabled(false); return; }
    if (channelFromList == null) return; // provisional: wait for real row
    if (channelFromList.unreadCount >= hint) { setRouteUnreadHintEnabled(false); }
  }, [routeUnreadHintEnabled, channelFromList?.unreadCount, initialParams?.listUnreadCount]);

  useEffect(() => {
    if (!channelIdKey || channelIdNum <= 0) return;
    if (channels === undefined || reviewsData == null) return;
    if (channelsListHydrateAttemptedRef.current) return;
    const shouldHydrate = shouldRefetchChannelsForUnreadHydration({
      channelFromList,
      listUnreadCount: initialParams?.listUnreadCount,
      reviewsLoaded: reviewsData.length > 0,
    });
    if (!shouldHydrate) return;
    channelsListHydrateAttemptedRef.current = true;
    void queryClient.fetchQuery({
      queryKey: queryKeys.channels.all,
      queryFn: channelsList,
    });
  }, [channelIdKey, channelIdNum, channels, channelFromList, initialParams?.listUnreadCount, reviewsData]);

  const reviews = useMemo(() => {
    if (!reviewsData) return [];
    return [...reviewsData].reverse();
  }, [reviewsData]);

  const effectiveUnreadTotal = useMemo(() => {
    if (!channel) {
      unreadIdsRef.current = new Set();
      strictUnreadTotalRef.current = 0;
      unreadReconcileSourceRef.current = 'server';
      return 0;
    }
    const localUnread = collectUnreadRowsForChannel(channel, reviews);
    const strictUnreadTotal = countStrictUnreadRows(channel, reviews);
    strictUnreadTotalRef.current = strictUnreadTotal;
    unreadIdsRef.current = new Set(localUnread.map((r) => r.reviewID));
    const reconciled = reconcileCanonicalUnreadCount({
      serverUnreadCount: channel.unreadCount,
      strictUnreadCount: strictUnreadTotal,
      fallbackUnreadCount: Math.min(channel.unreadCount, localUnread.length),
    });
    unreadReconcileSourceRef.current = reconciled.source;
    return reconciled.canonicalUnreadCount;
  }, [channel, reviews]);

  useEffect(() => {
    if (!channelFromList || !Number.isFinite(channelIdNum) || channelIdNum <= 0) return;
    if (effectiveUnreadTotal <= channelFromList.unreadCount) return;

    const strictUnread = strictUnreadTotalRef.current;
    const source = unreadReconcileSourceRef.current;
    queryClient.setQueryData<ChannelItem[]>(queryKeys.channels.all, (prev) => {
      if (prev == null) return prev;
      let changed = false;
      const next = prev.map((item) => {
        if (item.id !== channelIdNum) return item;
        if (
          !shouldPatchUnreadCountInChannelsCache({
            currentUnreadCount: item.unreadCount,
            nextUnreadCount: effectiveUnreadTotal,
          })
        ) {
          return item;
        }
        changed = true;
        return { ...item, unreadCount: effectiveUnreadTotal };
      });
      return changed ? next : prev;
    });

    if (__DEV__) {
      const logKey = `${channelIdNum}:${channelFromList.unreadCount}->${effectiveUnreadTotal}:${strictUnread}:${source}`;
      if (unreadMismatchLogKeyRef.current !== logKey) {
        unreadMismatchLogKeyRef.current = logKey;
        console.log(`${UNREAD_LOG_PREFIX} unread mismatch reconciled`, {
          channelId: channelIdNum,
          listUnreadCount: channelFromList.unreadCount,
          detailStrictUnreadCount: strictUnread,
          canonicalUnreadCount: effectiveUnreadTotal,
          source,
          syncEvent: 'detail-baseline-reconcile',
        });
      }
    }
  }, [channelFromList, channelIdNum, effectiveUnreadTotal]);

  useEffect(() => {
    effectiveUnreadTotalRef.current = effectiveUnreadTotal;
  }, [effectiveUnreadTotal]);

  useEffect(() => {
    reviewsLengthRef.current = reviews.length;
  }, [reviews.length]);

  const cancelPendingSeenMerge = useCallback(() => {
    if (seenDebounceTimerRef.current != null) {
      clearTimeout(seenDebounceTimerRef.current);
      seenDebounceTimerRef.current = null;
    }
    if (seenThrottleWaitTimerRef.current != null) {
      clearTimeout(seenThrottleWaitTimerRef.current);
      seenThrottleWaitTimerRef.current = null;
    }
    seenMergeBestRef.current = null;
    seenMergeCountRef.current = 0;
  }, []);

  const flushMergedSeen = useCallback(() => {
    const best = seenMergeBestRef.current;
    const n = seenMergeCountRef.current;
    if (best == null || n <= 0) return;

    const now = Date.now();
    const since = now - lastSeenNetworkAtRef.current;
    if (lastSeenNetworkAtRef.current > 0 && since < SEEN_MIN_INTERVAL_MS) {
      seenThrottleWaitTimerRef.current = setTimeout(() => {
        seenThrottleWaitTimerRef.current = null;
        flushMergedSeenRef.current();
      }, SEEN_MIN_INTERVAL_MS - since);
      return;
    }

    seenMergeBestRef.current = null;
    seenMergeCountRef.current = 0;

    lastSeenNetworkAtRef.current = Date.now();
    const timeCreated = normalizedReviewSeenSeconds(best);
    latestSeenCursorRef.current = { reviewID: best.reviewID, timeCreated };
    void reviewsMarkSeen(channelIdNum, { reviewID: best.reviewID, timeCreated })
      .then(() => {
        logSeenOk('merge', channelIdNum, { reviewID: best.reviewID, timeCreated }, { mergedN: n });
        patchChannelSeenInListCache(channelIdNum, best.reviewID, timeCreated, { type: 'subtract', n });
      })
      .catch((err) => logSeenFailure(channelIdNum, 'merge', err));
  }, [channelIdNum]);

  flushMergedSeenRef.current = flushMergedSeen;

  const scheduleMergedSeen = useCallback(
    (review: ReviewItem) => {
      seenMergeCountRef.current += 1;
      if (!seenMergeBestRef.current || review.reviewID > seenMergeBestRef.current.reviewID) {
        seenMergeBestRef.current = review;
      }
      if (seenDebounceTimerRef.current != null) {
        clearTimeout(seenDebounceTimerRef.current);
      }
      seenDebounceTimerRef.current = setTimeout(() => {
        seenDebounceTimerRef.current = null;
        flushMergedSeenRef.current();
      }, SEEN_DEBOUNCE_MS);
    },
    [],
  );

  useFocusEffect(
    useCallback(() => {
      scrollSessionRef.current += 1;
      unreadScrollIndexFailAttemptsRef.current = 0;
      initialUnreadScrollFinishedRef.current = false;
      initialUnreadScrollConsumedRef.current = false;
      lastInitialScrollScheduleKeyRef.current = null;
      if (initialUnreadScrollCompleteTimeoutRef.current != null) {
        clearTimeout(initialUnreadScrollCompleteTimeoutRef.current);
        initialUnreadScrollCompleteTimeoutRef.current = null;
      }
      lastOffsetYRef.current = null;
      towardNewestRef.current = false;
      hasUserScrolledRef.current = false;
      programmaticScrollRef.current = false;
      programmaticScrollIntentRef.current = null;
      cancelPendingSeenMerge();
      shortListSeenSentRef.current = false;
      shortListSeenBestRef.current = null;
      lowTailFinalizationInFlightRef.current = false;
      lowTailFinalizationArmedRef.current = true;
      notificationEntrySeenProgressRef.current = false;
      allConsumedRef.current = false;
      setUnreadStripDismissedAfterNewest(false);
      return () => {
        if (Platform.OS !== 'android' || !Number.isFinite(channelIdNum) || channelIdNum <= 0) return;
        patchChannelUnreadCountInListCache(channelIdNum, unreadDisplayCountRef.current);
      };
    }, [cancelPendingSeenMerge, channelIdNum]),
  );

  // New screen session: drop local consumed state and badge.
  useEffect(() => {
    consumedUnreadIdsRef.current.clear();
    unreadBaselineSignatureRef.current = null;
    unreadBadgeInitializedRef.current = false;
    unreadLastEmittedRef.current = null;
    notificationEntrySeenProgressRef.current = false;
    allConsumedRef.current = false;
    setUnreadDisplayCount(0);
  }, [channelId]);

  // Re-sync only when semantic unread baseline changes.
  useEffect(() => {
    const signature = buildUnreadBaselineSignature({
      channelId: channelIdKey,
      serverUnreadCount: channel?.unreadCount ?? -1,
      lastSeenReviewID: channel?.lastSeenReviewID ?? -1,
      lastSeenTimeCreated: channel?.lastSeenTimeCreated ?? -1,
      effectiveUnreadTotal,
    });
    if (unreadBaselineSignatureRef.current === signature) return;

    unreadBaselineSignatureRef.current = signature;
    // Capture consumed IDs before clearing so the callback can detect genuinely new reviews.
    const consumedSnapshotForBounceGuard = allConsumedRef.current
      ? new Set(consumedUnreadIdsRef.current)
      : null;
    consumedUnreadIdsRef.current.clear();
    lowTailFinalizationArmedRef.current = true;
    lowTailFinalizationInFlightRef.current = false;
    const channelIsConfirmed = channelFromList !== null;
    let shouldDisableRouteUnreadHint = false;
    setUnreadDisplayCount((prev) => {
      // Prevent bounce from 0 back to a stale positive count after the user consumed all unread.
      // Only skip the prevention if genuinely new reviews (IDs not in the consumed snapshot) arrived.
      if (consumedSnapshotForBounceGuard != null && prev <= 0 && effectiveUnreadTotal > 0) {
        const hasNewUnread = [...unreadIdsRef.current].some(
          (id) => !consumedSnapshotForBounceGuard.has(id),
        );
        if (!hasNewUnread) return 0;
        allConsumedRef.current = false;
      }
      const holdPositiveUnread = shouldHoldPositiveUnreadDuringNotificationEntry({
        guardActive: entryUnreadGuardActive,
        prevDisplayCount: prev,
        nextEffectiveUnread: effectiveUnreadTotal,
        channelIsConfirmed,
      });
      const reconciledEffectiveUnread = holdPositiveUnread ? prev : effectiveUnreadTotal;
      const next = reconcileUnreadDisplayCountOnBaselineChange({
        isInitialized: unreadBadgeInitializedRef.current,
        prevCount: prev,
        effectiveUnreadTotal: reconciledEffectiveUnread,
        hasSemanticBaseline: hasChannel,
      });
      if (hasChannel && !unreadBadgeInitializedRef.current) {
        unreadBadgeInitializedRef.current = true;
        // Disable hint immediately only when it is not actively inflating the count above cache.
        const hint = initialParams?.listUnreadCount ?? 0;
        if (hint <= 0 || (channelFromList != null && channelFromList.unreadCount >= hint)) {
          shouldDisableRouteUnreadHint = true;
        }
      }
      return next;
    });
    if (shouldDisableRouteUnreadHint && routeUnreadHintEnabled) {
      setRouteUnreadHintEnabled(false);
    }
  }, [
    channelIdKey,
    channel?.lastSeenReviewID,
    channel?.lastSeenTimeCreated,
    channel?.unreadCount,
    hasChannel,
    effectiveUnreadTotal,
    entryUnreadGuardActive,
    routeUnreadHintEnabled,
  ]);

  useEffect(() => {
    const prev = unreadLastEmittedRef.current;
    const cap = effectiveUnreadTotalRef.current;

    if (unreadDisplayCount > cap) {
      setUnreadDisplayCount(cap);
      return;
    }

    if (prev != null && prev > 0 && unreadDisplayCount > prev) {
      if (unreadDisplayCount <= cap) {
        unreadLastEmittedRef.current = unreadDisplayCount;
        unreadDisplayCountRef.current = unreadDisplayCount;
        if (unreadDisplayCount === 0) {
          setUnreadStripDismissedAfterNewest(false);
        }
        return;
      }
      setUnreadDisplayCount(prev);
      return;
    }
    unreadLastEmittedRef.current = unreadDisplayCount;
    unreadDisplayCountRef.current = unreadDisplayCount;
    if (unreadDisplayCount === 0) {
      setUnreadStripDismissedAfterNewest(false);
    }
  }, [unreadDisplayCount]);

  useEffect(() => {
    setEntryUnreadGuardActive(notificationEntryGuardEnabled);
  }, [notificationEntryGuardEnabled, channelId]);

  useEffect(() => {
    if (!entryUnreadGuardActive) return;
    if (
      !shouldReleaseNotificationUnreadGuard({
        guardActive: entryUnreadGuardActive,
        hasChannel,
        hasReviewsData: reviewsData !== undefined,
        unreadBaselineInitialized: unreadBadgeInitializedRef.current,
        hasUnreadEmission: unreadLastEmittedRef.current != null,
        effectiveUnreadTotal,
        displayMatchesEffective: unreadDisplayCountRef.current === effectiveUnreadTotal,
        channelIsConfirmed: channelFromList !== null,
      })
    ) {
      return;
    }
    setEntryUnreadGuardActive(false);
  }, [hasChannel, channelFromList, entryUnreadGuardActive, reviewsData, unreadDisplayCount, effectiveUnreadTotal]);

  useEffect(() => {
    if (
      !shouldPublishAndroidUnreadToChannelsCache({
        platform: Platform.OS === 'android' ? 'android' : 'ios',
        entryUnreadGuardActive,
        routeUnreadHintEnabled,
      })
    ) {
      return;
    }
    if (!atNewestListEdge) return;
    if (!Number.isFinite(channelIdNum) || channelIdNum <= 0) return;
    patchChannelUnreadCountInListCache(channelIdNum, unreadDisplayCount);
  }, [
    channelIdNum,
    unreadDisplayCount,
    entryUnreadGuardActive,
    routeUnreadHintEnabled,
    atNewestListEdge,
  ]);

  useEffect(() => {
    hasUserScrolledRef.current = false;
    lastOffsetYRef.current = null;
    programmaticScrollRef.current = false;
    programmaticScrollIntentRef.current = null;
    setAtNewestListEdge(true);
    setUnreadStripDismissedAfterNewest(false);
    unreadScrollIndexFailAttemptsRef.current = 0;
    initialUnreadScrollFinishedRef.current = false;
    initialUnreadScrollConsumedRef.current = false;
    lastInitialScrollScheduleKeyRef.current = null;
    cancelPendingSeenMerge();
    shortListSeenSentRef.current = false;
    shortListSeenBestRef.current = null;
    unreadBaselineSignatureRef.current = null;
    suppressFirstReviewsRefetchAnchorSettlementRef.current = true;
    if (initialUnreadScrollCompleteTimeoutRef.current != null) {
      clearTimeout(initialUnreadScrollCompleteTimeoutRef.current);
      initialUnreadScrollCompleteTimeoutRef.current = null;
    }
  }, [channelId, cancelPendingSeenMerge]);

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
    navigation.navigate('ChannelInfo', { channelId: channelIdKey });
  }, [navigation, channelIdKey]);

  const triggerLowTailFinalization = useCallback(
    (review: ReviewItem, nextUnread: number) => {
      if (!ENABLE_SEEN_UPDATES) return;
      if (lowTailFinalizationInFlightRef.current) return;
      if (!lowTailFinalizationArmedRef.current) return;
      if (!Number.isFinite(channelIdNum) || channelIdNum <= 0) return;

      lowTailFinalizationArmedRef.current = false;
      lowTailFinalizationInFlightRef.current = true;
      cancelPendingSeenMerge();

      const transportBest = shortListSeenBestRef.current ?? seenMergeBestRef.current;
      const bestCandidate = transportBest
        ? {
            reviewID: transportBest.reviewID,
            timeCreated: normalizedReviewSeenSeconds(transportBest),
          }
        : latestSeenCursorRef.current ?? {
            reviewID: review.reviewID,
            timeCreated: normalizedReviewSeenSeconds(review),
          };

      void reviewsMarkSeen(channelIdNum, {
        reviewID: bestCandidate.reviewID,
        timeCreated: bestCandidate.timeCreated,
      })
        .then(() => {
          logSeenOk('low-tail-finalization', channelIdNum, bestCandidate, {
            threshold: LOW_TAIL_UNREAD_FINALIZATION_THRESHOLD,
            nextUnread,
          });
          patchChannelSeenInListCache(
            channelIdNum,
            bestCandidate.reviewID,
            bestCandidate.timeCreated,
            nextUnread <= 0 ? { type: 'zero' } : { type: 'subtract', n: 1 },
          );
          void queryClient.fetchQuery({
            queryKey: queryKeys.channels.all,
            queryFn: channelsList,
          });
        })
        .catch((err) => {
          logSeenFailure(channelIdNum, 'low-tail-finalization', err);
          lowTailFinalizationArmedRef.current = true;
        })
        .finally(() => {
          lowTailFinalizationInFlightRef.current = false;
        });
    },
    [cancelPendingSeenMerge, channelIdNum],
  );

  const markUnreadRowConsumed = useCallback(
    (review: ReviewItem) => {
      if (!ENABLE_SEEN_UPDATES) return;
      if (!channel) return;
      const isUnreadByCursor = unreadIdsRef.current.has(review.reviewID);
      if (unreadDisplayCountRef.current <= 0) return;
      if (!isUnreadByCursor) return;
      if (consumedUnreadIdsRef.current.has(review.reviewID)) return;
      const prevUnread = unreadDisplayCountRef.current;
      const nextUnread = Math.max(0, prevUnread - 1);
      if (nextUnread < prevUnread) {
        notificationEntrySeenProgressRef.current = true;
        if (nextUnread === 0) {
          allConsumedRef.current = true;
        }
      }
      consumedUnreadIdsRef.current.add(review.reviewID);
      setUnreadDisplayCount(nextUnread);
      latestSeenCursorRef.current = {
        reviewID: review.reviewID,
        timeCreated: normalizedReviewSeenSeconds(review),
      };

      if (reviewsLengthRef.current <= SHORT_REVIEW_LIST_MAX) {
        const best = shortListSeenBestRef.current;
        if (!best || review.reviewID > best.reviewID) {
          shortListSeenBestRef.current = review;
        }
        if (prevUnread <= 1 && !shortListSeenSentRef.current) {
          shortListSeenSentRef.current = true;
          const finalBest = shortListSeenBestRef.current ?? review;
          const send = () => {
            lastSeenNetworkAtRef.current = Date.now();
            const timeCreated = normalizedReviewSeenSeconds(finalBest);
            latestSeenCursorRef.current = {
              reviewID: finalBest.reviewID,
              timeCreated,
            };
            void reviewsMarkSeen(channelIdNum, { reviewID: finalBest.reviewID, timeCreated })
              .then(() => {
                logSeenOk('short-list', channelIdNum, {
                  reviewID: finalBest.reviewID,
                  timeCreated,
                });
                patchChannelSeenInListCache(channelIdNum, finalBest.reviewID, timeCreated, { type: 'zero' });
              })
              .catch((err) => logSeenFailure(channelIdNum, 'short-list', err));
          };
          const now = Date.now();
          const since = now - lastSeenNetworkAtRef.current;
          if (lastSeenNetworkAtRef.current > 0 && since < SEEN_MIN_INTERVAL_MS) {
            seenThrottleWaitTimerRef.current = setTimeout(() => {
              seenThrottleWaitTimerRef.current = null;
              send();
            }, SEEN_MIN_INTERVAL_MS - since);
          } else {
            send();
          }
        }
      } else {
        scheduleMergedSeen(review);
      }

      if (
        shouldTriggerLowTailFinalization({
          prevUnread,
          nextUnread,
          threshold: LOW_TAIL_UNREAD_FINALIZATION_THRESHOLD,
        })
      ) {
        triggerLowTailFinalization(review, nextUnread);
      }
    },
    [channel, channelIdNum, scheduleMergedSeen, triggerLowTailFinalization],
  );

  const finalizeUnreadAtNewestEdge = useCallback(() => {
    if (!ENABLE_SEEN_UPDATES) return;
    if (unreadDisplayCountRef.current <= 0) return;
    const newest = getLatestLoadedReview(reviews);
    if (channel == null || newest == null) return;
    consumedUnreadIdsRef.current = new Set(unreadIdsRef.current);
    notificationEntrySeenProgressRef.current = true;
    allConsumedRef.current = true;
    setUnreadDisplayCount(0);
    cancelPendingSeenMerge();

    const timeCreated = normalizedReviewSeenSeconds(newest);
    const send = () => {
      lastSeenNetworkAtRef.current = Date.now();
      latestSeenCursorRef.current = { reviewID: newest.reviewID, timeCreated };
      void reviewsMarkSeen(channelIdNum, {
        reviewID: newest.reviewID,
        timeCreated,
      })
        .then(() => {
          logSeenOk('finalize-newest-edge', channelIdNum, { reviewID: newest.reviewID, timeCreated });
          patchChannelSeenInListCache(channelIdNum, newest.reviewID, timeCreated, { type: 'zero' });
        })
        .catch((err) => logSeenFailure(channelIdNum, 'finalize-newest-edge', err));
    };
    const now = Date.now();
    const since = now - lastSeenNetworkAtRef.current;
    if (lastSeenNetworkAtRef.current > 0 && since < SEEN_MIN_INTERVAL_MS) {
      seenThrottleWaitTimerRef.current = setTimeout(() => {
        seenThrottleWaitTimerRef.current = null;
        send();
      }, SEEN_MIN_INTERVAL_MS - since);
    } else {
      send();
    }
  }, [cancelPendingSeenMerge, channel, channelIdNum, reviews]);

  const onViewableForUnread = useCallback((viewableItems: ViewToken<ReviewItem>[]) => {
      const newestId = getLatestLoadedReview(reviews)?.reviewID;
      const newestVisible =
        newestId != null &&
        viewableItems.some((t) => t.isViewable && t.item != null && t.item.reviewID === newestId);
      if (newestVisible && hasUserScrolledRef.current && unreadDisplayCountRef.current > 0) {
        setAtNewestListEdge(true);
        setUnreadStripDismissedAfterNewest(true);
        finalizeUnreadAtNewestEdge();
      }

      if (!initialUnreadScrollFinishedRef.current) return;
      if (programmaticScrollRef.current) return;
      const candidate = getFirstVisibleUnread(
        viewableItems,
        consumedUnreadIdsRef.current,
        unreadIdsRef.current,
      );
      if (candidate == null) return;
      const smallBatchAutoConsumeAllowed = canAutoConsumeUnreadWithoutDirectionalScroll({
        effectiveUnreadTotal: effectiveUnreadTotalRef.current,
        localUnreadIdsSize: unreadIdsRef.current.size,
      });
      if (!smallBatchAutoConsumeAllowed && (!hasUserScrolledRef.current || !towardNewestRef.current)) return;
      markUnreadRowConsumed(candidate);

    }, [finalizeUnreadAtNewestEdge, markUnreadRowConsumed, reviews]);

  const onUnreadListScroll = useCallback((e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset, contentSize, layoutMeasurement, contentInset } = e.nativeEvent;
    const y = contentOffset.y;
    const layoutH = layoutMeasurement.height;
    const contentH = contentSize.height;
    const maxY = Math.max(0, contentH - layoutH);
    const insetTop = contentInset?.top ?? 0;
    const nextAtNewest = isAtNewestEdgeForInvertedList({
      y,
      maxY,
      layoutH,
      contentH,
      insetTop,
      towardNewest: towardNewestRef.current,
    });

    if (programmaticScrollRef.current) {
      programmaticScrollRef.current = false;
      const intent = programmaticScrollIntentRef.current;
      programmaticScrollIntentRef.current = null;
      lastOffsetYRef.current = y;
      if (intent === 'to-first-unread') {
        setAtNewestListEdge(false);
      } else {
        setAtNewestListEdge(nextAtNewest);
        if (
          shouldFinalizeUnreadAtNewestEdge({
            atNewest: nextAtNewest,
            unreadDisplayCount: unreadDisplayCountRef.current,
            hasUserScrolled: hasUserScrolledRef.current,
          })
        ) {
          setUnreadStripDismissedAfterNewest(true);
          finalizeUnreadAtNewestEdge();
        }
      }
      return;
    }

    if (lastOffsetYRef.current != null) {
      const dy = y - lastOffsetYRef.current;
      if (Math.abs(dy) > 0.5) {
        // Count directional intent only after a real user gesture starts.
        if (hasUserScrolledRef.current) {
          // Finger “down” / reading new → offset decreases here; matches product expectation (not dy > 0).
          towardNewestRef.current = dy < 0;
        }
      }
    }
    lastOffsetYRef.current = y;

    const keepOffNewest = shouldKeepUnreadAnchorOffNewestUntilUserScroll({
      hasUserScrolled: hasUserScrolledRef.current,
      hasUnreadAnchor: lastFirstUnreadTargetRef.current != null,
      unreadDisplayCount: unreadDisplayCountRef.current,
    });
    setAtNewestListEdge(keepOffNewest ? false : nextAtNewest);
    if (
      shouldFinalizeUnreadAtNewestEdge({
        atNewest: keepOffNewest ? false : nextAtNewest,
        unreadDisplayCount: unreadDisplayCountRef.current,
        hasUserScrolled: hasUserScrolledRef.current,
      })
    ) {
      setUnreadStripDismissedAfterNewest(true);
      finalizeUnreadAtNewestEdge();
    }
  }, [finalizeUnreadAtNewestEdge]);

  const onUnreadListMomentumEnd = useCallback((e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset, contentSize, layoutMeasurement, contentInset } = e.nativeEvent;
    const y = contentOffset.y;
    const layoutH = layoutMeasurement.height;
    const contentH = contentSize.height;
    const maxY = Math.max(0, contentH - layoutH);
    const insetTop = contentInset?.top ?? 0;
    const atNewest = isAtNewestEdgeForInvertedList({
      y,
      maxY,
      layoutH,
      contentH,
      insetTop,
      towardNewest: towardNewestRef.current,
    });
    const keepOffNewest = shouldKeepUnreadAnchorOffNewestUntilUserScroll({
      hasUserScrolled: hasUserScrolledRef.current,
      hasUnreadAnchor: lastFirstUnreadTargetRef.current != null,
      unreadDisplayCount: unreadDisplayCountRef.current,
    });
    const effectiveAtNewest = keepOffNewest ? false : atNewest;
    setAtNewestListEdge(effectiveAtNewest);
    if (
      shouldFinalizeUnreadAtNewestEdge({
        atNewest: effectiveAtNewest,
        unreadDisplayCount: unreadDisplayCountRef.current,
        hasUserScrolled: hasUserScrolledRef.current,
      })
    ) {
      setUnreadStripDismissedAfterNewest(true);
      finalizeUnreadAtNewestEdge();
    }
  }, [finalizeUnreadAtNewestEdge]);

  const onUnreadListScrollBeginDrag = useCallback(() => {
    if (!hasUserScrolledRef.current) {
      hasUserScrolledRef.current = true;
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
      programmaticScrollIntentRef.current = 'to-first-unread';
      try {
        list.scrollToLocation({
          sectionIndex: t.sectionIndex,
          itemIndex: t.itemIndex,
          animated: false,
          viewPosition: FIRST_UNREAD_SCROLL_VIEW_POSITION,
          viewOffset: CHANNEL_DETAIL_UNREAD_BANNER_OFFSET + FIRST_UNREAD_SCROLL_EDGE_OFFSET,
        });
        list.recordInteraction?.();
      } catch {
        /* ignore */
      }
    },
    [],
  );

  const queueSeenForLoadedNewestReview = useCallback(
    (logContext: string, newest: ReviewItem) => {
      if (!ENABLE_SEEN_UPDATES) return;
      cancelPendingSeenMerge();
      const timeCreated = normalizedReviewSeenSeconds(newest);
      const send = () => {
        lastSeenNetworkAtRef.current = Date.now();
        latestSeenCursorRef.current = { reviewID: newest.reviewID, timeCreated };
        void reviewsMarkSeen(channelIdNum, {
          reviewID: newest.reviewID,
          timeCreated,
        })
          .then(() => {
            logSeenOk(logContext, channelIdNum, { reviewID: newest.reviewID, timeCreated });
            patchChannelSeenInListCache(channelIdNum, newest.reviewID, timeCreated, { type: 'zero' });
            setRouteUnreadHintEnabled(false);
          })
          .catch((err) => logSeenFailure(channelIdNum, logContext, err));
      };
      const now = Date.now();
      const since = now - lastSeenNetworkAtRef.current;
      if (lastSeenNetworkAtRef.current > 0 && since < SEEN_MIN_INTERVAL_MS) {
        seenThrottleWaitTimerRef.current = setTimeout(() => {
          seenThrottleWaitTimerRef.current = null;
          send();
        }, SEEN_MIN_INTERVAL_MS - since);
      } else {
        send();
      }
    },
    [cancelPendingSeenMerge, channelIdNum],
  );

  const awaitThrottledSeenZeroForPullRefresh = useCallback(
    async (
      newest: ReviewItem,
      seenContext: 'pull-to-refresh' | 'pull-catchup' = 'pull-to-refresh',
    ) => {
      if (!ENABLE_SEEN_UPDATES) return;
      cancelPendingSeenMerge();
      const timeCreated = normalizedReviewSeenSeconds(newest);
      const now = Date.now();
      const since = now - lastSeenNetworkAtRef.current;
      if (lastSeenNetworkAtRef.current > 0 && since < SEEN_MIN_INTERVAL_MS) {
        await new Promise<void>((resolve) => {
          seenThrottleWaitTimerRef.current = setTimeout(() => {
            seenThrottleWaitTimerRef.current = null;
            resolve();
          }, SEEN_MIN_INTERVAL_MS - since);
        });
      }
      lastSeenNetworkAtRef.current = Date.now();
      latestSeenCursorRef.current = { reviewID: newest.reviewID, timeCreated };
      try {
        await reviewsMarkSeen(channelIdNum, { reviewID: newest.reviewID, timeCreated });
        logSeenOk(seenContext, channelIdNum, { reviewID: newest.reviewID, timeCreated });
        patchChannelSeenInListCache(channelIdNum, newest.reviewID, timeCreated, { type: 'zero' });
        setRouteUnreadHintEnabled(false);
      } catch (err) {
        logSeenFailure(channelIdNum, seenContext, err);
      }
    },
    [cancelPendingSeenMerge, channelIdNum],
  );

  const onManualReviewsRefresh = useCallback(async () => {
    suppressFirstReviewsRefetchAnchorSettlementRef.current = false;
    const newestBefore = getLatestLoadedReview(reviews);
    pullRefreshTrace('start', {
      channelId: channelIdNum,
      reviewsLen: reviews.length,
      newestBeforeId: newestBefore?.reviewID ?? null,
      hookChannel: channel
        ? {
            unreadCount: channel.unreadCount,
            lastSeenReviewID: channel.lastSeenReviewID,
            lastSeenTimeCreated: channel.lastSeenTimeCreated,
          }
        : null,
    });
    if (channel != null && newestBefore != null) {
      await awaitThrottledSeenZeroForPullRefresh(newestBefore, 'pull-to-refresh');
      const rowsAfterSeen = queryClient.getQueryData<ChannelItem[]>(queryKeys.channels.all);
      const chAfterSeen = rowsAfterSeen?.find((c) => c.id === channelIdNum);
      pullRefreshTrace('afterFirstSeen', {
        latestSeenCursorRef: latestSeenCursorRef.current,
        cacheRow: chAfterSeen
          ? {
              unreadCount: chAfterSeen.unreadCount,
              lastSeenReviewID: chAfterSeen.lastSeenReviewID,
              lastSeenTimeCreated: chAfterSeen.lastSeenTimeCreated,
            }
          : null,
      });
    }
    try {
      const res = await refetch();
      pullRefreshTrace('refetchSettled', {
        isSuccess: res.isSuccess,
        status: res.status,
        fetchStatus: res.fetchStatus,
        error: res.error?.message ?? null,
        dataLen: res.data?.length ?? null,
      });
      if (!res.isSuccess) return;
      await Promise.resolve();
      const raw =
        queryClient.getQueryData<ReviewItem[]>(queryKeys.reviews(channelIdNum)) ?? res.data ?? [];
      const reviewList = [...raw].reverse();
      const channelRows = queryClient.getQueryData<ChannelItem[]>(queryKeys.channels.all);
      const chRow = channelRows?.find((c) => c.id === channelIdNum) ?? null;
      const maxRawId =
        raw.length === 0 ? null : raw.reduce((m, r) => (r.reviewID > m ? r.reviewID : m), raw[0]!.reviewID);
      const strict = chRow != null ? countStrictUnreadRows(chRow, reviewList) : -1;
      const tail = getLatestLoadedReview(reviewList);
      pullRefreshTrace('postRefetchCacheRead', {
        rawLen: raw.length,
        maxReviewIdInRaw: maxRawId,
        reviewListLen: reviewList.length,
        tailId: tail?.reviewID ?? null,
        newestBeforeId: newestBefore?.reviewID ?? null,
        chRow: chRow
          ? {
              unreadCount: chRow.unreadCount,
              lastSeenReviewID: chRow.lastSeenReviewID,
              lastSeenTimeCreated: chRow.lastSeenTimeCreated,
            }
          : null,
        strictUnreadCount: strict,
        reconcileSource: unreadReconcileSourceRef.current,
        effectiveUnreadTotalRef: effectiveUnreadTotalRef.current,
      });
      if (chRow != null) {
        if (strict > 0 && channel != null) {
          if (tail != null) {
            pullRefreshTrace('catchUpSeenScheduled', { tailId: tail.reviewID, strict });
            await awaitThrottledSeenZeroForPullRefresh(tail, 'pull-catchup');
            const rowsFinal = queryClient.getQueryData<ChannelItem[]>(queryKeys.channels.all);
            const chFinal = rowsFinal?.find((c) => c.id === channelIdNum);
            const rawFinal =
              queryClient.getQueryData<ReviewItem[]>(queryKeys.reviews(channelIdNum)) ?? [];
            const listFinal = [...rawFinal].reverse();
            const strictFinal = chFinal != null ? countStrictUnreadRows(chFinal, listFinal) : -1;
            pullRefreshTrace('afterCatchUpSeen', {
              latestSeenCursorRef: latestSeenCursorRef.current,
              cacheRow: chFinal
                ? {
                    unreadCount: chFinal.unreadCount,
                    lastSeenReviewID: chFinal.lastSeenReviewID,
                    lastSeenTimeCreated: chFinal.lastSeenTimeCreated,
                  }
                : null,
              strictAfter: strictFinal,
            });
          }
        } else {
          pullRefreshTrace('catchUpSeenSkipped', { strict, hasTail: tail != null });
        }
      }
    } catch (e) {
      pullRefreshTrace('refetchOrCatchUpError', { message: String(e) });
    }
  }, [awaitThrottledSeenZeroForPullRefresh, channel, channelIdNum, refetch, reviews]);

  const onPressScrollToLatest = useCallback(() => {
    const list = sectionListRef.current;
    if (!list) return;
    programmaticScrollRef.current = true;
    programmaticScrollIntentRef.current = 'to-newest';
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
    notificationEntrySeenProgressRef.current = true;
    const newest = getLatestLoadedReview(reviews);
    if (channel != null && newest != null) {
      queueSeenForLoadedNewestReview('scroll-to-latest', newest);
    }
  }, [channel, queueSeenForLoadedNewestReview, reviews]);

  const markInitialUnreadScrollFinished = useCallback(() => {
    initialUnreadScrollFinishedRef.current = true;
  }, []);

  const runInitialUnreadScrollIfNeeded = useCallback(
    (target: { sectionIndex: number; itemIndex: number } | null, hasUnreadAnchor: number) => {
      if (
        target != null &&
        hasUnreadAnchor > 0 &&
        initialUnreadScrollFinishedRef.current &&
        !initialUnreadScrollConsumedRef.current
      ) {
        initialUnreadScrollFinishedRef.current = false;
      }
      if (target == null || hasUnreadAnchor <= 0) {
        initialUnreadScrollFinishedRef.current = true;
        return;
      }
      if (initialUnreadScrollFinishedRef.current) return;
      if (initialUnreadScrollConsumedRef.current) return;
      const scheduleKey = `${target.sectionIndex}:${target.itemIndex}`;
      if (
        lastInitialScrollScheduleKeyRef.current === scheduleKey &&
        initialUnreadScrollDebounceRef.current != null
      ) {
        return;
      }
      lastInitialScrollScheduleKeyRef.current = scheduleKey;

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
          programmaticScrollIntentRef.current = 'to-first-unread';
          try {
            list.scrollToLocation({
              sectionIndex: t.sectionIndex,
              itemIndex: t.itemIndex,
              animated: false,
              viewPosition: FIRST_UNREAD_SCROLL_VIEW_POSITION,
              viewOffset: CHANNEL_DETAIL_UNREAD_BANNER_OFFSET + FIRST_UNREAD_SCROLL_EDGE_OFFSET,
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
          setAtNewestListEdge(false);

          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              scrollToFirstUnreadPrecise();
              // A successful first-unread jump ends the entry auto-scroll phase immediately.
              // This prevents delayed "cleanup" re-alignment passes after strip/lifecycle updates.
              initialUnreadScrollFinishedRef.current = true;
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
    [markInitialUnreadScrollFinished],
  );

  const onScrollToFirstUnreadFailed = useCallback(
    (info: ChannelDetailScrollToIndexFailedInfo) => {
      if (
        !shouldAllowInitialUnreadScrollRetry({
          initialScrollFinished: initialUnreadScrollFinishedRef.current,
          initialScrollConsumed: initialUnreadScrollConsumedRef.current,
        })
      ) {
        return;
      }

      const target = lastFirstUnreadTargetRef.current;
      const serverUnread = lastServerUnreadForScrollRef.current;
      if (target == null || serverUnread <= 0) {
        markInitialUnreadScrollFinished();
        return;
      }

      unreadScrollIndexFailAttemptsRef.current += 1;
      const attempt = unreadScrollIndexFailAttemptsRef.current;
      if (attempt > MAX_UNREAD_SCROLL_INDEX_FAILURE_ATTEMPTS) {
        markInitialUnreadScrollFinished();
        return;
      }

      const targetNotMeasuredYet = info.highestMeasuredFrameIndex < info.index;
      const delay = Math.min(
        UNREAD_SCROLL_RETRY_MAX_DELAY_MS,
        UNREAD_SCROLL_RETRY_BASE_DELAY_MS * (targetNotMeasuredYet ? attempt + 1 : attempt),
      );

      /* Avoid manual `scrollToOffset`: with `inverted` it easily ends up many rows off. */
      setTimeout(() => {
        if (initialUnreadScrollFinishedRef.current) return;
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            refineFirstUnreadScrollPosition(target);
          });
        });
      }, delay);
    },
    [markInitialUnreadScrollFinished, refineFirstUnreadScrollPosition],
  );

  const showUnreadStripBanner =
    !entryUnreadGuardActive &&
    unreadDisplayCount > 0 &&
    !atNewestListEdge &&
    !unreadStripDismissedAfterNewest;
  /** Badge shows whenever the visit counter is positive (FAB can stay visible at the newest edge). */
  const showUnreadFabBadge = !entryUnreadGuardActive && unreadDisplayCount > 0;

  const bannerStateKeyRef = useRef('');
  useEffect(() => {
    if (!CHANNEL_DETAIL_BANNER_DEBUG) return;
    const payload: Record<string, unknown> = {
      channelId: channelIdNum,
      entrySource: initialParams?.entrySource ?? null,
      routeListUnread: initialParams?.listUnreadCount ?? null,
      listRowUnread: channelFromList?.unreadCount ?? null,
      mergedUnread: channel?.unreadCount ?? null,
      lastSeen: channel
        ? { id: channel.lastSeenReviewID, t: channel.lastSeenTimeCreated }
        : null,
      effectiveUnreadTotal,
      strict: strictUnreadTotalRef.current,
      reconcile: unreadReconcileSourceRef.current,
      unreadDisplayCount,
      routeUnreadHintEnabled,
      iosEntryGuard: entryUnreadGuardActive,
      atNewestListEdge,
      stripDismissed: unreadStripDismissedAfterNewest,
      showStrip: showUnreadStripBanner,
      showFabBadge: showUnreadFabBadge,
    };
    const key = JSON.stringify(payload);
    if (key === bannerStateKeyRef.current) return;
    bannerStateKeyRef.current = key;
    bannerTrace('state', payload);
  }, [
    channelIdNum,
    initialParams?.entrySource,
    initialParams?.listUnreadCount,
    channelFromList?.unreadCount,
    channel?.unreadCount,
    channel?.lastSeenReviewID,
    channel?.lastSeenTimeCreated,
    effectiveUnreadTotal,
    unreadDisplayCount,
    routeUnreadHintEnabled,
    entryUnreadGuardActive,
    atNewestListEdge,
    unreadStripDismissedAfterNewest,
    showUnreadStripBanner,
    showUnreadFabBadge,
  ]);

  return {
    channel,
    reviews,
    reviewsLoading,
    reviewsRefetching,
    reviewsError: reviewsError ?? null,
    refetch,
    onManualReviewsRefresh,
    participantsCount,
    avatarVariant,
    avatarBorderRadius,
    onOpenChannelInfo,
    unreadDisplayCount,
    atNewestListEdge,
    entryUnreadGuardActive,
    showUnreadStripBanner,
    showUnreadFabBadge,
    sectionListRef,
    onViewableForUnread,
    onUnreadListScrollBeginDrag,
    onUnreadListScroll,
    onUnreadListMomentumEnd,
    onPressScrollToLatest,
    runInitialUnreadScrollIfNeeded,
    onScrollToFirstUnreadFailed,
    refineFirstUnreadScrollPosition,
    syncFirstUnreadTargetRef,
    suppressFirstReviewsRefetchAnchorSettlementRef,
  };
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

const CHANNEL_DETAIL_ROW_TITLE_LINE_HEIGHT = 16;
const CHANNEL_DETAIL_ROW_META_LINE_HEIGHT = 18;
const CHANNEL_DETAIL_ROW_PLACE_LINE_HEIGHT = 16;
const CHANNEL_DETAIL_ROW_INFO_LINE_HEIGHT = 18;
const CHANNEL_DETAIL_ROW_BODY_LINE_HEIGHT = 18;
const CHANNEL_DETAIL_ROW_CARD_BASE_VERTICAL = 16; // card padding top+bottom
const CHANNEL_DETAIL_ROW_CONTENT_GAP = 8;
const CHANNEL_DETAIL_ROW_TEXTBLOCK_GAP = 8;
const CHANNEL_DETAIL_ROW_TOP_GAP = 4;
const CHANNEL_DETAIL_ROW_TITLE_GAP = 1;
const CHANNEL_DETAIL_ROW_INFO_GAP = 2;
/** Tuned with list padding in `channelDetailReviewRowLayout` (narrower card → fewer chars per line). */
const CHANNEL_DETAIL_ROW_TITLE_CHARS_PER_LINE = 30;
const CHANNEL_DETAIL_ROW_SOURCE_DATE_CHARS_PER_LINE = 37;
const CHANNEL_DETAIL_ROW_PLACE_CHARS_PER_LINE = 43;
const CHANNEL_DETAIL_ROW_INFO_VALUE_CHARS_PER_LINE = 26;
const CHANNEL_DETAIL_ROW_BODY_CHARS_PER_LINE = 37;
const CHANNEL_DETAIL_ROW_BUTTON_HEIGHT = 40;
const CHANNEL_DETAIL_ROW_CARD_TO_BUTTONS_GAP = 4;
const CHANNEL_DETAIL_ROW_BUTTON_ROWS_GAP = 4;
const CHANNEL_DETAIL_ROW_WRAPPER_PADDING_BOTTOM = 8;
const CHANNEL_DETAIL_ROW_MAX_ESTIMATE = 560;

function getFirstVisibleUnread(
  viewableItems: ViewToken<ReviewItem>[],
  consumedUnreadIds: Set<number>,
  unreadIds: Set<number>,
): ReviewItem | null {
  let best: ReviewItem | null = null;
  let bestIndex = Number.POSITIVE_INFINITY;
  for (const t of viewableItems) {
    if (!t.isViewable || t.item == null) continue;
    if (!unreadIds.has(t.item.reviewID)) continue;
    if (consumedUnreadIds.has(t.item.reviewID)) continue;
    const idx = typeof t.index === 'number' ? t.index : Number.POSITIVE_INFINITY;
    if (idx < bestIndex) {
      best = t.item;
      bestIndex = idx;
    }
  }
  return best;
}

function stripReviewPlainText(message: string): string {
  return message.replace(/<[^>]*>/g, '').trim();
}

function estimateTextLines(text: string | null | undefined, charsPerLine: number, maxLines?: number): number {
  const value = (text ?? '').trim();
  if (!value) return 0;
  const rough = Math.max(1, Math.ceil(value.length / charsPerLine));
  return maxLines != null ? Math.min(maxLines, rough) : rough;
}

function hasNonEmptyUrl(url: string | null | undefined): boolean {
  return url != null && String(url).trim() !== '';
}

function reviewActionButtonRows(review: ReviewItem): 0 | 1 | 2 {
  const showToAuthor = review.providerSign !== 'TO' && hasNonEmptyUrl(review.userUrl);
  const showToReview = hasNonEmptyUrl(review.reviewUrl);
  const showAnswer = hasNonEmptyUrl(review.answerUrl);
  const topRowVisible = showToAuthor || showToReview;
  if (!topRowVisible && !showAnswer) return 0;
  if (topRowVisible && showAnswer) return 2;
  return 1;
}

function estimateReviewRowActionChromeHeight(review: ReviewItem): number {
  const rows = reviewActionButtonRows(review);
  if (rows === 0) {
    return CHANNEL_DETAIL_ROW_WRAPPER_PADDING_BOTTOM;
  }
  const rowsHeight =
    rows * CHANNEL_DETAIL_ROW_BUTTON_HEIGHT +
    (rows > 1 ? CHANNEL_DETAIL_ROW_BUTTON_ROWS_GAP : 0);
  return CHANNEL_DETAIL_ROW_CARD_TO_BUTTONS_GAP + rowsHeight + CHANNEL_DETAIL_ROW_WRAPPER_PADDING_BOTTOM;
}

function estimateReviewCardContentHeight(review: ReviewItem): number {
  const locationName = review.locationName?.trim() ?? '';
  const ratingText = review.ratingView?.trim() ?? (review.rating != null ? String(review.rating) : '');
  const providerName = review.providerName?.trim() ?? '';
  const dateText = review.createdAt?.trim() ?? '';
  const sourceDateText = [providerName, dateText].filter(Boolean).join(', ');
  const placeText = [review.locationName, review.locationAddress].filter(Boolean).join(', ');
  const authorName = review.userName?.trim() ?? '';
  const contactValue = review.userUrl?.trim() ?? '';
  const showContact = review.providerSign === 'TO' && contactValue.length > 0;
  const bodyText = stripReviewPlainText((review.reviewBody ?? review.message ?? '').trim());

  const titleLines = estimateTextLines(locationName, CHANNEL_DETAIL_ROW_TITLE_CHARS_PER_LINE, 1);
  const ratingLines = estimateTextLines(ratingText, CHANNEL_DETAIL_ROW_TITLE_CHARS_PER_LINE, 1);
  const sourceDateLines = estimateTextLines(sourceDateText, CHANNEL_DETAIL_ROW_SOURCE_DATE_CHARS_PER_LINE, 1);
  const placeLines = estimateTextLines(placeText, CHANNEL_DETAIL_ROW_PLACE_CHARS_PER_LINE, 2);
  const authorLines = estimateTextLines(authorName, CHANNEL_DETAIL_ROW_INFO_VALUE_CHARS_PER_LINE, 1);
  const contactLines = showContact
    ? estimateTextLines(contactValue, CHANNEL_DETAIL_ROW_INFO_VALUE_CHARS_PER_LINE, 1)
    : 0;
  const bodyLines = estimateTextLines(bodyText, CHANNEL_DETAIL_ROW_BODY_CHARS_PER_LINE);

  let topHeight = 0;
  if (titleLines > 0) topHeight += titleLines * CHANNEL_DETAIL_ROW_TITLE_LINE_HEIGHT;
  if (ratingLines > 0) {
    if (topHeight > 0) topHeight += CHANNEL_DETAIL_ROW_TITLE_GAP;
    topHeight += ratingLines * CHANNEL_DETAIL_ROW_TITLE_LINE_HEIGHT;
  }
  if (sourceDateLines > 0) {
    if (topHeight > 0) topHeight += CHANNEL_DETAIL_ROW_TOP_GAP;
    topHeight += sourceDateLines * CHANNEL_DETAIL_ROW_META_LINE_HEIGHT;
  }

  let infoHeight = 0;
  if (placeLines > 0) infoHeight += placeLines * CHANNEL_DETAIL_ROW_PLACE_LINE_HEIGHT;
  if (authorLines > 0) {
    if (infoHeight > 0) infoHeight += CHANNEL_DETAIL_ROW_INFO_GAP;
    infoHeight += authorLines * CHANNEL_DETAIL_ROW_INFO_LINE_HEIGHT;
  }
  if (contactLines > 0) {
    if (infoHeight > 0) infoHeight += CHANNEL_DETAIL_ROW_INFO_GAP;
    infoHeight += contactLines * CHANNEL_DETAIL_ROW_INFO_LINE_HEIGHT;
  }

  let textBlockHeight = 0;
  if (topHeight > 0) textBlockHeight += topHeight;
  if (infoHeight > 0) {
    if (textBlockHeight > 0) textBlockHeight += CHANNEL_DETAIL_ROW_TEXTBLOCK_GAP;
    textBlockHeight += infoHeight;
  }
  if (bodyLines > 0) {
    if (textBlockHeight > 0) textBlockHeight += CHANNEL_DETAIL_ROW_TEXTBLOCK_GAP;
    textBlockHeight += bodyLines * CHANNEL_DETAIL_ROW_BODY_LINE_HEIGHT;
  }

  // Date-time chip is absolutely positioned and does not increase card height.
  return CHANNEL_DETAIL_ROW_CARD_BASE_VERTICAL + textBlockHeight + CHANNEL_DETAIL_ROW_CONTENT_GAP;
}

/** Height hint for `getItemLayout` from review body + chrome (card, buttons strip). */
export function estimateChannelDetailReviewRowHeight(review: ReviewItem): number {
  const estimateByCard = estimateReviewCardContentHeight(review);
  const estimateByLayout = estimateByCard + estimateReviewRowActionChromeHeight(review);
  return Math.min(
    CHANNEL_DETAIL_ROW_MAX_ESTIMATE,
    estimateByLayout,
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
