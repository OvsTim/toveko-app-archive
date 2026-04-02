# Spec: Screen focus network refetch

## ADDED Requirements

### Requirement: Refetch queries from network on screen focus

When a screen that displays data from one or more TanStack Query queries gains focus (React Navigation focus), the app SHALL trigger a refetch from the network for each of those queries. The refetch MUST result in a network request; serving only from cache without a request does not satisfy this requirement.

#### Scenario: User navigates to Channels screen

- **WHEN** the Channels screen gains focus (e.g. user taps Channels in tab or navigates back to it)
- **THEN** the channels list query is refetched from the network (e.g. `useChannelsList` refetch is called)

#### Scenario: User navigates to Profile screen

- **WHEN** the Profile screen gains focus
- **THEN** the user info query is refetched from the network (e.g. `useUserInfo` refetch is called)

#### Scenario: User navigates to Channel Detail screen

- **WHEN** the Channel Detail screen gains focus
- **THEN** the queries used for that screen’s primary data (e.g. reviews, and any channel accounts/places used on the screen) are refetched from the network

#### Scenario: Refetch uses network

- **WHEN** a refetch is triggered by screen focus
- **THEN** the request is sent over the network (not satisfied by returning cached data without a new request)

### Requirement: Focus-triggered refetch is consistent across screens

Every screen that uses query data for its primary content SHALL use the same pattern to refetch that data on focus (e.g. `useFocusEffect` and the query’s `refetch`), so behavior is predictable.

#### Scenario: New screen with query data

- **WHEN** a new screen is added that displays data from a `useQuery` hook
- **THEN** that screen’s controller SHALL trigger refetch of that query when the screen gains focus, following the same pattern as existing screens
