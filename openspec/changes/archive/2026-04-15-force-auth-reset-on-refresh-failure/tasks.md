## 1. Refresh Failure Terminal Handling

- [x] 1.1 Locate shared token refresh failure branch and classify terminal failure outcomes (refresh auth-denied, exhausted network retry, invalid refresh payload)
- [x] 1.2 Implement one idempotent auth hard-reset action call from terminal refresh failure path without adding revalidation or device unsubscribe side effects
- [x] 1.3 Ensure refresh success path remains unchanged (token update + request retry)

## 2. Auth Gate and Navigation Transition

- [x] 2.1 Wire forced auth reset state to root auth gate so app resolves directly to authorization flow
- [x] 2.2 Remove/avoid intermediate validation transitions for refresh-failure reset path
- [x] 2.3 Verify concurrent request behavior does not cause duplicate resets or navigation loops

## 3. Verification and Regression Coverage

- [x] 3.1 Add or update tests for forced reset on refresh 401/403 and terminal network/payload failures
- [x] 3.2 Add regression checks that no device unsubscribe and no extra revalidation is triggered by this path
- [x] 3.3 Validate startup and in-app protected request scenarios both land on authorization after terminal refresh failure
