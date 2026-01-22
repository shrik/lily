---
name: testing
description: "Comprehensive testing skills for ensuring code quality. Use when writing tests, setting up test frameworks, implementing unit tests, integration tests, end-to-end tests, test coverage, mocking, test-driven development (TDD), or behavior-driven development (BDD). Covers Jest, Vitest, Mocha, Cypress, Playwright, React Testing Library, and testing best practices."
---

# Testing Skills - Comprehensive Testing Guide

Expert guidance for writing, maintaining, and organizing tests across different frameworks and testing types.

## When to Use

Activate this skill when:
- Writing or reviewing tests
- Setting up test frameworks
- Implementing unit tests, integration tests, or E2E tests
- Working with test coverage
- Mocking dependencies
- Practicing TDD (Test-Driven Development) or BDD (Behavior-Driven Development)
- Debugging failing tests
- Optimizing test performance

## Testing Types

### 1. Unit Tests
Test individual functions, methods, or components in isolation.

### 2. Integration Tests
Test how multiple units work together.

### 3. End-to-End (E2E) Tests
Test complete user workflows from start to finish.

### 4. Snapshot Tests
Test that UI components render correctly.

### 5. Visual Regression Tests
Test that UI looks correct across changes.

## JavaScript/Node.js Testing

### Jest Setup

**Install:**
```bash
npm install --save-dev jest @types/jest
```

**package.json:**
```json
{
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage"
  },
  "jest": {
    "testEnvironment": "node",
    "coverageThreshold": {
      "global": {
        "branches": 80,
        "functions": 80,
        "lines": 80,
        "statements": 80
      }
    }
  }
}
```

**Basic Test:**
```javascript
// math.js
function add(a, b) {
  return a + b;
}

module.exports = { add };

// math.test.js
const { add } = require('./math');

describe('add function', () => {
  test('adds 1 + 2 to equal 3', () => {
    expect(add(1, 2)).toBe(3);
  });

  test('handles negative numbers', () => {
    expect(add(-1, -2)).toBe(-3);
  });

  test('handles zero', () => {
    expect(add(0, 5)).toBe(5);
  });
});
```

### Vitest (Modern Alternative)

**Install:**
```bash
npm install --save-dev vitest
```

**vitest.config.js:**
```javascript
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html']
    }
  }
});
```

**Test Example:**
```javascript
import { describe, it, expect } from 'vitest';
import { add } from './math';

describe('add', () => {
  it('should add two numbers', () => {
    expect(add(1, 2)).toBe(3);
  });
});
```

## React Testing

### React Testing Library

**Install:**
```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

**Setup (setupTests.js):**
```javascript
import '@testing-library/jest-dom';
```

**Component Test:**
```javascript
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from './Button';

describe('Button', () => {
  it('renders button with text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument();
  });

  it('calls onClick when clicked', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

### Testing Hooks

```javascript
import { renderHook, act } from '@testing-library/react';
import { useCounter } from './useCounter';

describe('useCounter', () => {
  it('increments count', () => {
    const { result } = renderHook(() => useCounter());
    
    act(() => {
      result.current.increment();
    });
    
    expect(result.current.count).toBe(1);
  });
});
```

## Backend/API Testing

### Testing Express Routes

```javascript
const request = require('supertest');
const app = require('../app');

describe('GET /api/users', () => {
  it('should return list of users', async () => {
    const response = await request(app)
      .get('/api/users')
      .expect(200);
    
    expect(response.body).toHaveProperty('users');
    expect(Array.isArray(response.body.users)).toBe(true);
  });

  it('should handle errors', async () => {
    const response = await request(app)
      .get('/api/users/invalid')
      .expect(404);
    
    expect(response.body).toHaveProperty('error');
  });
});
```

## E2E Testing

### Playwright

**Install:**
```bash
npm install --save-dev @playwright/test
npx playwright install
```

**playwright.config.js:**
```javascript
module.exports = {
  testDir: './e2e',
  use: {
    baseURL: 'http://localhost:3000',
    headless: true,
    screenshot: 'only-on-failure'
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } }
  ]
};
```

**E2E Test:**
```javascript
import { test, expect } from '@playwright/test';

test('user can login', async ({ page }) => {
  await page.goto('/login');
  await page.fill('[name="email"]', 'user@example.com');
  await page.fill('[name="password"]', 'password123');
  await page.click('button[type="submit"]');
  
  await expect(page).toHaveURL('/dashboard');
  await expect(page.locator('text=Welcome')).toBeVisible();
});
```

### Cypress

**Install:**
```bash
npm install --save-dev cypress
```

**cypress.config.js:**
```javascript
module.exports = {
  e2e: {
    baseUrl: 'http://localhost:3000',
    setupNodeEvents(on, config) {
      // implement node event listeners here
    }
  }
};
```

**Cypress Test:**
```javascript
describe('Login', () => {
  it('should login successfully', () => {
    cy.visit('/login');
    cy.get('[name="email"]').type('user@example.com');
    cy.get('[name="password"]').type('password123');
    cy.get('button[type="submit"]').click();
    
    cy.url().should('include', '/dashboard');
    cy.contains('Welcome').should('be.visible');
  });
});
```

## Mocking

### Jest Mocks

**Function Mock:**
```javascript
const fetchData = jest.fn();
fetchData.mockResolvedValue({ data: 'test' });
```

**Module Mock:**
```javascript
jest.mock('./api', () => ({
  fetchUser: jest.fn(() => Promise.resolve({ id: 1, name: 'Test' }))
}));
```

**Timer Mock:**
```javascript
jest.useFakeTimers();

test('delayed function', () => {
  const callback = jest.fn();
  setTimeout(callback, 1000);
  
  jest.advanceTimersByTime(1000);
  expect(callback).toHaveBeenCalled();
});
```

### MSW (Mock Service Worker)

**Install:**
```bash
npm install --save-dev msw
```

**Setup:**
```javascript
import { setupServer } from 'msw/node';
import { rest } from 'msw';

const server = setupServer(
  rest.get('/api/users', (req, res, ctx) => {
    return res(ctx.json({ users: [] }));
  })
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
```

## Test-Driven Development (TDD)

### TDD Workflow

1. **Red**: Write a failing test
2. **Green**: Write minimal code to pass
3. **Refactor**: Improve code while keeping tests green

**Example:**
```javascript
// Step 1: Write failing test
test('calculates total price', () => {
  expect(calculateTotal([10, 20, 30])).toBe(60);
});

// Step 2: Write minimal implementation
function calculateTotal(prices) {
  return prices.reduce((sum, price) => sum + price, 0);
}

// Step 3: Refactor if needed
```

## Testing Best Practices

### 1. Test Structure (AAA Pattern)

```javascript
test('should do something', () => {
  // Arrange - Set up test data
  const input = 'test';
  
  // Act - Execute the function
  const result = processInput(input);
  
  // Assert - Verify the result
  expect(result).toBe('TEST');
});
```

### 2. Descriptive Test Names

**Good:**
```javascript
test('should return error when email is invalid', () => {});
test('should increment counter when button is clicked', () => {});
```

**Bad:**
```javascript
test('test1', () => {});
test('works', () => {});
```

### 3. Test Isolation

Each test should be independent:
```javascript
// Don't share state between tests
let counter = 0; // ❌ Bad

// Use beforeEach/afterEach for setup
beforeEach(() => {
  counter = 0; // ✅ Good
});
```

### 4. Test Coverage

Aim for:
- **Critical paths**: 100% coverage
- **Business logic**: 80%+ coverage
- **UI components**: 70%+ coverage
- **Utilities**: 90%+ coverage

### 5. Test Performance

```javascript
// Use test.concurrent for independent async tests
test.concurrent('async operation 1', async () => {});
test.concurrent('async operation 2', async () => {});
```

## Common Testing Patterns

### Testing Async Code

```javascript
// Promises
test('fetches data', async () => {
  const data = await fetchData();
  expect(data).toBeDefined();
});

// Callbacks
test('calls callback', (done) => {
  asyncFunction((error, result) => {
    expect(error).toBeNull();
    expect(result).toBeDefined();
    done();
  });
});
```

### Testing Error Cases

```javascript
test('throws error on invalid input', () => {
  expect(() => {
    processInput(null);
  }).toThrow('Input is required');
});
```

### Snapshot Testing

```javascript
test('renders component correctly', () => {
  const { container } = render(<Component />);
  expect(container).toMatchSnapshot();
});
```

## Test Organization

### File Structure

```
src/
├── components/
│   ├── Button.js
│   └── Button.test.js
├── utils/
│   ├── helpers.js
│   └── helpers.test.js
└── __tests__/
    └── integration.test.js
```

### Test Suites

```javascript
describe('UserService', () => {
  describe('createUser', () => {
    it('should create user with valid data', () => {});
    it('should throw error with invalid email', () => {});
  });

  describe('updateUser', () => {
    it('should update existing user', () => {});
    it('should throw error for non-existent user', () => {});
  });
});
```

## CI/CD Integration

### GitHub Actions Example

```yaml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm test
      - run: npm run test:coverage
```

## Testing Checklist

Before considering tests complete:

- [ ] All critical paths tested
- [ ] Error cases covered
- [ ] Edge cases handled
- [ ] Mocks properly set up
- [ ] Tests are isolated
- [ ] Test names are descriptive
- [ ] Coverage meets thresholds
- [ ] Tests run in CI/CD
- [ ] No flaky tests
- [ ] Performance acceptable

## Resources

- [Jest Documentation](https://jestjs.io/)
- [Vitest Documentation](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/react)
- [Playwright](https://playwright.dev/)
- [Cypress](https://www.cypress.io/)
- [Testing Best Practices](https://github.com/goldbergyoni/javascript-testing-best-practices)

---

Remember: Good tests are fast, isolated, repeatable, self-validating, and timely. Write tests that give you confidence to refactor and deploy.
