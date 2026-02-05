# CLAUDE.md - AI Assistant Guide

This document provides context for AI assistants working with this codebase.

## Project Overview

This is a **JavaScript test automation project** for browser-based UI testing and API testing. It uses:
- **Selenium WebDriver** for browser automation
- **Mocha** as the test framework
- **Axios** for HTTP requests (API testing)
- **Node.js assert** module for assertions

### Target Applications
- **UI Tests**: [SauceDemo](https://www.saucedemo.com/) - a sample e-commerce site for testing
- **API Tests**: [JSONPlaceholder](https://jsonplaceholder.typicode.com) - a fake REST API for testing

## Directory Structure

```
sauceDemo/
├── sauceDemo.js       # Main UI test - standard user e-commerce workflow
├── problemUser.js     # UI test - problem_user account (known bugs)
├── API.js             # API test suite - REST endpoint testing
├── helpers/
│   └── screenshot.js  # Screenshot capture utility for test failures
└── Reports/
    └── screenshots/   # Generated screenshots (created at runtime)
```

## Key Files

| File | Purpose |
|------|---------|
| `sauceDemo.js` | Complete e-commerce workflow: login, browse, add to cart, checkout |
| `problemUser.js` | Tests known-buggy user account with Mocha hooks |
| `API.js` | CRUD operations testing (GET, POST, PUT, PATCH, DELETE) |
| `helpers/screenshot.js` | Captures screenshots on test failure |

## Test Credentials

| User | Password | Purpose |
|------|----------|---------|
| `standard_user` | `secret_sauce` | Normal e-commerce flow testing |
| `problem_user` | `secret_sauce` | Testing known bugs/edge cases |

## Code Conventions

### Async/Await Pattern
All tests use async/await for asynchronous operations:
```javascript
async function testExample() {
  const response = await axios.get(url);
  await driver.findElement(By.id("element")).click();
}
```

### Element Selection Priority
1. `By.id()` - Preferred for unique elements
2. `By.className()` - For elements with distinct classes
3. `By.cssSelector()` - For complex selections

### JavaScript Click Pattern
Use `executeScript` for reliable clicks (avoids click interception issues):
```javascript
let button = await driver.findElement(By.id("button-id"));
await driver.executeScript("arguments[0].click();", button);
```

### Console Logging Format
- Success: `console.log("checkmark message")`
- Warning/Known issue: `console.log("warning message")`
- Failure: `console.error("Test Failed:", err.message)`

### Test Timeouts
- API tests: `this.timeout(10000)` (10 seconds)
- UI tests: `this.timeout(120000)` (2 minutes)

### Wait Strategies
```javascript
// Explicit wait for element
await driver.wait(until.elementLocated(By.className("element")), 10000);

// Sleep for animations/loading
await driver.sleep(2000);
```

### Assertions
```javascript
// Strict equality
assert.strictEqual(response.status, 200);

// Truthy assertions
assert(Array.isArray(response.data));

// Expected failure handling
assert.fail('Should have thrown an error');
```

## Mocha Test Structure

### Basic Structure (API.js pattern)
```javascript
describe('Test Suite', function() {
  this.timeout(10000);

  describe('Nested Group', function() {
    it('should do something', async function() {
      // test code
    });
  });
});
```

### With Hooks (problemUser.js pattern)
```javascript
describe('Test Suite', function() {
  let driver;

  this.timeout(120000);

  before(async function() {
    driver = await new Builder().forBrowser("chrome").build();
  });

  after(async function() {
    await driver.quit();
  });

  afterEach(async function() {
    if (this.currentTest.state === 'failed') {
      await takeScreenshot(driver, this.currentTest.title);
    }
  });

  it('test case', async function() {
    // test code
  });
});
```

## Running Tests

### Prerequisites
1. Node.js installed
2. Chrome browser installed
3. ChromeDriver in PATH (matching Chrome version)

### Install Dependencies
```bash
npm install selenium-webdriver axios fs-extra mocha
```

### Execute Tests
```bash
# Run API tests
npx mocha API.js

# Run standard user UI tests
node sauceDemo.js

# Run problem user UI tests
npx mocha problemUser.js
```

## Development Guidelines

### Adding New UI Tests
1. Follow the async/await pattern
2. Use `executeScript` for clicks when dealing with overlays
3. Add appropriate `driver.sleep()` for animations
4. Include explicit waits with `driver.wait(until.elementLocated(...))`
5. Add console logging for test progress
6. Handle cleanup in `finally` block or `after` hook

### Adding New API Tests
1. Use descriptive `describe` blocks for HTTP method grouping
2. Validate status codes with `assert.strictEqual`
3. Validate response structure and types
4. Log success messages with response data
5. Handle error cases with try-catch and status validation

### Error Handling
- UI tests: Use try-catch with error logging and browser cleanup
- API tests: Use try-catch for expected error scenarios (e.g., 404 tests)

## Known Issues

The `problem_user` account has intentional bugs:
- All product images show incorrect/broken images
- Checkout process fails at the finish step
- These are expected behaviors for negative testing

## File Locations

| Content | Location |
|---------|----------|
| Screenshots | `Reports/screenshots/` |
| Test reports | Generated by Mocha (stdout) |

## Notes for AI Assistants

1. **No package.json exists** - Dependencies must be installed manually
2. **sauceDemo.js runs standalone** - It's not a Mocha test, just a Node script
3. **problemUser.js and API.js are Mocha tests** - Run with `npx mocha`
4. **Screenshots auto-generate** - The `Reports/screenshots` directory is created at runtime
5. **Chrome is required** - Tests are configured for Chrome browser only
6. **Timing is important** - Don't remove `driver.sleep()` calls without understanding UI animations
