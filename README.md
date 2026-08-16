Playwright TypeScript Automation Assignment
Overview

This project contains UI and API automation developed using Playwright with TypeScript as part of the QA automation assignment.

The automation covers key application workflows including user authentication, registration, dashboard, task search, profile, and settings. API automation has also been implemented for the Login and Registration flows.

Tech Stack
Playwright
TypeScript
Node.js
Playwright API Testing
Page Object Model (POM)
Automation Coverage
UI Automation

The following scenarios have been automated:

Login
Valid login
Login field validations
Login flow verification
Logout
Logout from the application
Verify successful logout
Registration
User registration flow
Registration form validation
Dynamic email generation to avoid duplicate users
Dashboard
Dashboard page verification
Verify key dashboard elements
Task Search
Search for tasks
Verify search results
Profile
Navigate to profile
Verify profile information
Settings
Navigate to settings
Verify settings page and relevant options
API Automation

The following API flows have been automated:

Login API
Send login request with required payload
Validate response status
Validate response data
Registration API
Create a new user through API
Send required registration payload
Generate dynamic email for test execution
Validate response status
Validate response data
Framework Structure
PlaywrightFramework/
│
├── tests/
│   ├── UI/
│   │   ├── login.spec.ts
│   │   ├── logout.spec.ts
│   │   ├── registration.spec.ts
│   │   ├── dashboard.spec.ts
│   │   ├── taskSearch.spec.ts
│   │   ├── profile.spec.ts
│   │   └── settings.spec.ts
│   │
│   └── API/
│       ├── login.spec.ts
│       └── registration.spec.ts
│
├── pages/
│   ├── LoginPage.ts
│   ├── RegistrationPage.ts
│   ├── DashboardPage.ts
│   ├── TaskPage.ts
│   ├── ProfilePage.ts
│   └── SettingsPage.ts
│
├── api/
│   └── clients/
│       ├── AuthApi.ts
│       └── UserApi.ts
│
├── test-data/
│   └── testData.json
│
├── utils/
│   └── commonFunctions.ts
│
├── playwright.config.ts
├── tsconfig.json
├── package.json
└── README.md

Note: The folder/file names above should be updated to match the actual structure of the submitted project.

Framework Design
Page Object Model

The UI automation follows the Page Object Model (POM) approach.

Page-specific locators are maintained in page classes.
Page-specific actions are implemented as reusable methods.
Test files contain the test flow and assertions.

This helps improve code readability, maintainability, and reusability.

API Automation

API automation uses Playwright's APIRequestContext.

Reusable API methods are maintained separately from the test cases, allowing the same API operations to be used across multiple tests.

Test Data

Test data is maintained separately from the test implementation.

Dynamic data, such as email addresses for registration, is generated during execution to avoid duplicate user registration issues.

Prerequisites
Node.js
npm
Playwright

Check the installed versions:

node -v
npm -v
Installation

Clone the repository and navigate to the project directory.

Install dependencies:

npm install

Install Playwright browsers:

npx playwright install
Execution
Run all tests
npx playwright test
Run UI tests
npx playwright test tests/UI
Run API tests
npx playwright test tests/API
Run tests in headed mode
npx playwright test --headed
Run a specific test
npx playwright test tests/UI/login.spec.ts
Open Playwright HTML report
npx playwright show-report
Test Environment

The automation was developed and executed against the provided staging environment.

Test credentials and other sensitive information should not be committed to the repository.

Key Highlights
UI automation using Playwright
API automation using Playwright APIRequestContext
TypeScript implementation
Page Object Model
Reusable page methods
Reusable API methods
Dynamic test data generation
Functional assertions
Separate UI and API test suites
Conclusion

This automation suite demonstrates the implementation of UI and API test automation using Playwright and TypeScript, with a focus on reusability, maintainability, and functional coverage.

Author: Roshan Sawant