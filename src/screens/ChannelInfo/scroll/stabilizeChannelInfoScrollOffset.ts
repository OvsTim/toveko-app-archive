const DEFAULT_BACKWARD_IGNORE_THRESHOLD_PX = 15;
const TOP_REEXPAND_THRESHOLD_PX = 1;

type StabilizeOptions = {
  backwardIgnoreThresholdPx?: number;
  topReexpandThresholdPx?: number;
};

export function stabilizeChannelInfoScrollOffset(
  rawOffsetY: number,
  previousOffsetY: number,
  options: StabilizeOptions = {},
): number {
  const {
    backwardIgnoreThresholdPx = DEFAULT_BACKWARD_IGNORE_THRESHOLD_PX,
    topReexpandThresholdPx = TOP_REEXPAND_THRESHOLD_PX,
  } = options;

  if (rawOffsetY <= topReexpandThresholdPx) {
    return rawOffsetY;
  }

  const backwardDelta = previousOffsetY - rawOffsetY;
  if (backwardDelta > 0 && backwardDelta <= backwardIgnoreThresholdPx) {
    return previousOffsetY;
  }

  return rawOffsetY;
}
