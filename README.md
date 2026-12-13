# Playwright by Zippy

## Screenshots

<table>
  <tr>
    <td align="center" valign="top"><a href="docs/screenshots/allure-charts-overview.png"><img src="docs/screenshots/allure-charts-overview.png" width="400" alt="Allure overview and test history charts"></a><br>Test history and results charts</td>
    <td align="center" valign="top"><a href="docs/screenshots/allure-stability-charts.png"><img src="docs/screenshots/allure-stability-charts.png" width="400" alt="Allure stability, duration, and testing pyramid charts"></a><br>Stability and duration charts</td>
  </tr>
  <tr>
    <td align="center" valign="top"><a href="docs/screenshots/allure-api-test-details.png"><img src="docs/screenshots/allure-api-test-details.png" width="400" alt="Allure API test details with formatted response JSON"></a><br>API test details</td>
    <td align="center" valign="top"><a href="docs/screenshots/allure-ui-test-details.png"><img src="docs/screenshots/allure-ui-test-details.png" width="400" alt="Allure UI test details with named actions and expectations"></a><br>UI test details</td>
  </tr>
</table>

## About

Playwright framework with progressive test patterns (basic to advanced). Tests [QuickPizza](https://quickpizza.grafana.com) using API, UI, data-driven patterns, and AI-powered generation with [Playwright Test Agents](https://playwright.dev/docs/test-agents) and [Playwright MCP Server](https://github.com/microsoft/playwright-mcp).

**New to Playwright?** Start with this official introduction video:

<a href="https://www.youtube.com/watch?v=WvsLGZnHmzw">
  <img src="https://img.youtube.com/vi/WvsLGZnHmzw/maxresdefault.jpg" width="400" alt="Playwright Introduction">
</a>

## Run with Docker

Install [Docker with Compose](https://docs.docker.com/compose/install/). From the repository root:

```bash
mkdir -p results
PLAYWRIGHT_UID=$(id -u) PLAYWRIGHT_GID=$(id -g) \
  docker compose -f docker/docker-compose.yml run --build --rm playwright
```

Compose starts QuickPizza, then the runner waits for it to respond before running the API, UI, and Scenarios projects. The runner exits with Playwright's status. Allure results persist in `results/allure-results/`, with traces and videos in `results/test-results/`.

Append Playwright arguments after `playwright`, for example `--project=UI` or `--workers=2`. If host port 3333 is in use, prefix the Compose command with `QUICKPIZZA_PORT=3334`; the runner still uses the internal port 3333.

To stop QuickPizza and remove the Compose network (without deleting reports):

```bash
docker compose -f docker/docker-compose.yml down
```

When upgrading `@playwright/test`, update the Playwright image tag in [docker/Dockerfile](docker/Dockerfile) to the same version so the bundled browsers match.

## Local installation

For host-based runs, install [Node.js 24 LTS and npm](https://nodejs.org/). [VS Code](https://code.visualstudio.com/) and the [Playwright Test extension](https://marketplace.visualstudio.com/items?itemName=ms-playwright.playwright) are optional. [GitHub Copilot](https://github.com/features/copilot/plans) is only needed for the AI integration.

```bash
npm ci
npx playwright install chromium
npm run typecheck
```

## Technologies

- **Playwright** - Browser automation and testing
- **TypeScript** - Type-safe test development
- **Allure** - Test reporting
- **AJV** - JSON schema validation

## AI Integration (Optional)

**[Playwright Test Agents](https://playwright.dev/docs/test-agents)** - Generate, plan, and execute tests from specifications in `specs/`. The repo includes VS Code agent definitions in [.github/agents](.github/agents); no extra npm package is needed.

**[Playwright MCP Server](https://github.com/microsoft/playwright-mcp)** - Browser automation via Model Context Protocol for AI assistants.

Configuration in [.vscode/mcp.json](.vscode/mcp.json) - enables GitHub Copilot Chat to control browsers directly.

**Learn More:**

- [Playwright Test Agents Demo](https://www.youtube.com/watch?v=_AifxZGxwuk)
- [Playwright MCP Server Guide](https://www.youtube.com/watch?v=IixdI2bTR1g)

## Project Structure

- `tests/` - Test files organized by type and complexity
  - `api/postPizza/` - Progressive API test examples (5 levels)
  - `api/user/` - User management tests
  - `api/quotes/` - Quotes API tests
  - `api/doughs/` - Dough API tests
  - `ui/` - UI automation tests
  - `scenarios/` - End-to-end workflow tests
- `interface/` - Page objects and API helper functions
  - `api/` - API endpoints, models, schemas, and helpers
  - `ui/` - Page Object Models for UI testing
- `tests/fixtures/` - Page objects scoped to individual Playwright tests
- `config.ts` - Environment configuration

## Running Tests

**Using Playwright VS Code Extension** (Recommended)

<a href="https://marketplace.visualstudio.com/items?itemName=ms-playwright.playwright">
  <img src="https://github-production-user-asset-6210df.s3.amazonaws.com/13063165/330097103-400a3f11-a1e8-4fe7-8ae6-b0460142de35.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAVCODYLSA53PQK4ZA%2F20251227%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20251227T153158Z&X-Amz-Expires=300&X-Amz-Signature=b4ffdd078546daad51569f33ac3dd502316a99710eb152de1b9872d0ca701078&X-Amz-SignedHeaders=host" width="300" alt="Playwright VS Code Extension">
</a>

[Playwright Test for VS Code](https://marketplace.visualstudio.com/items?itemName=ms-playwright.playwright) features:

- Run tests with one click
- Debug with breakpoints
- Inline test results
- Record tests with Codegen

**Using Command Line**

```bash
# All tests
npm run test

# Specific project
npm run test -- --project=UI
npm run test -- --project=API
```

## Test Reports

[Allure 3](https://allurereport.org/docs/v3/) is the test report. It runs on Node and does not require Java.

```bash
# Generate and open the host report
npm run report

# Generate without opening
npm run report:generate

# Use Docker test artifacts
TEST_ARTIFACTS_DIR=results npm run report
```

Reports are written to `allure-report/` (host) or `results/allure-report/` (Docker).

Each test has a severity and behavior labels (`epic`, `feature`, `story`, and `layer`) to populate the charts. API tests use the `integration` layer; browser tests use `e2e`. The environment comes from `ENV`, or is `CUSTOM` when `QUICKPIZZA_BASE_URL` is set.

API request and response bodies are attached as formatted JSON; account credentials are redacted. UI actions and expectations use named steps.

### Report history

Generate a report after each test run. The first run establishes the baseline; later runs build the trends. Keep the history file, but move or remove old `allure-results` before running tests again to avoid counting old results as retries.

Some charts need multiple runs to show trends. Status transitions need a test status change; the status age pyramid only shows failed, broken, or skipped tests.

To reopen a report without adding a history entry, run `npm exec -- allure open` (add `TEST_ARTIFACTS_DIR=results` for Docker artifacts).

## Environment Configuration

For host-based runs, choose an environment in `.env` or set `ENV` in the shell:

```bash
ENV=LOCAL  # http://localhost:3333 (repository .env)
ENV=PROD   # https://quickpizza.grafana.com (fallback when ENV is unset)
```

Set `QUICKPIZZA_BASE_URL` to an HTTP(S) origin to override both presets, for example `http://localhost:3334` when using a different host port. The Compose runner sets this automatically to `http://quickpizza:3333`.

Authenticated API tests use QuickPizza's built-in demo token by default. For your own QuickPizza instance, set `QUICKPIZZA_API_TOKEN` in the shell. Use the local instance for tests that create accounts or save ratings.

### Running only QuickPizza in Docker

```bash
docker compose -f docker/docker-compose.yml up -d quickpizza
```

This starts QuickPizza at `http://localhost:3333` for host-based tests or manual use.

## Test Coverage

**API Tests** (`tests/api/`)

**POST /api/pizza** - Progressive test implementation levels:

- `00-standalone/` - Raw Playwright without abstractions
- `01-basic/` - Helper function usage
- `02-basic-extended/` - Explicit validation patterns
- `03-data-driven/` - Parameterized testing
- `04-negative/` - Error handling & security

**Other API Tests:**

- User creation and authentication
- Dough API validation
- Quotes API testing

**UI Tests** (`tests/ui/`)

- Pizza recommendation generation
- Advanced filtering, including the options sent by the browser
- User authentication and a saved rating tied to the recommended pizza
- Navigation and footer
- Homepage functionality

**Scenario Tests** (`tests/scenarios/`)

- User registration and login (API + UI)
- Login with default and new users
- Failed login with an unknown username or a wrong password for a registered user
