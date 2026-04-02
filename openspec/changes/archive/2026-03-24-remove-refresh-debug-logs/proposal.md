## Why

Temporary refresh debug logs are currently emitted on protected requests and refresh retries. They add noise to console output and can expose token-related data in development logs.

## What Changes

- Remove transient `console.warn` debug output from API auth/refresh interceptors.
- Keep refresh behavior and request contracts unchanged.
- Preserve existing test coverage for refresh and retry behavior after log cleanup.

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `api-token-refresh`: Remove debug logging side-effects from refresh flow while preserving functional behavior.

## Impact

- Affected code: `src/api/client.ts`.
- No API contract changes.
- No new dependencies.
