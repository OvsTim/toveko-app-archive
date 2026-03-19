import { stabilizeChannelInfoScrollOffset } from './stabilizeChannelInfoScrollOffset';

describe('stabilizeChannelInfoScrollOffset', () => {
  it('keeps forward movement unchanged', () => {
    expect(stabilizeChannelInfoScrollOffset(80, 60)).toBe(80);
    expect(stabilizeChannelInfoScrollOffset(60, 60)).toBe(60);
  });

  it('ignores small backward spikes', () => {
    expect(stabilizeChannelInfoScrollOffset(90, 100)).toBe(100);
    expect(stabilizeChannelInfoScrollOffset(86, 100)).toBe(100);
  });

  it('allows larger backward movement', () => {
    expect(stabilizeChannelInfoScrollOffset(80, 100)).toBe(80);
    expect(stabilizeChannelInfoScrollOffset(10, 50)).toBe(10);
  });

  it('passes through offsets at top so header can re-expand', () => {
    expect(stabilizeChannelInfoScrollOffset(0, 60)).toBe(0);
    expect(stabilizeChannelInfoScrollOffset(1, 60)).toBe(1);
  });

  it('supports custom thresholds', () => {
    expect(
      stabilizeChannelInfoScrollOffset(82, 100, {
        backwardIgnoreThresholdPx: 20,
      })
    ).toBe(100);
    expect(
      stabilizeChannelInfoScrollOffset(81, 100, {
        backwardIgnoreThresholdPx: 10,
      })
    ).toBe(81);
  });
});
