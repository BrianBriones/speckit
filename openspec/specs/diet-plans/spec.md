## ADDED Requirements

### Requirement: Diet plans are listed via GET endpoint
The system SHALL expose a `GET /api/diet-plans` endpoint that returns all available diet plans from the static JSON data file.

#### Scenario: List all diet plans
- **WHEN** a GET request is sent to `/api/diet-plans`
- **THEN** the system returns HTTP 200 with an array of diet plan objects, each containing `id`, `name`, `description`, `goal`, `caloriesPerDay`, and `macros`

#### Scenario: Empty data file
- **WHEN** the `server/data/diet-plans.json` file contains an empty array
- **THEN** the endpoint returns HTTP 200 with `{ data: [] }`

### Requirement: A single diet plan is retrievable by ID
The system SHALL expose a `GET /api/diet-plans/:id` endpoint that returns the full detail of a single plan.

#### Scenario: Valid plan ID
- **WHEN** a GET request is sent to `/api/diet-plans/mediterranean`
- **THEN** the system returns HTTP 200 with the full plan object including its `meals` array

#### Scenario: Invalid plan ID
- **WHEN** a GET request is sent to `/api/diet-plans/nonexistent`
- **THEN** the system returns HTTP 404 with `{ error: "Not Found", message: "Diet plan not found" }`

### Requirement: Diet plans cover the three main goals
The static data SHALL include at least one diet plan for each of: `lose_weight`, `maintain`, and `gain_muscle`.

#### Scenario: All goals represented
- **WHEN** the `/api/diet-plans` endpoint is called
- **THEN** the response includes at least one plan with `goal: "lose_weight"`, one with `goal: "maintain"`, and one with `goal: "gain_muscle"`
