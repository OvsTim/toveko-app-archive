import {
  didTransitionToChannelInfoTopBoundary,
  isChannelInfoTopBoundaryReached,
} from './channelInfoTopBoundary';

describe('channelInfoTopBoundary', () => {
  describe('isChannelInfoTopBoundaryReached', () => {
    it('treats values <= epsilon as top', () => {
      expect(isChannelInfoTopBoundaryReached(0)).toBe(true);
      expect(isChannelInfoTopBoundaryReached(0.1)).toBe(true);
      expect(isChannelInfoTopBoundaryReached(0.5)).toBe(true);
      expect(isChannelInfoTopBoundaryReached(0.5001)).toBe(false);
    });
  });

  describe('didTransitionToChannelInfoTopBoundary', () => {
    it('detects transition from > epsilon to <= epsilon', () => {
      expect(didTransitionToChannelInfoTopBoundary(1, 0)).toBe(true);
      expect(didTransitionToChannelInfoTopBoundary(0.6, 0.4)).toBe(true);
    });

    it('does not trigger when already at top', () => {
      expect(didTransitionToChannelInfoTopBoundary(0.4, 0)).toBe(false);
      expect(didTransitionToChannelInfoTopBoundary(0.5, 0)).toBe(false);
    });

    it('does not trigger when next is not at top', () => {
      expect(didTransitionToChannelInfoTopBoundary(1, 0.6)).toBe(false);
    });
  });
});

