# Copilot Instructions for SDETPlaywright

## Project Overview
This project is a Playwright-based end-to-end (E2E) test suite for web applications. It uses the Playwright Test runner and is configured to run tests across Chromium, Firefox, and WebKit browsers. All test files are located in the `tests/` directory.

## Key Files & Structure
- `playwright.config.js`: Central configuration for Playwright, including browser projects, parallelism, retries, and reporting.
- `tests/`: Contains all Playwright test specs (e.g., `example.spec.js`).
- `.github/workflows/playwright.yml`: GitHub Actions workflow for CI, running tests on pushes and PRs to `main`/`master`.
- `package.json`: Declares dependencies (`@playwright/test`, `@types/node`).

## Developer Workflows
- **Run all tests locally:**
  ```sh
  npx playwright test
  ```
- **View HTML test report:**
  After running tests, open `playwright-report/index.html` in a browser.
- **Install browsers (first time or CI):**
  ```sh
  npx playwright install --with-deps
  ```
- **Add new tests:**
  Place new `.spec.js` files in the `tests/` directory. Use Playwright's `test` and `expect` APIs.

## Project Conventions
- All tests use the Playwright Test runner (`@playwright/test`).
- Test files should be named `*.spec.js` and reside in `tests/`.
- Tests are run in parallel by default, except on CI (see `playwright.config.js`).
- Retries and worker count are adjusted automatically for CI via environment variables.
- The default reporter is HTML; CI artifacts are uploaded as `playwright-report`.
- No custom scripts are defined in `package.json`; use `npx` for Playwright commands.

## Integration & CI
- CI runs on GitHub Actions via `.github/workflows/playwright.yml`.
- Steps: checkout, setup Node, install dependencies, install browsers, run tests, upload report.
- Only `main` and `master` branches trigger CI.

## Examples
- See `tests/example.spec.js` for test structure and usage of Playwright's API.
- Example test:
  ```js
  test('has title', async ({ page }) => {
    await page.goto('https://playwright.dev/');
    await expect(page).toHaveTitle(/Playwright/);
  });
  ```

## Additional Notes
- To customize base URLs or add environment variables, edit `playwright.config.js` (see commented sections).
- For local dev server integration, uncomment and configure the `webServer` section in `playwright.config.js`.

---

_If any conventions or workflows are unclear or missing, please provide feedback for further refinement._
