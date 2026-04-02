## Context

The application currently connects to the development backend server at `https://dev.app.toweco.ru/api/v1/app`. To point the application to the production/main environment, the base URL must be updated to use `app.toweco.ru`.

## Goals / Non-Goals

**Goals:**
- Update the `BASE_URL` in the API client to point to the `https://app.toweco.ru/api/v1/app` endpoint.
- Ensure all API requests route to the new URL correctly.

**Non-Goals:**
- Implementing a dynamic environment switching mechanism (e.g., using `.env` files to switch between staging and production). We are simply updating the current static value.

## Decisions

- **Direct update in `src/api/client.ts`**: The `BASE_URL` constant will be updated directly from `https://dev.app.toweco.ru/api/v1/app` to `https://app.toweco.ru/api/v1/app`.
  - *Rationale*: The URL is currently hardcoded. Changing it directly is the simplest approach and maintains the current architectural pattern. 

## Risks / Trade-offs

- **[Risk] Session Invalidation** → Users might be logged out if the session tokens from the development environment are invalid in the new environment. *Mitigation*: This is expected and acceptable when switching backend environments; users will just need to log in again.
- **[Risk] Hardcoded Configuration** → The environment remains hardcoded, making it slightly cumbersome to test against development in the future. *Mitigation*: This is outside the scope of this simple change. A dedicated multi-environment setup could be introduced later if necessary.
