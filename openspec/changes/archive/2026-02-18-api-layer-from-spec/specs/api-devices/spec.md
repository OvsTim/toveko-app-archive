# Spec: API Devices (device endpoints)

## ADDED Requirements

### Requirement: Device save endpoint

The system SHALL expose a function that sends POST /device/save with body { platform, pushToken }. The request SHALL use the global API client (which attaches Authorization and X-Account-Id from the store). The function SHALL accept typed request parameters and SHALL treat 204 No Content as success.

#### Scenario: Save device with platform and push token

- **WHEN** a caller invokes the device save function with platform and pushToken
- **THEN** the system SHALL send POST /device/save with that JSON body and SHALL resolve on 204

### Requirement: Device get by ID endpoint

The system SHALL expose a function that sends GET /device/:deviceID with deviceID in the path. The response SHALL be parsed with the device response schema and SHALL return the typed device object.

#### Scenario: Get device by id

- **WHEN** a caller invokes the get device function with a device ID
- **THEN** the system SHALL send GET /device/:id and SHALL return the parsed device (id, accountID, platform, pushToken, createdAt, updatedAt)

### Requirement: Device update by ID endpoint

The system SHALL expose a function that sends PUT /device/:deviceID with body { platform, pushToken }. The function SHALL treat 204 No Content as success.

#### Scenario: Update device by id

- **WHEN** a caller invokes the device update function with deviceID, platform, and pushToken
- **THEN** the system SHALL send PUT /device/:deviceID with the body and SHALL resolve on 204

### Requirement: Device delete by ID endpoint

The system SHALL expose a function that sends DELETE /device/:deviceID. The function SHALL treat 204 No Content as success.

#### Scenario: Delete device by id

- **WHEN** a caller invokes the device delete function with a device ID
- **THEN** the system SHALL send DELETE /device/:deviceID and SHALL resolve on 204

### Requirement: All device requests use global client and types

All device API functions SHALL use the global axios instance (per api-client). Request and response shapes SHALL use the types defined in the api-types capability.

#### Scenario: Device module uses shared client

- **WHEN** any device API function is called
- **THEN** the request SHALL go through the global API client and SHALL receive the same interceptors (auth, refresh on 401)
