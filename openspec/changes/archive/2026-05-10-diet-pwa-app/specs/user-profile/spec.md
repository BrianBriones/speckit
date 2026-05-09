## ADDED Requirements

### Requirement: User profile is persisted in localStorage
The system SHALL store the user profile in the browser's `localStorage` under the key `dietai_profile`. A composable `useProfile` SHALL provide reactive read/write access to this data.

#### Scenario: Save profile
- **WHEN** the user fills in the profile form and submits
- **THEN** the profile object is serialized to JSON and saved to `localStorage["dietai_profile"]`

#### Scenario: Load profile on page refresh
- **WHEN** the user returns to the application after a page refresh
- **THEN** the profile composable reads `localStorage["dietai_profile"]` and restores the reactive state

#### Scenario: No profile saved yet
- **WHEN** `localStorage["dietai_profile"]` is null or undefined
- **THEN** the composable returns a default empty profile with `goal: "maintain"` and empty arrays

### Requirement: Profile endpoint proxies client localStorage data
The system SHALL expose `GET /api/user/profile` and `PUT /api/user/profile` endpoints. In the MVP, these endpoints act as a pass-through and the actual persistence is handled client-side; the server validates the shape of the data.

#### Scenario: GET returns profile shape validation
- **WHEN** a GET request is sent to `/api/user/profile`
- **THEN** the system returns HTTP 200 with the expected `UserProfile` interface shape (can be empty/default values)

#### Scenario: PUT validates profile structure
- **WHEN** a PUT request is sent to `/api/user/profile` with a valid `UserProfile` body
- **THEN** the system returns HTTP 200 with `{ data: <saved profile> }`

#### Scenario: PUT with invalid body
- **WHEN** a PUT request is sent with a body missing required fields (`goal`, `dietType`)
- **THEN** the system returns HTTP 400 with `{ error: "Bad Request", message: "Invalid profile data" }`

### Requirement: Profile is passed as context to the chatbot
The system SHALL include the user's profile data in the system prompt of every Claude API call when a profile exists.

#### Scenario: Profile context injected into chat
- **WHEN** the user has a saved profile and sends a chat message
- **THEN** the `POST /api/chat` request includes `userProfile` and the Claude system prompt is augmented with the profile details
