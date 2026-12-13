# 03-data-driven

Data-driven tests using external test case definitions.

## What's included

- `pizzaExpectations.ts` - Test case definitions with validation logic
- `postPizzaDataDriven.spec.ts` - Generic test runner

Each test case includes:

- Allure severity
- Optional request body (restrictions)
- Optional validation function

The endpoint helper always checks HTTP 200, the response time, and the schema before passing the typed response to the case's validator.

## Purpose

**Level 3: Data-Driven Testing Pattern**

Demonstrates Playwright's power for parameterized testing using external test data. Shows advanced test organization:

- Separation of test data from test execution logic
- Loop-based test generation from data arrays
- Reusable validation functions
- Scalable approach for testing multiple scenarios
- Demonstrates Playwright's flexibility with TypeScript structures

## Adding new tests

Add to `pizzaExpectations` array in `pizzaExpectations.ts`:

```typescript
{
    name: 'Your test name',
    severity: 'normal',
    restrictions: { /* restrictions */ },
    validate: (data) => { /* assertions */ }
}
```
