import type { ChannelItem } from '@api/types/channel';
import type { ReviewItem } from '@api/types/review';
import {
  buildUnreadBaselineSignature,
  canAutoConsumeUnreadWithoutDirectionalScroll,
  collectUnreadRowsForChannel,
  normalizeChannelIdParam,
  reconcileUnreadDisplayCountOnBaselineChange,
} from './unreadBadgeLifecycle';

function reviewStub(reviewID: number, time_created_raw: number): ReviewItem {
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
});
