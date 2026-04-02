## 1. Navigation

- [x] 1.1 Add `resetRootToChannels()` in `src/navigation/rootRef.ts` that dispatches `CommonActions.reset` with route `Channels`, guarded by `navigationRef.isReady()`
- [x] 1.2 Export `resetRootToChannels` from `src/navigation/index.ts`

## 2. Login success flow

- [x] 2.1 In `src/query/hooks/auth.ts`, inside `useLogin` mutation `onSuccess`, call `setTimeout(() => resetRootToChannels(), 0)` (after or alongside existing `queryClient.invalidateQueries`)
