# Playwright MyGreenKart Automation Framework
End-to-end UI automation framework for the MyGreenKart shopping application, built with Playwright and TypeScript using the Page Object Model.
## Features
- Page Object Model with reusable page classes
- Custom fixtures for page object injection
- Data-driven tests using JSON test data
- Positive and negative test coverage
- Environment based configuration using `.env`
- HTML and Allure reporting
- CI execution on every push using GitHub Actions
- Test reports uploaded as CI artifacts
## Setup

Install dependencies:

```bash
npm install
npx playwright install chromium

Create a .env file in the project root:
BASE_URL="https://rahulshettyacademy.com/seleniumPractise/#/"

Running Tests
npx playwright test
Run a single spec:
npx playwright test tests/Specs/greenkart.positive.spec.ts
Run in headed mode:
npx playwright test --headed
Run only positive tests:
npx playwright test --grep @positive

Reports
Allure report:
npx allure generate allure-results --clean -o allure-report
npx allure open allure-report

HTML report:
npx playwright show-report tests/playwright-test-report

##
