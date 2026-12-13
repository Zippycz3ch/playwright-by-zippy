# 00-standalone

Standalone example that uses the shared target, demo token, and response schema but no request or assertion helpers.

## What's included

- Raw fetch request with manual URL construction
- Inline header setup and authentication
- Direct response parsing
- Direct status code verification
- Response time assertion
- JSON schema validation directly with AJV
- Playwright steps visible in the Allure report
- Shared reporting helpers for named request/response steps and body attachments; transport and assertions remain standalone

## Purpose

**Level 0: Raw Playwright API Testing**

Demonstrates native `fetch` and JSON parsing with Playwright's runner and assertions:

- Pure Playwright test structure with `test.describe` and `test.step`
- Manual request construction and response handling
- Direct use of Playwright's `expect` assertions
- Allure reporting integration
- Complete visibility into every step of the request/response cycle
