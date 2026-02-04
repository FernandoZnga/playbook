# Playbook 🎭

Playwright E2E test suite for the [Schedula](../schedula) application.

## Quick Start

### Prerequisites

- Node.js 18+
- Schedula app running locally (frontend on `http://localhost:5173`)

### Setup

```bash
# Install dependencies
npm install

# Install Playwright browsers (if not already installed)
npx playwright install chromium firefox
```

### Running Tests

```bash
# Run all tests
npm test

# Run tests with UI mode (interactive)
npm run test:ui

# Run tests in headed mode (see the browser)
npm run test:headed

# Run only Chromium tests
npm run test:chromium

# Run only Firefox tests
npm run test:firefox

# Run mobile viewport tests
npm run test:mobile

# Debug tests
npm run test:debug

# View test report
npm run report
```

### Generate Tests

Use Playwright's codegen to record new tests:

```bash
npm run codegen
```

## Project Structure

```
playbook/
├── tests/
│   ├── auth.spec.ts           # Authentication tests (login, signup, password reset)
│   ├── dashboard.spec.ts      # Dashboard and activity tests
│   └── fixtures/
│       ├── page-objects.ts    # Page Object Model classes
│       └── test-data.ts       # Test data and fixtures
├── playwright.config.ts       # Playwright configuration
├── .env                       # Environment variables
└── package.json
```

## Test Coverage

### Authentication (`auth.spec.ts`)
- ✅ Login form display and validation
- ✅ Invalid credentials handling
- ✅ Navigation between auth pages
- ✅ Signup form validation
- ✅ Password mismatch detection
- ✅ Forgot password flow

### Dashboard (`dashboard.spec.ts`)
- ✅ Authentication redirect
- ✅ Navigation between pages
- 🔲 Activity creation (requires test user setup)
- 🔲 Activity management (requires test user setup)
- 🔲 Calendar view (requires test user setup)

## Configuration

Edit `.env` to customize test settings:

```env
BASE_URL=http://localhost:5173
API_URL=http://localhost:3001
TEST_USER_EMAIL=test@schedula.dev
TEST_USER_PASSWORD=Test123!@#
```

## Running with Schedula

1. Start Schedula:
   ```bash
   cd ../schedula
   make dev
   ```

2. Wait for services to be ready, then run tests:
   ```bash
   cd ../playbook
   npm test
   ```

## Tips

- Use `npm run test:ui` for an interactive test explorer
- Use `npm run codegen` to record new test actions
- Check `playwright-report/` for detailed HTML reports after test runs
- Screenshots and videos of failures are saved in `test-results/`

## License

MIT
