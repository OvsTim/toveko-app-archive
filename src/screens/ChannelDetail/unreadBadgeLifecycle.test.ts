import {
  maxReviewIdInList,
  shouldClearUnreadMarkerAfterReviewsRefetch,
  shouldReanchorUnreadMarkerAfterRefetch,
} from './unreadBadgeLifecycle';
import type { ReviewItem } from '@api/types/review';

function review(id: number): ReviewItem {
  return {
    reviewID: id,
    createdAt: new Date().toISOString(),
    time_created_raw: null,
  } as ReviewItem;
}

describe('maxReviewIdInList', () => {
  it('returns null for empty list', () => {
    expect(maxReviewIdInList([])).toBeNull();
  });

  it('returns the largest reviewID', () => {
    expect(maxReviewIdInList([review(3), review(10), review(5)])).toBe(10);
  });
});

describe('shouldReanchorUnreadMarkerAfterRefetch', () => {
  it('is false without unread rows', () => {
    expect(
      shouldReanchorUnreadMarkerAfterRefetch({
        prevMaxReviewId: 1,
        nextMaxReviewId: 9,
        hasUnreadRows: false,
      }),
    ).toBe(false);
  });

  it('is false when prev max is unknown', () => {
    expect(
      shouldReanchorUnreadMarkerAfterRefetch({
        prevMaxReviewId: null,
        nextMaxReviewId: 9,
        hasUnreadRows: true,
      }),
    ).toBe(false);
  });

  it('is false when next max is unknown', () => {
    expect(
      shouldReanchorUnreadMarkerAfterRefetch({
        prevMaxReviewId: 5,
        nextMaxReviewId: null,
        hasUnreadRows: true,
      }),
    ).toBe(false);
  });

  it('is false when tail did not grow', () => {
    expect(
      shouldReanchorUnreadMarkerAfterRefetch({
        prevMaxReviewId: 10,
        nextMaxReviewId: 10,
        hasUnreadRows: true,
      }),
    ).toBe(false);
  });

  it('is true when tail grew and unread remain', () => {
    expect(
      shouldReanchorUnreadMarkerAfterRefetch({
        prevMaxReviewId: 10,
        nextMaxReviewId: 11,
        hasUnreadRows: true,
      }),
    ).toBe(true);
  });
});

describe('shouldClearUnreadMarkerAfterReviewsRefetch', () => {
  it('clears when there are no unread rows', () => {
    expect(
      shouldClearUnreadMarkerAfterReviewsRefetch({
        hasUnreadRows: false,
        prevMaxReviewId: 10,
        nextMaxReviewId: 10,
        initialUnreadReviewId: 3,
        expectedFirstUnreadReviewId: null,
      }),
    ).toBe(true);
  });

  it('clears when tail grew', () => {
    expect(
      shouldClearUnreadMarkerAfterReviewsRefetch({
        hasUnreadRows: true,
        prevMaxReviewId: 10,
        nextMaxReviewId: 12,
        initialUnreadReviewId: 5,
        expectedFirstUnreadReviewId: 5,
      }),
    ).toBe(true);
  });

  it('clears when first-unread id changed without tail growth', () => {
    expect(
      shouldClearUnreadMarkerAfterReviewsRefetch({
        hasUnreadRows: true,
        prevMaxReviewId: 10,
        nextMaxReviewId: 10,
        initialUnreadReviewId: 5,
        expectedFirstUnreadReviewId: 7,
      }),
    ).toBe(true);
  });

  it('keeps marker when unread, same tail, same first-unread', () => {
    expect(
      shouldClearUnreadMarkerAfterReviewsRefetch({
        hasUnreadRows: true,
        prevMaxReviewId: 10,
        nextMaxReviewId: 10,
        initialUnreadReviewId: 5,
        expectedFirstUnreadReviewId: 5,
      }),
    ).toBe(false);
  });

  it('keeps marker when anchor not yet set', () => {
    expect(
      shouldClearUnreadMarkerAfterReviewsRefetch({
        hasUnreadRows: true,
        prevMaxReviewId: 10,
        nextMaxReviewId: 10,
        initialUnreadReviewId: null,
        expectedFirstUnreadReviewId: 5,
      }),
    ).toBe(false);
  });
});
