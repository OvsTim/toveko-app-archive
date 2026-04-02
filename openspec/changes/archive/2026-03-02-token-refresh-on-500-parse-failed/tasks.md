## 1. Auth-failure detection

- [x] 1.1 Add a helper (or inline check) in `src/api/client.ts` that returns true when `error.response` has status 500 and body is a plain object with `cause === "parse failed"` and `error === "unathorized"`, using `error.response.data` and guarding for undefined/non-object
- [x] 1.2 Define a single “should attempt refresh?” condition: 401, or 500 with the parse-failed/unauthorized body; reuse it in the response interceptor so refresh is triggered for both cases

## 2. Response interceptor

- [x] 2.1 Replace the interceptor’s “reject unless 401” check with the new condition: attempt refresh when (status is 401 OR (status is 500 AND body matches parse-failed/unauthorized)) and the request is not a refresh request and a refresh key exists; otherwise reject
- [x] 2.2 Leave the rest of the interceptor unchanged (refresh call, token update, retry with new token)
