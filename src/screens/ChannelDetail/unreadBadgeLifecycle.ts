export const MAX_AUTO_CONSUME_UNREAD_AFTER_INITIAL_SCROLL = 5;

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
