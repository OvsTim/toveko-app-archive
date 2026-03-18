import React from 'react';
import TestRenderer from 'react-test-renderer';

import type { ReviewItem } from '../src/api/types/review';
import { ReviewCard } from '../src/components/ReviewCard/ReviewCard';

function collectStrings(node: unknown, acc: string[] = []): string[] {
  if (node == null) return acc;
  if (typeof node === 'string' || typeof node === 'number') {
    acc.push(String(node));
    return acc;
  }
  if (Array.isArray(node)) {
    node.forEach((child) => collectStrings(child, acc));
    return acc;
  }
  if (typeof node === 'object') {
    // Walk the entire JSON tree. react-test-renderer stores text inside nested `children`,
    // but the exact shape depends on RN mocks, so be defensive.
    Object.values(node).forEach((value) => collectStrings(value, acc));
  }
  return acc;
}

function makeReview(userName?: string | null): ReviewItem {
  const reviewBase: Record<string, unknown> = {
    reviewID: 1,
    time_created_raw: 0,
    timezone: 'UTC',
    providerSign: 'sign',
    providerName: 'Provider',
    locationName: 'Cafe',
    locationAddress: 'Street 1',
    userUrl: 'https://example.com',
    reviewBody: 'Body',
    reviewUrl: 'https://example.com/review',
    answerId: 'answer',
    placeId: 'place',
    providerIdReview: 'provider-review',
    telegramID: 'telegram',
    accountID: 1,
    clientID: 1,
    ownerId: 1,
    rating: 5,
    telegramSendRatingPack: 0,
    isTeam: false,
    id_location: 0,
    channels_settings_id: 0,
    id_channel: 0,
    id_place: 0,
    createdAt: '01/01/2025 10:00',
    ratingView: '5',
    message: '',
    answerUrl: '',
  };

  // Omit the key entirely for the “missing userName” scenario.
  if (userName !== undefined) {
    reviewBase.userName = userName;
  }

  return reviewBase as unknown as ReviewItem;
}

test('ReviewCard hides “Автор:” when userName is missing', () => {
  const review = makeReview(undefined);
  let renderer: TestRenderer.ReactTestRenderer | null = null;
  TestRenderer.act(() => {
    renderer = TestRenderer.create(<ReviewCard review={review} />);
  });
  const json = renderer.toJSON();

  const strings = collectStrings(json);
  expect(strings).not.toContain('Автор:');
});

test('ReviewCard hides “Автор:” when userName is empty', () => {
  const review = makeReview('');
  let renderer: TestRenderer.ReactTestRenderer | null = null;
  TestRenderer.act(() => {
    renderer = TestRenderer.create(<ReviewCard review={review} />);
  });
  const json = renderer.toJSON();

  const strings = collectStrings(json);
  expect(strings).not.toContain('Автор:');
});

test('ReviewCard hides “Автор:” when userName is whitespace-only', () => {
  const review = makeReview('   ');
  let renderer: TestRenderer.ReactTestRenderer | null = null;
  TestRenderer.act(() => {
    renderer = TestRenderer.create(<ReviewCard review={review} />);
  });
  const json = renderer.toJSON();

  const strings = collectStrings(json);
  expect(strings).not.toContain('Автор:');
});

test('ReviewCard shows “Автор:” when userName is non-empty', () => {
  const review = makeReview('Ivan');
  let renderer: TestRenderer.ReactTestRenderer | null = null;
  TestRenderer.act(() => {
    renderer = TestRenderer.create(<ReviewCard review={review} />);
  });
  const json = renderer.toJSON();

  const strings = collectStrings(json);
  expect(strings).toContain('Автор:');
  expect(strings).toContain('Ivan');
});

