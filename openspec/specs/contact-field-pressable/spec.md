## Purpose

Define how `Контакт` values in review cards become actionable for supported contact formats.

## Requirements

### Requirement: Pressable contact value
The system SHALL render the `Контакт` field value as pressable only when the value is recognized as a supported contact type (email or phone number).

#### Scenario: Supported contact is shown as actionable
- **WHEN** a review card has `Контакт` value that matches email or phone validation
- **THEN** the value is rendered as a pressable element in the contact row

#### Scenario: Unsupported contact stays plain text
- **WHEN** a review card has `Контакт` value that does not match supported validation
- **THEN** the value is rendered as non-pressable text

### Requirement: Open email contacts
The system MUST open valid email contact values through a `mailto:` URL using the platform default handler.

#### Scenario: Press on valid email contact
- **WHEN** user presses a `Контакт` value validated as email
- **THEN** the app opens the default email application with `mailto:<contact>`

### Requirement: Open phone contacts
The system MUST open valid phone contact values through a `tel:` URL using the platform default handler.

#### Scenario: Press on valid phone contact
- **WHEN** user presses a `Контакт` value validated as phone
- **THEN** the app opens the default phone application with `tel:<normalized-phone>`
