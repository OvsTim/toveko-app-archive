## Context

The repository contains a React Native app where iOS native project metadata still uses the project name `tovecoapp`. The requested target is `Toweco`, and scope is intentionally narrow: iOS project/workspace and iOS scheme naming only. Android configuration, app display name, and product branding shown to users are out of scope.

This change is primarily a native iOS configuration consistency update. The design must avoid runtime behavior changes and keep Xcode/CocoaPods integration functional after rename.

## Goals / Non-Goals

**Goals:**
- Rename the iOS project/container name from `tovecoapp` to `Toweco` in project-level iOS artifacts.
- Rename iOS schemes that still reference `tovecoapp` so project identity is consistent in Xcode.
- Keep iOS build behavior equivalent before and after the rename.
- Preserve compatibility with React Native iOS tooling (Xcode workspace usage and Pod integration).
- Ensure generated paths and references resolve without manual patch-up steps post-rename.

**Non-Goals:**
- Changing app display name (`CFBundleDisplayName`) or any user-facing branding strings.
- Renaming Android project/package/module configuration.
- Refactoring React Native JavaScript/TypeScript code or changing runtime logic.
- Introducing new dependencies or architectural patterns.

## Decisions

1. Rename at the iOS project/workspace layer, not at app branding layer.  
   - Rationale: the request targets the native project identity only; changing branding would broaden scope and risk regressions.  
   - Alternative considered: include display name updates in the same change. Rejected to keep boundaries clear and testable.

2. Update all iOS references that derive from the project/container name in one coordinated pass.  
   - Rationale: partial renames commonly break Xcode references, Pod integration, or script phase paths.  
   - Alternative considered: minimal selective rename only in one file. Rejected because it is fragile and likely to leave broken pointers.

3. Rename iOS schemes that include the old project name while keeping unrelated scheme behavior unchanged.  
   - Rationale: scheme naming is part of iOS project identity and was explicitly requested to be renamed as well.  
   - Alternative considered: keep existing scheme names for minimal change. Rejected because it leaves inconsistent naming after project rename.

4. Keep bundle identifier and product naming unchanged unless required solely to keep the project buildable.  
   - Rationale: identifiers can impact provisioning/distribution and are not part of the requested rename scope.  
   - Alternative considered: full iOS naming normalization (project, product, bundle IDs). Rejected due to higher migration risk.

## Risks / Trade-offs

- [Broken file/path references after rename] -> Validate project opens in Xcode and iOS build resolves all project references.
- [Pod workspace desync due to renamed project paths] -> Re-run pod install workflow and verify workspace/project linkage.
- [Accidental user-facing name changes] -> Explicitly avoid edits to display name/localized app name keys.
- [Hidden local scripts or tooling references to old iOS project name] -> Search repository for `tovecoapp` references and update only iOS-project-level entries.

## Migration Plan

1. Apply the iOS project/workspace rename from `tovecoapp` to `Toweco` and update dependent iOS references.
2. Reinstall iOS dependencies if needed (`pod install`) so workspace metadata is consistent.
3. Build/run iOS target to confirm no broken references.
4. If issues appear, rollback by restoring renamed iOS project/workspace files and paths in one revert commit.

## Open Questions

- None currently.
