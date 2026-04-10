import {
  buildUnreadBaselineSignature,
  canAutoConsumeUnreadWithoutDirectionalScroll,
} from './unreadBadgeLifecycle';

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
