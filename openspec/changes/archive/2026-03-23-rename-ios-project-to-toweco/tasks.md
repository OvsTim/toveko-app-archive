## 1. Prepare iOS rename scope

- [x] 1.1 Inventory all `tovecoapp` references under `ios/` and classify each as project/workspace/scheme, build setting, or out-of-scope branding/config.
- [x] 1.2 Confirm and document exact in-scope files for iOS project/workspace/scheme rename and out-of-scope files (display name, Android).

## 2. Apply iOS project and scheme rename

- [x] 2.1 Rename iOS project container and related project/workspace metadata from `tovecoapp` to `Toweco`.
- [x] 2.2 Rename iOS scheme entries that include `tovecoapp` to `Toweco` naming while preserving scheme behavior.
- [x] 2.3 Update iOS references affected by renamed files/paths so project links remain valid.

## 3. Reconcile iOS tooling and dependencies

- [x] 3.1 Re-run iOS dependency/workspace generation steps (`pod install` if required) after rename.
- [x] 3.2 Resolve any generated workspace or project reference issues introduced by the rename.

## 4. Validate behavior and scope boundaries

- [ ] 4.1 Build/run iOS target to verify there are no missing-path or missing-reference errors tied to old `tovecoapp` naming.
- [x] 4.2 Verify app display name and Android project configuration remain unchanged.
- [x] 4.3 Re-scan repository for stale iOS-level `tovecoapp` references and fix only remaining in-scope items.

## 5. Finalize change record

- [x] 5.1 Update change artifacts if implementation details differ from design/specs.
- [ ] 5.2 Mark completed tasks and prepare the change for implementation verification/archive workflow.
