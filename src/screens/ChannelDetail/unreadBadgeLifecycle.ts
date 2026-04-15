import type { ChannelItem } from '@api/types/channel';
import type { ReviewItem } from '@api/types/review';

export const MAX_AUTO_CONSUME_UNREAD_AFTER_INITIAL_SCROLL = 5;
export const LOW_TAIL_UNREAD_FINALIZATION_THRESHOLD = 2;

export type ChannelDetailEntrySource = 'list' | 'notification' | 'deep-link' | 'unknown';

/** Route / navigation may pass numeric id; cache always uses string keys for lookup. */
export function normalizeChannelIdParam(channelId: string | number): string {
  return String(channelId);
}

/** API uses Unix seconds; some payloads mistakenly use ms — normalize for comparisons. */
export function normalizeUnixSeconds(value: number): number {
  if (!Number.isFinite(value) || value <= 0) return 0;
  if (value > 1e12) return Math.floor(value / 1000);
  return Math.floor(value);
}

export function reviewTimeMs(review: ReviewItem): number {
  if (review.time_created_raw != null && review.time_created_raw > 0) {
    const raw = review.time_created_raw;
    return raw > 1e12 ? raw : raw * 1000;
  }
  return new Date(review.createdAt).getTime();
}

/** Seconds, for cursor comparison and POST /seen `timeCreated`. */
export function normalizedReviewSeenSeconds(review: ReviewItem): number {
  if (review.time_created_raw != null && review.time_created_raw > 0) {
    const raw = review.time_created_raw;
    const sec = raw > 1e12 ? Math.floor(raw / 1000) : Math.floor(raw);
    return sec;
  }
  return Math.floor(reviewTimeMs(review) / 1000);
}

export function isReviewAfterSeenCursor(
  review: ReviewItem,
  lastSeenReviewID: number,
  lastSeenTimeCreated: number,
): boolean {
  const lastSeenSec = normalizeUnixSeconds(lastSeenTimeCreated);
  const reviewSec = normalizedReviewSeenSeconds(review);
  if (lastSeenSec > 0) {
    return (
      reviewSec > lastSeenSec || (reviewSec === lastSeenSec && review.reviewID > lastSeenReviewID)
    );
  }
  return review.reviewID > lastSeenReviewID;
}

export function countStrictUnreadRows(channel: ChannelItem | null, reviews: ReviewItem[]): number {
  if (!channel) return 0;
  let n = 0;
  for (const review of reviews) {
    if (isReviewAfterSeenCursor(review, channel.lastSeenReviewID, channel.lastSeenTimeCreated)) {
      n += 1;
    }
  }
  return n;
}

/**
 * Rows treated as unread for counter, ids, and scroll. Uses strict cursor; if the server reports
 * unread but no row matches (skew / units / partial list), falls back to the newest N reviews.
 */
export function collectUnreadRowsForChannel(channel: ChannelItem | null, reviews: ReviewItem[]): ReviewItem[] {
  if (!channel) return [];
  const strict = reviews.filter((r) =>
    isReviewAfterSeenCursor(r, channel.lastSeenReviewID, channel.lastSeenTimeCreated),
  );
  if (strict.length > 0) return strict;
  if (channel.unreadCount <= 0 || reviews.length === 0) return [];
  const n = Math.min(channel.unreadCount, reviews.length);
  const sortedNewestFirst = [...reviews].sort((a, b) => {
    const ta = normalizedReviewSeenSeconds(a);
    const tb = normalizedReviewSeenSeconds(b);
    if (tb !== ta) return tb - ta;
    return b.reviewID - a.reviewID;
  });
  return sortedNewestFirst.slice(0, n);
}

/** Placeholder row when `GET /channels` has not yet returned this id; cursor (0,0) + list badge drives unread until cache catches up. */
export function provisionalChannelForUnreadListHint(channelId: number, unreadCount: number): ChannelItem {
  return {
    id: channelId,
    createdAt: '',
    updatedAt: '',
    name: '',
    description: '',
    logo: '',
    active: true,
    channelType: 1,
    unreadCount,
    lastSeenReviewID: 0,
    lastSeenTimeCreated: 0,
  };
}

/** Preserve fresher unread hint from route when cache row is behind on first open. */
export function mergeRouteUnreadHint(
  channel: ChannelItem | null,
  listUnreadCount: number | undefined,
  enabled = true,
): ChannelItem | null {
  if (!enabled) return channel;
  if (channel == null) return null;
  if (listUnreadCount == null || !Number.isFinite(listUnreadCount)) return channel;
  if (listUnreadCount <= channel.unreadCount) return channel;
  return {
    ...channel,
    unreadCount: Math.floor(listUnreadCount),
  };
}

export function shouldRefetchChannelsForUnreadHydration(args: {
  channelFromList: ChannelItem | null;
  listUnreadCount: number | undefined;
  reviewsLoaded: boolean;
}): boolean {
  if (!args.reviewsLoaded) return false;
  if (args.channelFromList == null) return true;
  const hint = args.listUnreadCount ?? 0;
  return args.channelFromList.unreadCount <= 0 && hint <= 0;
}

export type UnreadScrollSection = { title: string; data: ReviewItem[] };

/** Oldest unread row for scroll-to-first-unread (minimum time, tie-break reviewID). */
export function findOldestUnreadScrollIndices(
  sections: UnreadScrollSection[],
  unreadRows: ReviewItem[],
): { sectionIndex: number; itemIndex: number } | null {
  if (unreadRows.length === 0) return null;

  let oldest = unreadRows[0]!;
  for (const r of unreadRows) {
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

export function buildUnreadBaselineSignature(args: {
  channelId: string;
  serverUnreadCount: number;
  lastSeenReviewID: number;
  lastSeenTimeCreated: number;
  effectiveUnreadTotal: number;
}): string {
  return [
    args.channelId,
    args.serverUnreadCount,
    args.lastSeenReviewID,
    args.lastSeenTimeCreated,
    args.effectiveUnreadTotal,
  ].join(':');
}

export function canAutoConsumeUnreadWithoutDirectionalScroll(args: {
  effectiveUnreadTotal: number;
  localUnreadIdsSize: number;
}): boolean {
  return (
    args.effectiveUnreadTotal > 0 &&
    args.effectiveUnreadTotal <= MAX_AUTO_CONSUME_UNREAD_AFTER_INITIAL_SCROLL &&
    args.localUnreadIdsSize <= MAX_AUTO_CONSUME_UNREAD_AFTER_INITIAL_SCROLL
  );
}

export function shouldUseNotificationEntryGuard(args: {
  entrySource: ChannelDetailEntrySource | undefined;
}): boolean {
  return args.entrySource === 'notification' || args.entrySource === 'deep-link';
}

export function shouldReleaseNotificationUnreadGuard(args: {
  guardActive: boolean;
  hasChannel: boolean;
  hasReviewsData: boolean;
  unreadBaselineInitialized: boolean;
  hasUnreadEmission: boolean;
  effectiveUnreadTotal: number;
  displayMatchesEffective: boolean;
  /** True when `channelFromList` is non-null — real cache row arrived, not a provisional placeholder. */
  channelIsConfirmed: boolean;
}): boolean {
  if (!args.guardActive) return false;
  if (!args.hasChannel) return false;
  if (!args.hasReviewsData) return false;
  if (!args.unreadBaselineInitialized) return false;
  if (!args.hasUnreadEmission) return false;
  if (args.effectiveUnreadTotal > 0) return args.displayMatchesEffective;
  // effectiveUnreadTotal === 0: safe to release only after the real channel row is confirmed,
  // otherwise a provisional-to-real transition could produce a transient zero.
  return args.channelIsConfirmed;
}

export function shouldHoldPositiveUnreadDuringNotificationEntry(args: {
  guardActive: boolean;
  prevDisplayCount: number;
  nextEffectiveUnread: number;
  /** True when `channelFromList` is non-null — real cache row confirmed, safe to drop to zero. */
  channelIsConfirmed: boolean;
}): boolean {
  if (!args.guardActive) return false;
  if (args.prevDisplayCount <= 0) return false;
  if (args.nextEffectiveUnread !== 0) return false;
  // Hold until the real channel row arrives; provisional placeholder can produce transient zero.
  if (args.channelIsConfirmed) return false;
  return true;
}

export function shouldTriggerLowTailFinalization(args: {
  prevUnread: number;
  nextUnread: number;
  threshold?: number;
}): boolean {
  const threshold = args.threshold ?? LOW_TAIL_UNREAD_FINALIZATION_THRESHOLD;
  if (threshold <= 0) return false;
  if (args.nextUnread < 0) return false;
  return args.prevUnread > threshold && args.nextUnread <= threshold;
}

export function reconcileUnreadDisplayCountOnBaselineChange(args: {
  isInitialized: boolean;
  prevCount: number;
  effectiveUnreadTotal: number;
  hasSemanticBaseline: boolean;
}): number {
  if (!args.hasSemanticBaseline) return args.prevCount;
  if (!args.isInitialized) return args.effectiveUnreadTotal;
  if (args.prevCount <= 0) return args.effectiveUnreadTotal;
  return Math.min(args.prevCount, args.effectiveUnreadTotal);
}

export type UnreadCountReconcileArgs = {
  serverUnreadCount: number;
  strictUnreadCount: number;
  fallbackUnreadCount: number;
  pendingSeenDelta?: number;
};

export type UnreadCountReconcileResult = {
  canonicalUnreadCount: number;
  source: 'server' | 'strict' | 'reconciled';
};

function normalizeNonNegativeInt(value: number): number {
  if (!Number.isFinite(value) || value <= 0) return 0;
  return Math.floor(value);
}

export function reconcileCanonicalUnreadCount(
  args: UnreadCountReconcileArgs,
): UnreadCountReconcileResult {
  const serverUnreadCount = normalizeNonNegativeInt(args.serverUnreadCount);
  const strictUnreadCount = normalizeNonNegativeInt(args.strictUnreadCount);
  const fallbackUnreadCount = normalizeNonNegativeInt(args.fallbackUnreadCount);
  const pendingSeenDelta = normalizeNonNegativeInt(args.pendingSeenDelta ?? 0);

  let base = serverUnreadCount;
  let source: UnreadCountReconcileResult['source'] = 'server';

  if (strictUnreadCount > 0) {
    if (strictUnreadCount !== serverUnreadCount) {
      base = Math.max(serverUnreadCount, strictUnreadCount);
      source = 'reconciled';
    } else {
      base = strictUnreadCount;
      source = 'strict';
    }
  } else if (fallbackUnreadCount > serverUnreadCount) {
    base = fallbackUnreadCount;
    source = 'reconciled';
  }

  return {
    canonicalUnreadCount: Math.max(0, base - pendingSeenDelta),
    source,
  };
}

export function shouldPatchUnreadCountInChannelsCache(args: {
  currentUnreadCount: number;
  nextUnreadCount: number;
}): boolean {
  const current = normalizeNonNegativeInt(args.currentUnreadCount);
  const next = normalizeNonNegativeInt(args.nextUnreadCount);
  return current !== next;
}

export function shouldPublishAndroidUnreadToChannelsCache(args: {
  platform: 'ios' | 'android';
  entryUnreadGuardActive: boolean;
  routeUnreadHintEnabled: boolean;
}): boolean {
  if (args.platform !== 'android') return false;
  if (args.entryUnreadGuardActive) return false;
  if (args.routeUnreadHintEnabled) return false;
  return true;
}

export function shouldFinalizeUnreadAtNewestEdge(args: {
  atNewest: boolean;
  unreadDisplayCount: number;
  hasUserScrolled: boolean;
}): boolean {
  if (!args.atNewest) return false;
  if (args.unreadDisplayCount <= 0) return false;
  if (!args.hasUserScrolled) return false;
  return true;
}

export function shouldKeepUnreadAnchorOffNewestUntilUserScroll(args: {
  hasUserScrolled: boolean;
  hasUnreadAnchor: boolean;
  unreadDisplayCount: number;
}): boolean {
  if (args.hasUserScrolled) return false;
  if (!args.hasUnreadAnchor) return false;
  if (args.unreadDisplayCount <= 0) return false;
  return true;
}

export function shouldAllowInitialUnreadScrollRetry(args: {
  initialScrollFinished: boolean;
  initialScrollConsumed: boolean;
}): boolean {
  if (args.initialScrollFinished) return false;
  if (args.initialScrollConsumed) return false;
  return true;
}

export function maxReviewIdInList(reviews: readonly ReviewItem[]): number | null {
  if (reviews.length === 0) return null;
  let m = reviews[0]!.reviewID;
  for (let i = 1; i < reviews.length; i++) {
    const id = reviews[i]!.reviewID;
    if (id > m) m = id;
  }
  return m;
}

export function shouldReanchorUnreadMarkerAfterRefetch(args: {
  prevMaxReviewId: number | null;
  nextMaxReviewId: number | null;
  hasUnreadRows: boolean;
}): boolean {
  if (!args.hasUnreadRows) return false;
  if (args.prevMaxReviewId == null || args.nextMaxReviewId == null) return false;
  return args.nextMaxReviewId > args.prevMaxReviewId;
}

/** After a reviews refetch (not initial load), drop stale inline marker state when unread disappeared, tail grew, or first-unread row moved. */
export function shouldClearUnreadMarkerAfterReviewsRefetch(args: {
  hasUnreadRows: boolean;
  prevMaxReviewId: number | null;
  nextMaxReviewId: number | null;
  initialUnreadReviewId: number | null;
  expectedFirstUnreadReviewId: number | null;
}): boolean {
  if (!args.hasUnreadRows) return true;
  if (
    shouldReanchorUnreadMarkerAfterRefetch({
      prevMaxReviewId: args.prevMaxReviewId,
      nextMaxReviewId: args.nextMaxReviewId,
      hasUnreadRows: true,
    })
  ) {
    return true;
  }
  return (
    args.initialUnreadReviewId != null &&
    args.expectedFirstUnreadReviewId != null &&
    args.initialUnreadReviewId !== args.expectedFirstUnreadReviewId
  );
}
