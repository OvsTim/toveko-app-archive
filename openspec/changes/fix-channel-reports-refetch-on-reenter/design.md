## Context

The Reports channel detail screen currently depends on data fetched during the first entry path, and does not consistently re-trigger the fetch when the user leaves and re-enters the same reporting channel. This creates stale report state in normal navigation flows where users switch between screens and return to the channel.

The change is limited to refresh behavior for report data and must not alter navigation targets, report actions, or the existing screen layout.

## Goals / Non-Goals

**Goals:**
- Define a deterministic trigger for fetching reports whenever the Reports channel detail screen is entered again.
- Keep fetch behavior consistent across iOS and Android for back/forward navigation and tab/screen focus transitions.
- Preserve current UI structure while improving data freshness guarantees.

**Non-Goals:**
- Redesigning the Reports channel detail UI.
- Changing report upload/download API contracts.
- Introducing background polling or periodic auto-refresh.

## Decisions

- **Use screen focus/re-entry as the refresh trigger.**  
  Refetch runs when the Reports detail screen becomes active for a given `channelId`, including returning from another screen. This directly maps to user expectation: opening the channel again should show latest reports.

- **Keep initial-load and re-entry logic in one controller path.**  
  A single fetch entry point avoids divergence between first render and repeated focus events, reducing the chance of regressions where one path is updated and the other is not.

- **Do not gate refetch on in-memory cache age in this change.**  
  The bug is about missing re-request, so deterministic re-entry fetch is preferred over heuristic staleness checks. This is simpler, easier to test, and avoids under-refresh edge cases.

- **Alternative considered: explicit manual refresh only.**  
  Rejected because it pushes data freshness responsibility to users and does not address the current navigation regression.

## Risks / Trade-offs

- **More frequent network calls on rapid re-entry** -> Keep current loading/error handling and avoid duplicate parallel requests in controller logic.
- **Perceived flicker while refreshing existing content** -> Preserve existing UI state strategy; render previous data while refresh is in progress where current behavior allows.
- **Navigation lifecycle differences across platforms** -> Validate focus-based trigger on both iOS and Android navigation flows.
