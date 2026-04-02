# Spec: App Navigation

## ADDED Requirements

### Requirement: Root stack navigator

The app SHALL use a single root navigator implemented with React Navigation native stack (createNativeStackNavigator). The root SHALL contain exactly the screens: Auth, Channels, Profile, ChannelDetail, ChannelInfo. The app SHALL NOT use tabs or drawer at root level.

#### Scenario: App uses native stack only

- **WHEN** the app is running
- **THEN** the root navigator is a native stack and all five screens are registered on that stack

### Requirement: Unauthenticated flow shows Auth only

When the user is not authenticated, the app SHALL show only the Auth screen. The initial route of the root stack SHALL be Auth and the user SHALL NOT be able to navigate to Channels, Profile, ChannelDetail, or ChannelInfo without authenticating.

#### Scenario: Cold start unauthenticated

- **WHEN** the app starts and the user is not authenticated
- **THEN** the Auth screen is displayed and no other screen is reachable

### Requirement: Post-auth flow shows Channels

When the user successfully completes login on the Auth screen, the app SHALL transition to the Channels screen. Channels SHALL become the main screen (top of stack) and the user SHALL be able to navigate to Profile, ChannelDetail, and ChannelInfo from Channels.

#### Scenario: Login success transitions to Channels

- **WHEN** the user submits valid credentials on the Auth screen and login succeeds
- **THEN** the app displays the Channels screen as the current screen

### Requirement: Navigation from Channels to Profile, ChannelDetail, ChannelInfo

From the Channels screen, the user SHALL be able to navigate to Profile, to ChannelDetail (with a channel identifier parameter), and to ChannelInfo. Navigation SHALL be stack push; back from each of these screens SHALL return to Channels (or previous screen in stack).

#### Scenario: Navigate to Profile from Channels

- **WHEN** the user performs the action that opens Profile from Channels
- **THEN** the Profile screen is pushed onto the stack and is displayed

#### Scenario: Navigate to ChannelDetail with channelId

- **WHEN** the user performs the action that opens a channel detail (e.g. tap on a channel)
- **THEN** the ChannelDetail screen is pushed with a channelId (or equivalent) parameter and is displayed

#### Scenario: Navigate to ChannelInfo from Channels

- **WHEN** the user performs the action that opens Channel info from Channels
- **THEN** the ChannelInfo screen is pushed onto the stack and is displayed

#### Scenario: Back from secondary screen

- **WHEN** the user is on Profile, ChannelDetail, or ChannelInfo and triggers back
- **THEN** the stack pops and the previous screen (e.g. Channels) is displayed

### Requirement: Typed navigation and params

The root stack SHALL have a TypeScript param list (RootStackParamList) defining route names and params. Auth, Channels, and Profile SHALL have no required params. ChannelDetail SHALL have a required channelId (or equivalent) param. ChannelInfo MAY have optional params. Screens that receive params SHALL use typed route and navigation props.

#### Scenario: ChannelDetail receives channelId

- **WHEN** navigation to ChannelDetail is performed
- **THEN** a channelId (or equivalent) is passed and ChannelDetail screen can read it from route params in a type-safe way

### Requirement: Draft screens present

The app SHALL include placeholder (draft) implementations for ChannelsScreen, ProfileScreen, ChannelDetailScreen, and ChannelInfoScreen. Each SHALL be a screen component that can be registered in the root stack and SHALL display at least a title or minimal content sufficient to confirm the screen is shown. ChannelDetailScreen SHALL display the received channelId (or equivalent).

#### Scenario: Draft screens render

- **WHEN** the user navigates to Channels, Profile, ChannelDetail, or ChannelInfo
- **THEN** the corresponding draft screen component is rendered and visible content (e.g. title or channelId) is shown
