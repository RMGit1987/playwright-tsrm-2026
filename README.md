# Playwright Portfolio Framework

A portfolio-ready Playwright automation framework that keeps the strong parts of an enterprise test repo while removing client-specific business logic.

This repo is designed to show:

- how to structure a reusable UI + API + hybrid Playwright project
- how to separate test intent from low-level plumbing
- how to run and report tests cleanly in local and CI environments
- how to design tests that stay maintainable as a suite grows

The sample target for this framework is `https://practice.expandtesting.com`, including its Notes API and Notes React app. The scaffolding itself is generic and can be reused for a different web product later.

## Goals

This framework is meant to be a strong starting point for:

- portfolio demonstrations
- greenfield automation projects
- small-to-medium product test suites
- teams that want Playwright UI and API coverage in one codebase

It intentionally demonstrates multiple layers:

- browser UI flows
- direct API coverage
- hybrid API + UI workflows
- accessibility checks
- visual regression
- lightweight performance assertions

## Framework Principles

The repo is built around a few practical rules:

1. Keep tests readable
   Tests should read like business intent, not a pile of selectors and request plumbing.

2. Push reusable logic downward
   Shared selectors go to page objects.
   Shared request logic goes to API clients.
   Shared wiring goes to fixtures and utilities.

3. Use the lightest abstraction that helps
   Not every test needs a page object.
   Not every API call needs a domain client.
   Add abstraction when reuse or clarity justifies it.

4. Treat reporting as part of the framework
   Results, traces, videos, logs, and summaries should be easy to find both locally and in CI.

5. Be honest about unstable scenarios
   Some public demo flows are intentionally marked `fixme` or skipped. That is not weakness; it reflects responsible automation design.

## Tech Stack

- Playwright test runner
- Playwright browser automation
- Playwright APIRequestContext for API testing
- TypeScript
- `zod` for response validation
- `dotenv` for environment loading
- `@axe-core/playwright` for accessibility testing

## Project Structure

```text
playwright-portfolio-framework/
  .github/workflows/         # CI workflows
  assets/files/              # Static files used by tests
  config/                    # Config data such as quarantine placeholders
  docs/                      # Supporting framework documentation
  pageobjects/               # Reusable page-level abstractions
  scripts/ci/                # Summary and CI helper scripts
  src/domain/                # Domain-oriented API clients and schemas
  tests/
    accessibility/           # Axe checks
    api/                     # Direct API tests
    fixtures/                # Shared test fixtures
    hybrid/                  # API + UI workflows
    performance/             # Lightweight timing assertions
    ui/
      auth/                  # Authentication scenarios
      components/            # Component behavior checks
      dynamic/               # Dynamic content pages
      files/                 # Upload and download scenarios
      workflows/             # End-to-end workflow examples
    visual/                  # Screenshot baseline tests
  utils/                     # Generic helpers such as logging and env loading
  playwright.config.ts       # Playwright config and projects
  README.md                  # Framework guide
```

## Important Files

- [playwright.config.ts](C:/Users/rohit/OneDrive%20-%20CAR%20Group%20Limited/IO/GitHub/playwright-portfolio-framework/playwright.config.ts)
  Main runner configuration, project setup, reporting paths, retries, and browser projects.

- [tests/fixtures/base.fixture.ts](C:/Users/rohit/OneDrive%20-%20CAR%20Group%20Limited/IO/GitHub/playwright-portfolio-framework/tests/fixtures/base.fixture.ts)
  Shared fixture layer. Right now it exposes `notesApi`, but this is where product-level fixtures should live.

- [src/domain/notesApi/notes.api.ts](C:/Users/rohit/OneDrive%20-%20CAR%20Group%20Limited/IO/GitHub/playwright-portfolio-framework/src/domain/notesApi/notes.api.ts)
  Sample API client showing how to wrap common request behavior.

- [src/domain/notesApi/notes.schemas.ts](C:/Users/rohit/OneDrive%20-%20CAR%20Group%20Limited/IO/GitHub/playwright-portfolio-framework/src/domain/notesApi/notes.schemas.ts)
  Sample `zod` schemas showing where API contract validation belongs.

- [scripts/ci/build-run-summary.js](C:/Users/rohit/OneDrive%20-%20CAR%20Group%20Limited/IO/GitHub/playwright-portfolio-framework/scripts/ci/build-run-summary.js)
  Shared summary generator used to produce GitHub job summaries and run artifacts.

- [tests/visual/ui-regression.spec.ts](C:/Users/rohit/OneDrive%20-%20CAR%20Group%20Limited/IO/GitHub/playwright-portfolio-framework/tests/visual/ui-regression.spec.ts)
  Example of baseline-driven screenshot testing.

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Install Playwright browsers

```bash
npx playwright install --with-deps
```

### 3. Create local environment file

Copy [.env.example](C:/Users/rohit/OneDrive%20-%20CAR%20Group%20Limited/IO/GitHub/playwright-portfolio-framework/.env.example) to `.env` and adjust values if needed.

Example:

```bash
cp .env.example .env
```

### 4. Run a smoke check

```bash
npm run test:smoke
```

## Environment Variables

The framework loads `.env`, `.env.<NODE_ENV>`, and `.env.<NODE_ENV>.local` through [loadEnv.ts](C:/Users/rohit/OneDrive%20-%20CAR%20Group%20Limited/IO/GitHub/playwright-portfolio-framework/utils/loadEnv.ts).

Key values:

- `PRACTICE_BASE_URL`
- `NOTES_API_BASE_URL`
- `VALID_LOGIN_USERNAME`
- `VALID_LOGIN_PASSWORD`
- `OTP_EMAIL`
- `OTP_CODE`
- `PW_CHANNEL`
- `PW_WORKERS`
- `PW_RETRIES`

## How To Run Tests

### Run everything

```bash
npm test
```

### Run by layer

```bash
npm run test:ui
npm run test:api
npm run test:hybrid
npm run test:a11y
npm run test:visual
npm run test:performance
```

### Run a specific file

```bash
npx playwright test tests/ui/auth/login.spec.ts --project=chromium
```

### Run a specific test name

```bash
npx playwright test --grep "valid user can log in"
```

### Type-check only

```bash
npm run typecheck
```

## Playwright Projects In This Repo

The framework currently defines three projects in [playwright.config.ts](C:/Users/rohit/OneDrive%20-%20CAR%20Group%20Limited/IO/GitHub/playwright-portfolio-framework/playwright.config.ts):

- `chromium`
- `firefox`
- `api`

Current project strategy:

- UI, accessibility, hybrid, and performance can run in browser projects
- API tests run in the dedicated `api` project
- visual regression is intentionally limited to Chromium for now

That last choice is deliberate. Visual baselines multiply quickly, so Chromium-only snapshots keep the maintenance cost reasonable at this stage.

## Reporting And Artifacts

Every run gets a timestamped artifact folder under `test-results/run-<id>`.

That includes:

- HTML report
- JSON results
- traces on failure
- videos on failure
- screenshots on failure
- CI summary files

This makes local debugging and CI debugging use the same artifact model.

## CI Workflow Design

The example CI workflow is:

- [playwright.yml](C:/Users/rohit/OneDrive%20-%20CAR%20Group%20Limited/IO/GitHub/playwright-portfolio-framework/.github/workflows/playwright.yml)

The workflow does this:

1. installs dependencies
2. installs Playwright browsers
3. runs the test suite
4. builds a structured summary from `results.json`
5. appends the summary to GitHub job output
6. uploads the full run artifact directory

This is intentionally simple but strong enough to scale into:

- smoke-only workflows
- scheduled regression workflows
- separate UI/API pipelines
- rerun-on-failure flows

## Test Design Strategy

This framework uses a layered test design strategy.

### 1. UI tests

Use UI tests when you want to validate:

- visible behavior
- navigation
- browser-side validation
- accessibility of real screens
- workflows that matter to users

Examples:

- [login.spec.ts](C:/Users/rohit/OneDrive%20-%20CAR%20Group%20Limited/IO/GitHub/playwright-portfolio-framework/tests/ui/auth/login.spec.ts)
- [dynamic-table.spec.ts](C:/Users/rohit/OneDrive%20-%20CAR%20Group%20Limited/IO/GitHub/playwright-portfolio-framework/tests/ui/dynamic/dynamic-table.spec.ts)
- [file-upload.spec.ts](C:/Users/rohit/OneDrive%20-%20CAR%20Group%20Limited/IO/GitHub/playwright-portfolio-framework/tests/ui/files/file-upload.spec.ts)

### 2. API tests

Use API tests when you want fast, deterministic validation of:

- auth responses
- contracts and schemas
- CRUD behavior
- token or permission checks
- negative payload behavior

Examples:

- [notes-auth.spec.ts](C:/Users/rohit/OneDrive%20-%20CAR%20Group%20Limited/IO/GitHub/playwright-portfolio-framework/tests/api/notes-auth.spec.ts)
- [notes-crud.spec.ts](C:/Users/rohit/OneDrive%20-%20CAR%20Group%20Limited/IO/GitHub/playwright-portfolio-framework/tests/api/notes-crud.spec.ts)

### 3. Hybrid tests

Use hybrid tests when you want confidence that backend state and UI state line up.

Example:

- [notes-api-and-ui.spec.ts](C:/Users/rohit/OneDrive%20-%20CAR%20Group%20Limited/IO/GitHub/playwright-portfolio-framework/tests/hybrid/notes-api-and-ui.spec.ts)

That test:

1. creates a user through the API client
2. creates a note through the API
3. logs into the UI
4. verifies the note is visible in the app

This is a great pattern for portfolio work because it shows full-stack thinking without needing a giant end-to-end scenario.

## When To Use Which Abstraction

### Use a page object when

- selectors are reused across tests
- a page has enough behavior to deserve a named abstraction
- test readability improves by hiding locator details

Example:

- [login.page.ts](C:/Users/rohit/OneDrive%20-%20CAR%20Group%20Limited/IO/GitHub/playwright-portfolio-framework/pageobjects/auth/login.page.ts)

### Use a fixture when

- setup logic should be shared safely across tests
- a client, helper, or context is expensive or repetitive to create
- you want tests to receive a ready-to-use capability

Example:

- [base.fixture.ts](C:/Users/rohit/OneDrive%20-%20CAR%20Group%20Limited/IO/GitHub/playwright-portfolio-framework/tests/fixtures/base.fixture.ts)

### Use an API client when

- the same endpoints are used repeatedly
- auth headers, payload shapes, or validations are shared
- you want tests to stay focused on behavior, not plumbing

Example:

- [notes.api.ts](C:/Users/rohit/OneDrive%20-%20CAR%20Group%20Limited/IO/GitHub/playwright-portfolio-framework/src/domain/notesApi/notes.api.ts)

### Use direct request plumbing when

- the case is truly one-off
- you are testing malformed requests or raw status handling
- creating a client method would add more noise than value

## Test Case Designing Strategy

When adding a new test, design it in this order:

### 1. Start with intent

Write the business behavior first.

Bad:

- click button A
- wait 2 seconds
- click item B

Good:

- user can log in with valid credentials
- adding an item increases the visible count
- invalid token is rejected with `401`

### 2. Pick the smallest reliable layer

Ask:

- does this really need a browser?
- would API be faster and more stable?
- do I need both API and UI to prove the right thing?

### 3. Choose the right assertion type

Examples:

- content assertion
- navigation assertion
- contract/schema assertion
- count assertion
- accessibility violation assertion
- snapshot assertion

### 4. Keep each test focused

A strong test usually validates one main behavior. It can have several checks, but they should all support one intent.

### 5. Design for data independence

Prefer:

- generated users
- generated note titles
- local fixtures
- seeded API state

Avoid:

- relying on hardcoded mutable production-like data
- depending on test order
- sharing fragile state across tests

## Practical Test Authoring Examples

### Example: add a new UI test

Suppose you want to test a search field on a product page.

Recommended path:

1. create a spec under `tests/ui/...`
2. add a page object only if selectors will be reused
3. keep the test title business-readable
4. assert behavior, not implementation details

### Example: add a new API test

Suppose you want to validate a `PATCH /profile` endpoint.

Recommended path:

1. add or extend a domain client under `src/domain/...`
2. define a `zod` schema for the response if it matters
3. expose the client through a fixture if it will be reused
4. keep the test focused on contract and behavior

### Example: add a hybrid test

Suppose you want to verify a UI table reflects a backend update.

Recommended path:

1. create backend state through API
2. open the UI at the smallest meaningful page
3. assert the UI reflects the seeded state
4. avoid doing long UI setup if API can prepare data faster

## Accessibility Strategy

Accessibility checks live in:

- [pages.a11y.spec.ts](C:/Users/rohit/OneDrive%20-%20CAR%20Group%20Limited/IO/GitHub/playwright-portfolio-framework/tests/accessibility/pages.a11y.spec.ts)

Current strategy:

- run Axe against representative public pages
- fail on critical issues
- keep these tests lightweight and broad

Future improvement examples:

- add keyboard navigation checks
- validate focus order after modal interactions
- separate critical vs serious violation reporting

## Visual Regression Strategy

Visual tests live in:

- [ui-regression.spec.ts](C:/Users/rohit/OneDrive%20-%20CAR%20Group%20Limited/IO/GitHub/playwright-portfolio-framework/tests/visual/ui-regression.spec.ts)

Current strategy:

- Chromium-only snapshots
- page-level full-page screenshots
- baseline images stored next to the spec in Playwright snapshot storage

When to update baselines:

- intentional UI changes
- browser rendering changes you accept
- font or layout changes you explicitly approve

Recommended command:

```bash
npx playwright test tests/visual/ui-regression.spec.ts --update-snapshots
```

Maintenance advice:

- keep visual coverage narrow and intentional
- do not snapshot every page just because you can
- prefer a few high-value screens

## Performance Strategy

Performance tests here are lightweight guardrails, not load tests.

See:

- [page-timings.spec.ts](C:/Users/rohit/OneDrive%20-%20CAR%20Group%20Limited/IO/GitHub/playwright-portfolio-framework/tests/performance/page-timings.spec.ts)

Current strategy:

- measure simple navigation timing thresholds
- use them as smoke signals, not deep profiling

Future expansion examples:

- collect `performance.timing` or navigation entries
- compare page classes instead of single routes
- add API response time thresholds for key endpoints

## Future Maintenance Strategy

As the suite grows, maintenance matters more than raw test count.

### Keep folder ownership clear

Suggested rule:

- `pageobjects/` owns reusable selectors and page behavior
- `src/domain/` owns API clients and schemas
- `tests/` owns behavior verification only
- `utils/` owns generic helpers only

### Prefer extending existing abstractions over duplicating logic

Good:

- extend `NotesApiClient` with a new endpoint
- reuse a page object method in multiple specs

Bad:

- rewriting the same `request.post(...)` in five specs
- copying selectors across tests

### Refactor when duplication appears three times

A useful heuristic:

- first duplication: observe
- second duplication: pattern emerging
- third duplication: extract shared code

### Maintain tests by product risk, not by page count

Prioritize maintenance for:

- login/auth
- checkout or payment-like flows
- creation/edit/delete workflows
- token and permission boundaries
- pages with high business visibility

### Keep test titles stable and business-readable

Avoid vague titles like:

- `test login`
- `verify page`
- `scenario 1`

Prefer:

- `valid user can log in, refresh, and log out`
- `seed a note via API and verify it in the Notes UI`

### Review flaky tests as framework design feedback

If a test becomes flaky, ask:

- is the locator poor?
- is the data setup unstable?
- should this be an API or hybrid test instead?
- is the assertion too UI-noisy?

Do not only add waits and move on.

### Treat `fixme` and `skip` intentionally

Use them to document:

- unsupported public-demo behavior
- missing deterministic data setup
- planned future coverage

They should have a reason, not be silent graveyards.

## Maintenance Examples

### Example 1: a selector changes on the login page

Best response:

1. update [login.page.ts](C:/Users/rohit/OneDrive%20-%20CAR%20Group%20Limited/IO/GitHub/playwright-portfolio-framework/pageobjects/auth/login.page.ts)
2. rerun auth specs
3. avoid editing every login test individually

### Example 2: API response shape changes

Best response:

1. update [notes.schemas.ts](C:/Users/rohit/OneDrive%20-%20CAR%20Group%20Limited/IO/GitHub/playwright-portfolio-framework/src/domain/notesApi/notes.schemas.ts)
2. adjust [notes.api.ts](C:/Users/rohit/OneDrive%20-%20CAR%20Group%20Limited/IO/GitHub/playwright-portfolio-framework/src/domain/notesApi/notes.api.ts) if needed
3. rerun API and hybrid tests that depend on it

### Example 3: visual baselines change legitimately

Best response:

1. inspect the visual change
2. confirm it is expected
3. regenerate baselines only for affected specs

### Example 4: one workflow becomes slow and brittle

Best response:

1. move setup through API if possible
2. keep the browser part only for the actual user-critical behavior
3. split oversized workflows into smaller business assertions

## Suggested Growth Path For A Real Project

If you turn this into a production framework, a sensible next evolution would be:

1. Add environment profiles for dev, staging, and pre-prod
2. Add authenticated storage state setup if the target app supports it
3. Add richer domain clients and schema validation
4. Introduce smoke and regression workflow separation
5. Add Allure or a richer report layer if the team needs it
6. Add test data factories and cleanup utilities
7. Add retry and rerun patterns only after basic stability is proven

## Current Sample Coverage

- Auth UI
- form validation
- locators and components
- drag and drop
- radio buttons
- dynamic table and pagination
- add/remove elements
- file upload and download
- Notes API auth and CRUD
- Notes API + UI hybrid workflow
- accessibility scans
- Chromium visual baselines
- lightweight performance thresholds

## Final Guidance

This framework is not trying to show maximum test count. It is trying to show sound automation engineering choices:

- clear separation of concerns
- good reuse boundaries
- mixed UI and API capability
- practical CI reporting
- honest handling of unstable public-demo scenarios

That is usually more impressive in real teams than a very large but brittle test pack.
