## ADDED Requirements

### Requirement: Meals are listed via GET endpoint
The system SHALL expose a `GET /api/meals` endpoint that returns all meals from the static JSON data file, with optional filtering by `category` and `tags` query parameters.

#### Scenario: List all meals
- **WHEN** a GET request is sent to `/api/meals` with no query parameters
- **THEN** the system returns HTTP 200 with an array of all meal objects

#### Scenario: Filter meals by category
- **WHEN** a GET request is sent to `/api/meals?category=breakfast`
- **THEN** the system returns only meals where `category === "breakfast"`

#### Scenario: Filter meals by tag
- **WHEN** a GET request is sent to `/api/meals?tags=vegan`
- **THEN** the system returns only meals whose `tags` array includes `"vegan"`

#### Scenario: No meals match filter
- **WHEN** a GET request is sent with filters that match no meals
- **THEN** the system returns HTTP 200 with `{ data: [] }`

### Requirement: A single meal is retrievable by ID
The system SHALL expose a `GET /api/meals/:id` endpoint.

#### Scenario: Valid meal ID
- **WHEN** a GET request is sent to `/api/meals/scrambled-eggs`
- **THEN** the system returns HTTP 200 with the full meal object including `ingredients` and `prepTime`

#### Scenario: Invalid meal ID
- **WHEN** a GET request is sent to `/api/meals/nonexistent`
- **THEN** the system returns HTTP 404 with `{ error: "Not Found", message: "Meal not found" }`

### Requirement: Static meals data covers all four categories
The static data SHALL include at least two meals for each category: `breakfast`, `lunch`, `dinner`, `snack`.

#### Scenario: All categories represented
- **WHEN** the `/api/meals` endpoint is called
- **THEN** the response includes at least 2 meals per category
