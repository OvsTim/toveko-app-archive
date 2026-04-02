# Register screen – spec

## Purpose

Define requirements for the Auth register entry and the Register screen flow.


## Requirements

### Requirement: Register entry on Auth screen

The Auth (start) screen SHALL show a "Регистрация" (Register) button below the "Войти" (Login) button. Layout SHALL match Figma (node 9769-919): horizontal padding 16px; margin between title and top input 40px; margin between inputs 8px; margin between password input and button 24px; gap between Login and Register buttons 2px. The Register button SHALL use Ghost variant and XLarge size (or equivalent) and full width. Content SHALL be vertically centered when space allows and the screen SHALL remain keyboard avoidable (e.g. KeyboardAvoidingView with ScrollView). The Login button SHALL be disabled on initial screen load, and SHALL become enabled only when login and password are both filled and both inputs are not in error state.

#### Scenario: User opens Auth screen

- **WHEN** the user is on the Auth screen  
- **THEN** the title "Авторизация", Login and Password inputs, "Войти" button, and "Регистрация" button are visible  
- **AND** margin between title and first input is 40px, margin between inputs is 8px, between password input and button is 24px, between the two buttons 2px  
- **AND** content is centered and the layout adjusts when the keyboard is shown  

#### Scenario: User taps Register on Auth screen

- **WHEN** the user taps "Регистрация" on the Auth screen  
- **THEN** the app navigates to the Register screen  

#### Scenario: Login button initial state

- **WHEN** the user opens the Auth screen with empty login and password fields  
- **THEN** the "Войти" button is disabled  

#### Scenario: Login button becomes enabled

- **WHEN** the user fills login and password fields  
- **AND** both inputs are not in error state  
- **THEN** the "Войти" button is enabled  

---

### Requirement: Register screen content and header

The Register screen SHALL use the same header styling as the Profile screen (custom header with back button and title "Регистрация", same visual style). The header background SHALL be #F5F5F5. The screen content area background SHALL be #FFFFFF. The screen SHALL show body copy aligned to the top with top margin 20px, explaining that self-registration is unavailable and that the user must send a request to support@toweco.ru, including company name, full name, and contact; and that the team responds during business hours. The "Запросить доступ" button SHALL be aligned to the bottom of the content area with bottom offset equal to safe area bottom inset + 16px.

#### Scenario: User lands on Register screen

- **WHEN** the user navigates to the Register screen  
- **THEN** the header shows the same style as Profile (back control and title "Регистрация") with background #F5F5F5  
- **AND** the content area has background #FFFFFF  
- **AND** the body text is visible with top margin 20px and the support email support@toweco.ru in the copy  
- **AND** the "Запросить доступ" button is at the bottom with offset from the bottom edge equal to safe area bottom inset + 16px  

#### Scenario: User goes back from Register screen

- **WHEN** the user taps the header back control on the Register screen  
- **THEN** the app navigates back to the previous screen (Auth)  

---

### Requirement: Request access button opens email

The Register screen SHALL show a primary button labeled "Запросить доступ". Tapping it SHALL open the default email client with recipient support@toweco.ru (mailto link from caption).

#### Scenario: User taps Запросить доступ

- **WHEN** the user taps "Запросить доступ" on the Register screen  
- **THEN** the system opens the default mail client with a new message to support@toweco.ru  
