## Context

`src/api/client.ts` contains `console.warn` calls added for troubleshooting auth refresh failures. These logs are no longer needed after stabilizing refresh behavior and they pollute runtime output.

## Goals / Non-Goals

**Goals:**
- Remove refresh debug logs from request/response interceptors.
- Keep runtime behavior identical for auth headers, refresh triggers, and retries.

**Non-Goals:**
- No change to refresh trigger conditions.
- No change to retry/in-flight logic.
- No logging framework migration.

## Decisions

- Delete only `console.warn` statements that print auth/refresh debug data.
- Do not alter control flow around token reads, refresh request, and retry request patching.
- Re-run targeted refresh tests to confirm no functional regression.

## Risks / Trade-offs

- [Risk] Removing logs can reduce immediate visibility in future debugging.  
  → Mitigation: rely on deterministic tests and reintroduce scoped logging only when needed behind explicit debug gates.
