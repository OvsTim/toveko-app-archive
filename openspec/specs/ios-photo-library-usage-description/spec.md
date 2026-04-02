# ios-photo-library-usage-description Specification

## Purpose
TBD - created by archiving change add-nsphotolibraryusagedescription. Update Purpose after archive.
## Requirements
### Requirement: iOS Photo Library usage description exists
The system SHALL include `NSPhotoLibraryUsageDescription` in `ios/tovecoApp/Info.plist` with a non-empty, user-facing explanation in Russian.

#### Scenario: App needs Photo Library access for saving shared content
- **WHEN** iOS shows a permission dialog related to Photo Library access
- **THEN** the dialog text contains the value of `NSPhotoLibraryUsageDescription`

