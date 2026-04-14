import type { ChannelItem } from '@api/types/channel';
import type { ReviewItem } from '@api/types/review';
import {
  buildUnreadBaselineSignature,
  canDowngradeNotificationEntryUnreadToZero,
  canAutoConsumeUnreadWithoutDirectionalScroll,
  countStrictUnreadRows,
  collectUnreadRowsForChannel,
  mergeRouteUnreadHint,
  normalizeChannelIdParam,
  provisionalChannelForUnreadListHint,
  reconcileCanonicalUnreadCount,
  reconcileUnreadDisplayCountOnBaselineChange,
  shouldPatchUnreadCountInChannelsCache,
  shouldPublishAndroidUnreadToChannelsCache,
  shouldFinalizeUnreadAtNewestEdge,
  shouldKeepUnreadAnchorOffNewestUntilUserScroll,
  shouldAllowInitialUnreadScrollRetry,
  shouldHoldPositiveUnreadDuringNotificationEntry,
  shouldReleaseNotificationUnreadGuard,
  shouldTriggerLowTailFinalization,
  shouldUseIosNotificationUnreadGuard,
  shouldRefetchChannelsForUnreadHydration,
} from './unreadBadgeLifecycle';
import {
  buildChannelDetailListLayoutTables,
  estimateChannelDetailReviewRowHeight,
  type ChannelDetailSection,
} from './useChannelDetailController';

jest.mock('@react-navigation/native', () => ({
  useFocusEffect: jest.fn(),
  useNavigation: jest.fn(() => ({ setOptions: jest.fn() })),
}));

jest.mock('@query', () => ({
  useChannelsList: jest.fn(),
  useReviewsByChannel: jest.fn(),
  useChannelAccounts: jest.fn(),
  queryClient: { setQueryData: jest.fn(), getQueryData: jest.fn() },
  queryKeys: { channels: { all: ['channels'] } },
}));

jest.mock('@api', () => ({
  channelsList: jest.fn(),
  reviewsMarkSeen: jest.fn(),
}));

function reviewStub(
  reviewID: number,
  time_created_raw: number,
  overrides: Partial<ReviewItem> = {},
): ReviewItem {
  return {
    reviewID,
    time_created_raw,
    timezone: '',
    providerSign: '',
    providerName: '',
    locationName: '',
    locationAddress: '',
    userUrl: '',
    reviewBody: '',
    reviewUrl: '',
    answerId: '',
    placeId: '',
    providerIdReview: '',
    telegramID: '',
    accountID: 0,
    clientID: 0,
    ownerId: 0,
    rating: 0,
    telegramSendRatingPack: 0,
    isTeam: false,
    id_location: 0,
    channels_settings_id: 0,
    id_channel: 0,
    id_place: 0,
    createdAt: '',
    ratingView: '',
    message: '',
    answerUrl: '',
    ...overrides,
  };
}

describe('normalizeChannelIdParam', () => {
  it('stringifies numeric route params so channel list lookup matches', () => {
    expect(normalizeChannelIdParam(42)).toBe('42');
    expect(normalizeChannelIdParam('42')).toBe('42');
  });
});

describe('collectUnreadRowsForChannel', () => {
  it('falls back to newest N reviews when strict cursor matches nothing but server reports unread', () => {
    const channel = {
      id: 1,
      createdAt: '',
      updatedAt: '',
      name: '',
      description: '',
      logo: '',
      active: true,
      channelType: 1,
      unreadCount: 2,
      lastSeenReviewID: 0,
      lastSeenTimeCreated: 2_000_000_000,
    } as ChannelItem;
    const a = reviewStub(10, 1_700_000_000);
    const b = reviewStub(11, 1_700_000_100);
    const rows = collectUnreadRowsForChannel(channel, [a, b]);
    expect(rows.map((r) => r.reviewID)).toEqual([11, 10]);
  });
});

describe('countStrictUnreadRows', () => {
  it('counts unread rows by seen cursor even when server unread is stale zero', () => {
    const channel = {
      id: 1,
      createdAt: '',
      updatedAt: '',
      name: '',
      description: '',
      logo: '',
      active: true,
      channelType: 1,
      unreadCount: 0,
      lastSeenReviewID: 100,
      lastSeenTimeCreated: 1_700_000_000,
    } as ChannelItem;

    const seen = reviewStub(100, 1_700_000_000);
    const unread1 = reviewStub(101, 1_700_000_001);
    const unread2 = reviewStub(102, 1_700_000_002);

    expect(countStrictUnreadRows(channel, [seen, unread1, unread2])).toBe(2);
  });
});

describe('mergeRouteUnreadHint', () => {
  const baseChannel: ChannelItem = {
    id: 1,
    createdAt: '',
    updatedAt: '',
    name: '',
    description: '',
    logo: '',
    active: true,
    channelType: 1,
    unreadCount: 0,
    lastSeenReviewID: 10,
    lastSeenTimeCreated: 1_700_000_000,
  };

  it('keeps cache channel unchanged when hint is missing', () => {
    expect(mergeRouteUnreadHint(baseChannel, undefined)).toEqual(baseChannel);
  });

  it('uses higher route unread hint when cache unread is stale lower', () => {
    const merged = mergeRouteUnreadHint(baseChannel, 7);
    expect(merged?.unreadCount).toBe(7);
    expect(merged?.lastSeenReviewID).toBe(baseChannel.lastSeenReviewID);
    expect(merged?.lastSeenTimeCreated).toBe(baseChannel.lastSeenTimeCreated);
  });

  it('does not decrease unread when hint is lower than cache', () => {
    const channel = { ...baseChannel, unreadCount: 5 };
    const merged = mergeRouteUnreadHint(channel, 2);
    expect(merged?.unreadCount).toBe(5);
  });

  it('does not apply route hint when hint usage is disabled', () => {
    const merged = mergeRouteUnreadHint(baseChannel, 7, false);
    expect(merged?.unreadCount).toBe(baseChannel.unreadCount);
  });

  it('stops creating new objects after unread hint is already applied', () => {
    const first = mergeRouteUnreadHint(baseChannel, 7);
    expect(first).not.toBeNull();
    const second = mergeRouteUnreadHint(first!, 7);
    expect(second).toBe(first);
  });
});

describe('shouldRefetchChannelsForUnreadHydration', () => {
  const channelFromList: ChannelItem = {
    id: 1,
    createdAt: '',
    updatedAt: '',
    name: '',
    description: '',
    logo: '',
    active: true,
    channelType: 1,
    unreadCount: 0,
    lastSeenReviewID: 0,
    lastSeenTimeCreated: 0,
  };

  it('refetches when channel row is missing and reviews are loaded', () => {
    expect(
      shouldRefetchChannelsForUnreadHydration({
        channelFromList: null,
        listUnreadCount: undefined,
        reviewsLoaded: true,
      }),
    ).toBe(true);
  });

  it('refetches when row exists but unread metadata is stale zero and no route hint', () => {
    expect(
      shouldRefetchChannelsForUnreadHydration({
        channelFromList,
        listUnreadCount: 0,
        reviewsLoaded: true,
      }),
    ).toBe(true);
  });

  it('does not refetch when route hint already carries unread', () => {
    expect(
      shouldRefetchChannelsForUnreadHydration({
        channelFromList,
        listUnreadCount: 5,
        reviewsLoaded: true,
      }),
    ).toBe(false);
  });

  it('does not refetch before reviews are loaded', () => {
    expect(
      shouldRefetchChannelsForUnreadHydration({
        channelFromList: null,
        listUnreadCount: undefined,
        reviewsLoaded: false,
      }),
    ).toBe(false);
  });
});

describe('buildUnreadBaselineSignature', () => {
  it('returns same signature for same semantic unread baseline', () => {
    const a = buildUnreadBaselineSignature({
      channelId: '10',
      serverUnreadCount: 7,
      lastSeenReviewID: 105,
      lastSeenTimeCreated: 1710000000,
      effectiveUnreadTotal: 4,
    });
    const b = buildUnreadBaselineSignature({
      channelId: '10',
      serverUnreadCount: 7,
      lastSeenReviewID: 105,
      lastSeenTimeCreated: 1710000000,
      effectiveUnreadTotal: 4,
    });
    expect(a).toBe(b);
  });

  it('changes signature when unread semantics change', () => {
    const prev = buildUnreadBaselineSignature({
      channelId: '10',
      serverUnreadCount: 7,
      lastSeenReviewID: 105,
      lastSeenTimeCreated: 1710000000,
      effectiveUnreadTotal: 4,
    });
    const next = buildUnreadBaselineSignature({
      channelId: '10',
      serverUnreadCount: 8,
      lastSeenReviewID: 106,
      lastSeenTimeCreated: 1710001000,
      effectiveUnreadTotal: 5,
    });
    expect(prev).not.toBe(next);
  });
});

describe('canAutoConsumeUnreadWithoutDirectionalScroll', () => {
  it('allows small unread batches within threshold', () => {
    expect(
      canAutoConsumeUnreadWithoutDirectionalScroll({
        effectiveUnreadTotal: 3,
        localUnreadIdsSize: 3,
      }),
    ).toBe(true);
  });

  it('blocks auto-consume when effective unread exceeds threshold', () => {
    expect(
      canAutoConsumeUnreadWithoutDirectionalScroll({
        effectiveUnreadTotal: 6,
        localUnreadIdsSize: 3,
      }),
    ).toBe(false);
  });

  it('blocks auto-consume when local unread ids exceed threshold', () => {
    expect(
      canAutoConsumeUnreadWithoutDirectionalScroll({
        effectiveUnreadTotal: 4,
        localUnreadIdsSize: 6,
      }),
    ).toBe(false);
  });
});

describe('reconcileUnreadDisplayCountOnBaselineChange', () => {
  it('does not lock count to zero before semantic baseline is available', () => {
    const next = reconcileUnreadDisplayCountOnBaselineChange({
      isInitialized: false,
      prevCount: 0,
      effectiveUnreadTotal: 5,
      hasSemanticBaseline: false,
    });
    expect(next).toBe(0);
  });

  it('initializes from effective unread once semantic baseline appears', () => {
    const next = reconcileUnreadDisplayCountOnBaselineChange({
      isInitialized: false,
      prevCount: 0,
      effectiveUnreadTotal: 5,
      hasSemanticBaseline: true,
    });
    expect(next).toBe(5);
  });

  it('stays monotonic after initialization', () => {
    const next = reconcileUnreadDisplayCountOnBaselineChange({
      isInitialized: true,
      prevCount: 2,
      effectiveUnreadTotal: 4,
      hasSemanticBaseline: true,
    });
    expect(next).toBe(2);
  });

  it('recovers from initial zero to positive baseline in same visit', () => {
    const next = reconcileUnreadDisplayCountOnBaselineChange({
      isInitialized: true,
      prevCount: 0,
      effectiveUnreadTotal: 5,
      hasSemanticBaseline: true,
    });
    expect(next).toBe(5);
  });
});

describe('reconcileCanonicalUnreadCount', () => {
  it('prefers the higher strict unread count when list metadata is stale lower', () => {
    const result = reconcileCanonicalUnreadCount({
      serverUnreadCount: 1,
      strictUnreadCount: 2,
      fallbackUnreadCount: 1,
    });
    expect(result).toEqual({
      canonicalUnreadCount: 2,
      source: 'reconciled',
    });
  });

  it('keeps server count when strict unread is not available', () => {
    const result = reconcileCanonicalUnreadCount({
      serverUnreadCount: 3,
      strictUnreadCount: 0,
      fallbackUnreadCount: 1,
    });
    expect(result).toEqual({
      canonicalUnreadCount: 3,
      source: 'server',
    });
  });

  it('subtracts pending seen delta without dropping below zero', () => {
    const result = reconcileCanonicalUnreadCount({
      serverUnreadCount: 2,
      strictUnreadCount: 4,
      fallbackUnreadCount: 2,
      pendingSeenDelta: 7,
    });
    expect(result).toEqual({
      canonicalUnreadCount: 0,
      source: 'reconciled',
    });
  });
});

describe('shouldUseIosNotificationUnreadGuard', () => {
  it('enables guard only for iOS notification/deep-link entries', () => {
    expect(
      shouldUseIosNotificationUnreadGuard({ platform: 'ios', entrySource: 'notification' }),
    ).toBe(true);
    expect(
      shouldUseIosNotificationUnreadGuard({ platform: 'ios', entrySource: 'deep-link' }),
    ).toBe(true);
    expect(
      shouldUseIosNotificationUnreadGuard({ platform: 'ios', entrySource: 'list' }),
    ).toBe(false);
    expect(
      shouldUseIosNotificationUnreadGuard({ platform: 'android', entrySource: 'notification' }),
    ).toBe(false);
  });
});

describe('shouldReleaseNotificationUnreadGuard', () => {
  it('returns false until baseline and first unread emission are ready', () => {
    expect(
      shouldReleaseNotificationUnreadGuard({
        guardActive: true,
        hasChannel: true,
        hasReviewsData: true,
        unreadBaselineInitialized: false,
        hasUnreadEmission: false,
      }),
    ).toBe(false);
  });

  it('returns true when notification entry state is fully stabilized', () => {
    expect(
      shouldReleaseNotificationUnreadGuard({
        guardActive: true,
        hasChannel: true,
        hasReviewsData: true,
        unreadBaselineInitialized: true,
        hasUnreadEmission: true,
        canonicalEntryStabilized: true,
      }),
    ).toBe(true);
  });

  it('returns false when canonical entry state is not stabilized yet', () => {
    expect(
      shouldReleaseNotificationUnreadGuard({
        guardActive: true,
        hasChannel: true,
        hasReviewsData: true,
        unreadBaselineInitialized: true,
        hasUnreadEmission: true,
        canonicalEntryStabilized: false,
      }),
    ).toBe(false);
  });
});

describe('notification entry unread downshift authorization', () => {
  it('holds positive unread when transition to zero is not authorized', () => {
    expect(
      shouldHoldPositiveUnreadDuringNotificationEntry({
        guardActive: true,
        prevDisplayCount: 4,
        nextEffectiveUnread: 0,
        canDowngradeToZero: false,
      }),
    ).toBe(true);
  });

  it('allows zero downshift after stabilization samples', () => {
    expect(
      canDowngradeNotificationEntryUnreadToZero({
        hasSeenProgress: false,
        consecutiveZeroSamples: 1,
      }),
    ).toBe(false);
    expect(
      canDowngradeNotificationEntryUnreadToZero({
        hasSeenProgress: false,
        consecutiveZeroSamples: 2,
      }),
    ).toBe(true);
  });

  it('allows zero downshift immediately when seen progression exists', () => {
    expect(
      canDowngradeNotificationEntryUnreadToZero({
        hasSeenProgress: true,
        consecutiveZeroSamples: 0,
      }),
    ).toBe(true);
  });
});

describe('shouldTriggerLowTailFinalization', () => {
  it('triggers only when unread transitions into low-tail threshold', () => {
    expect(shouldTriggerLowTailFinalization({ prevUnread: 3, nextUnread: 2 })).toBe(true);
    expect(shouldTriggerLowTailFinalization({ prevUnread: 2, nextUnread: 1 })).toBe(false);
    expect(shouldTriggerLowTailFinalization({ prevUnread: 5, nextUnread: 4 })).toBe(false);
  });
});

describe('shouldPatchUnreadCountInChannelsCache', () => {
  it('returns false when normalized unread count is unchanged', () => {
    expect(
      shouldPatchUnreadCountInChannelsCache({ currentUnreadCount: 3, nextUnreadCount: 3 }),
    ).toBe(false);
    expect(
      shouldPatchUnreadCountInChannelsCache({ currentUnreadCount: -1, nextUnreadCount: 0 }),
    ).toBe(false);
  });

  it('returns true when normalized unread count changes', () => {
    expect(
      shouldPatchUnreadCountInChannelsCache({ currentUnreadCount: 0, nextUnreadCount: 2 }),
    ).toBe(true);
    expect(
      shouldPatchUnreadCountInChannelsCache({ currentUnreadCount: 5, nextUnreadCount: 4 }),
    ).toBe(true);
  });
});

describe('shouldPublishAndroidUnreadToChannelsCache', () => {
  it('publishes only after entry stabilization on android', () => {
    expect(
      shouldPublishAndroidUnreadToChannelsCache({
        platform: 'android',
        entryUnreadGuardActive: true,
        routeUnreadHintEnabled: true,
      }),
    ).toBe(false);
    expect(
      shouldPublishAndroidUnreadToChannelsCache({
        platform: 'android',
        entryUnreadGuardActive: false,
        routeUnreadHintEnabled: true,
      }),
    ).toBe(false);
    expect(
      shouldPublishAndroidUnreadToChannelsCache({
        platform: 'android',
        entryUnreadGuardActive: false,
        routeUnreadHintEnabled: false,
      }),
    ).toBe(true);
  });

  it('never publishes through android live path on ios', () => {
    expect(
      shouldPublishAndroidUnreadToChannelsCache({
        platform: 'ios',
        entryUnreadGuardActive: false,
        routeUnreadHintEnabled: false,
      }),
    ).toBe(false);
  });
});

describe('shouldFinalizeUnreadAtNewestEdge', () => {
  it('does not finalize on passive newest-edge state before user scroll', () => {
    expect(
      shouldFinalizeUnreadAtNewestEdge({
        atNewest: true,
        unreadDisplayCount: 3,
        hasUserScrolled: false,
      }),
    ).toBe(false);
  });

  it('finalizes only after user scroll reaches newest edge with unread', () => {
    expect(
      shouldFinalizeUnreadAtNewestEdge({
        atNewest: true,
        unreadDisplayCount: 2,
        hasUserScrolled: true,
      }),
    ).toBe(true);
  });
});

describe('shouldKeepUnreadAnchorOffNewestUntilUserScroll', () => {
  it('keeps list in off-newest state while unread anchor is active and user has not scrolled', () => {
    expect(
      shouldKeepUnreadAnchorOffNewestUntilUserScroll({
        hasUserScrolled: false,
        hasUnreadAnchor: true,
        unreadDisplayCount: 3,
      }),
    ).toBe(true);
  });

  it('stops keeping off-newest once user scrolls or unread anchor is absent', () => {
    expect(
      shouldKeepUnreadAnchorOffNewestUntilUserScroll({
        hasUserScrolled: true,
        hasUnreadAnchor: true,
        unreadDisplayCount: 3,
      }),
    ).toBe(false);
    expect(
      shouldKeepUnreadAnchorOffNewestUntilUserScroll({
        hasUserScrolled: false,
        hasUnreadAnchor: false,
        unreadDisplayCount: 3,
      }),
    ).toBe(false);
  });
});

describe('shouldAllowInitialUnreadScrollRetry', () => {
  it('blocks retries after the initial scroll is already consumed', () => {
    expect(
      shouldAllowInitialUnreadScrollRetry({
        initialScrollFinished: false,
        initialScrollConsumed: true,
      }),
    ).toBe(false);
  });

  it('allows retries only before first successful positioning', () => {
    expect(
      shouldAllowInitialUnreadScrollRetry({
        initialScrollFinished: false,
        initialScrollConsumed: false,
      }),
    ).toBe(true);
    expect(
      shouldAllowInitialUnreadScrollRetry({
        initialScrollFinished: true,
        initialScrollConsumed: false,
      }),
    ).toBe(false);
  });
});

describe('notification entry unread reconciliation stability', () => {
  it('stays stable on cache-hit push entry with multiple unread reviews', () => {
    const cachedChannel: ChannelItem = {
      id: 42,
      createdAt: '',
      updatedAt: '',
      name: '',
      description: '',
      logo: '',
      active: true,
      channelType: 1,
      unreadCount: 3,
      lastSeenReviewID: 100,
      lastSeenTimeCreated: 1_700_000_000,
    };
    const merged = mergeRouteUnreadHint(cachedChannel, 5, true);
    expect(merged).not.toBeNull();
    expect(merged?.unreadCount).toBe(5);

    const reviews = [
      reviewStub(101, 1_700_000_001),
      reviewStub(102, 1_700_000_002),
      reviewStub(103, 1_700_000_003),
      reviewStub(104, 1_700_000_004),
      reviewStub(105, 1_700_000_005),
    ];
    const strictUnreadCount = countStrictUnreadRows(merged!, reviews);
    const localUnreadRows = collectUnreadRowsForChannel(merged!, reviews);
    const reconciled = reconcileCanonicalUnreadCount({
      serverUnreadCount: merged!.unreadCount,
      strictUnreadCount,
      fallbackUnreadCount: Math.min(merged!.unreadCount, localUnreadRows.length),
    });
    expect(reconciled.canonicalUnreadCount).toBe(5);
    expect(
      shouldPatchUnreadCountInChannelsCache({
        currentUnreadCount: merged!.unreadCount,
        nextUnreadCount: reconciled.canonicalUnreadCount,
      }),
    ).toBe(false);
  });

  it('stays stable on cache-miss push entry after hydration', () => {
    const provisional = provisionalChannelForUnreadListHint(42, 4);
    const reviews = [
      reviewStub(101, 1_700_000_001),
      reviewStub(102, 1_700_000_002),
      reviewStub(103, 1_700_000_003),
      reviewStub(104, 1_700_000_004),
    ];
    const strictUnreadCount = countStrictUnreadRows(provisional, reviews);
    const localUnreadRows = collectUnreadRowsForChannel(provisional, reviews);
    const reconciledBeforeHydration = reconcileCanonicalUnreadCount({
      serverUnreadCount: provisional.unreadCount,
      strictUnreadCount,
      fallbackUnreadCount: Math.min(provisional.unreadCount, localUnreadRows.length),
    });
    expect(reconciledBeforeHydration.canonicalUnreadCount).toBe(4);

    const hydratedChannel: ChannelItem = { ...provisional };
    expect(
      shouldPatchUnreadCountInChannelsCache({
        currentUnreadCount: hydratedChannel.unreadCount,
        nextUnreadCount: reconciledBeforeHydration.canonicalUnreadCount,
      }),
    ).toBe(false);
  });

  it('does not allow first transient zero to collapse visible unread during entry', () => {
    const visibleUnread = 3;
    const canDropAfterFirstZero = canDowngradeNotificationEntryUnreadToZero({
      hasSeenProgress: false,
      consecutiveZeroSamples: 1,
    });
    expect(
      shouldHoldPositiveUnreadDuringNotificationEntry({
        guardActive: true,
        prevDisplayCount: visibleUnread,
        nextEffectiveUnread: 0,
        canDowngradeToZero: canDropAfterFirstZero,
      }),
    ).toBe(true);

    const canDropAfterSecondZero = canDowngradeNotificationEntryUnreadToZero({
      hasSeenProgress: false,
      consecutiveZeroSamples: 2,
    });
    expect(
      shouldHoldPositiveUnreadDuringNotificationEntry({
        guardActive: true,
        prevDisplayCount: visibleUnread,
        nextEffectiveUnread: 0,
        canDowngradeToZero: canDropAfterSecondZero,
      }),
    ).toBe(false);
  });
});

describe('estimateChannelDetailReviewRowHeight', () => {
  it('grows for long body text without a four-line cap', () => {
    const shortBody = reviewStub(1, 1_700_000_001, {
      reviewBody: 'short body',
      providerName: 'Google',
      locationName: 'Office',
      locationAddress: 'Main street',
    });
    const longBody = reviewStub(2, 1_700_000_002, {
      reviewBody: 'very long review body '.repeat(50),
      providerName: 'Google',
      locationName: 'Office',
      locationAddress: 'Main street',
    });

    const shortEstimate = estimateChannelDetailReviewRowHeight(shortBody);
    const longEstimate = estimateChannelDetailReviewRowHeight(longBody);

    expect(longEstimate).toBeGreaterThan(shortEstimate + 40);
  });
});

describe('buildChannelDetailListLayoutTables', () => {
  it('increases next-row offset when preceding row body is much longer', () => {
    const secondReview = reviewStub(20, 1_700_000_020, {
      reviewBody: 'second row',
      providerName: 'Google',
      locationName: 'Place B',
      locationAddress: 'Street B',
    });
    const sectionWithShortFirst: ChannelDetailSection[] = [
      {
        title: 'today',
        data: [
          reviewStub(10, 1_700_000_010, {
            reviewBody: 'short first row',
            providerName: 'Google',
            locationName: 'Place A',
            locationAddress: 'Street A',
          }),
          secondReview,
        ],
      },
    ];
    const sectionWithLongFirst: ChannelDetailSection[] = [
      {
        title: 'today',
        data: [
          reviewStub(10, 1_700_000_010, {
            reviewBody: 'very long first row '.repeat(60),
            providerName: 'Google',
            locationName: 'Place A',
            locationAddress: 'Street A',
          }),
          secondReview,
        ],
      },
    ];

    const shortTables = buildChannelDetailListLayoutTables(sectionWithShortFirst);
    const longTables = buildChannelDetailListLayoutTables(sectionWithLongFirst);

    // Flat index 2 is second data row: 0 header slot, 1 first row, 2 second row.
    expect(longTables.offsets[2]).toBeGreaterThan(shortTables.offsets[2]);
  });
});
