# Playbook 🎭

![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)
![Playwright](https://img.shields.io/badge/playwright-1.58.1-45ba4b?logo=playwright)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178c6?logo=typescript)
![License](https://img.shields.io/badge/license-MIT-blue)
![Docker](https://img.shields.io/badge/docker-ready-2496ed?logo=docker)

> Professional E2E test suite for Schedula application using Playwright and the Page Object Model pattern

## ✨ Features

- 🎯 **Comprehensive Test Coverage** - Authentication, navigation, and user flows
- 🏗️ **Page Object Model** - Maintainable and reusable test architecture
- 🌐 **Multi-Browser Support** - Chrome, Firefox, and mobile viewports
- 🐳 **Docker Ready** - Run tests in isolated containers
- 📊 **Rich Reports** - HTML reports with screenshots and videos on failure
- 🔄 **CI/CD Ready** - Optimized for continuous integration pipelines
- 🎨 **Interactive Mode** - Debug and explore tests with Playwright UI

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- Docker (optional, for containerized testing)
- Schedula app running locally (frontend on `http://localhost:5173`)

### Setup

```bash
# Install dependencies
npm install

# Install Playwright browsers (if not using Docker)
npx playwright install chromium firefox
```

### Running Tests

#### Native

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

#### Docker

```bash
# Run tests in Docker
docker-compose up

# Run with UI mode
docker-compose --profile ui up playwright-ui

# Clean up
docker-compose down -v
```

### Generate Tests

Use Playwright's codegen to record new tests:

```bash
npm run codegen
```

## 📁 Project Structure

```
playbook/
├── tests/
│   ├── auth.spec.ts           # Authentication flow tests
│   ├── dashboard.spec.ts      # Dashboard and navigation tests
│   └── fixtures/
│       ├── page-objects.ts    # Page Object Model classes
│       └── test-data.ts       # Test data and fixtures
├── playwright.config.ts       # Playwright configuration
├── docker-compose.yml         # Docker setup for tests
├── .env                       # Environment variables
└── package.json
```

## ✅ Test Coverage

### Authentication (`auth.spec.ts`)
- ✅ Login form display and validation
- ✅ Invalid credentials handling
- ✅ Error message validation
- ✅ Navigation between auth pages
- ✅ Signup form validation
- ✅ Password mismatch detection
- ✅ Forgot password flow
- ✅ Required field validation
- ✅ Successful signup flow

### Dashboard & Navigation (`dashboard.spec.ts`)
- ✅ Authentication redirect behavior
- ✅ Navigation between auth pages
- ✅ Page structure validation
- ✅ UI element visibility checks

## ⚙️ Configuration

Edit `.env` to customize test settings:

```env
BASE_URL=http://localhost:5173
API_URL=http://localhost:3001
TEST_USER_EMAIL=test@schedula.dev
TEST_USER_PASSWORD=Test123!@!
TEST_USER_FIRST_NAME=Test
TEST_USER_LAST_NAME=User
```

### Browser Configuration

The test suite is configured to run on:
- **Desktop Chrome** (Chromium)
- **Desktop Firefox**
- **Mobile Chrome** (Pixel 5 viewport)

## 🔗 Running with Schedula

1. Start Schedula services:
   ```bash
   cd ../schedula
   make dev
   ```

2. Wait for services to be ready, then run tests:
   ```bash
   npm test
   ```

## 💡 Tips & Best Practices

- 🎨 Use `npm run test:ui` for an interactive test explorer
- 🎬 Use `npm run codegen` to record new test actions
- 📊 Check `playwright-report/` for detailed HTML reports after test runs
- 📸 Screenshots and videos of failures are saved in `test-results/`
- 🐛 Use `npm run test:debug` to step through tests with debugging tools
- 🔄 Tests automatically retry once on CI environments

## 🛠️ Tech Stack

- [Playwright](https://playwright.dev/) - Modern E2E testing framework
- [TypeScript](https://www.typescriptlang.org/) - Type-safe test development
- [Docker](https://www.docker.com/) - Containerized test execution
- [Page Object Model](https://playwright.dev/docs/pom) - Test architecture pattern

## 📝 License

MIT
