## Purpose

TBD

## Requirements

### Requirement: iOS project container is renamed to Toweco
The system SHALL rename the iOS project container from `tovecoapp` to `Toweco` across iOS project and workspace metadata so the native project identity is consistent.

#### Scenario: Project metadata references Toweco
- **WHEN** the change is applied
- **THEN** iOS project/workspace metadata references `Toweco` instead of `tovecoapp` for project-container naming
### Requirement: iOS schemes follow renamed project identity
The system SHALL rename iOS schemes that include `tovecoapp` so scheme names align with the renamed iOS project identity `Toweco`.

#### Scenario: Scheme names are consistent
- **WHEN** developers list or open iOS schemes after the rename
- **THEN** scheme names that previously used `tovecoapp` use `Toweco` naming
### Requirement: Rename does not change app display naming or Android project settings
The system MUST keep this change scoped to iOS project-level naming and MUST NOT modify app display name/user-facing branding strings or Android project configuration.

#### Scenario: Scope boundaries are preserved
- **WHEN** the rename is completed
- **THEN** app display name values and Android project settings remain unchanged
### Requirement: iOS build references remain valid after rename
The system SHALL update iOS project-level references affected by the rename so the iOS target can be built without broken project-name links.

#### Scenario: iOS project remains buildable
- **WHEN** developers run the standard iOS build workflow after the rename
- **THEN** build configuration resolves renamed project/workspace/scheme references without missing-path or missing-reference errors caused by `tovecoapp` naming
