# SauceDemo UI Test Automation

End-to-end UI test automation project for the [SauceDemo](https://www.saucedemo.com/) demo store, built with **Playwright** and **TypeScript**. Tests run automatically on every push using **GitHub Actions**.

## Tech Stack

- **Playwright**: browser automation and test runner
- **TypeScript**: typed test code
- **GitHub Actions**: continuous integration
- **Node.js / npm**: runtime and package manager

## What is tested

The tests cover the main user flows of the SauceDemo store:

| Area           | Test file          | Scope                                                                                              |
| -------------- | ------------------ | -------------------------------------------------------------------------------------------------- |
| Login          | `login.spec.ts`    | Valid login, invalid credentials, empty fields, locked-out user, closing the error message, logout |
| Access control | `access.spec.ts`   | Opening the product page without being logged in                                                   |
| Products       | `products.spec.ts` | Product list, sorting, product details page                                                        |
| Cart           | `cart.spec.ts`     | Adding and removing products, cart contents, adding from the details page                          |
| Checkout       | `checkout.spec.ts` | Form validation, cancelling, order summary, completing a purchase                                  |

## Design Approach

- **Page Object Model (POM)**: each page has its own class holding locators and actions, so a UI change is fixed in one place.
- **Reusable components**: shared interface elements (for example the side menu) are separate classes used by several pages.
- **Custom fixtures**: ready-made objects such as a logged-in inventory page remove repeated setup code from tests.
- **Arrange-Act-Assert**: every test has a clear structure with one main action and assertions on the result.
- **Resilient locators**: roles, labels and test ids are preferred over CSS classes and page structure.
- **Test data kept separately**: users, products and expected messages live in dedicated data files, not inside tests.
- **`baseURL` in the configuration**: tests use relative paths such as `/inventory.html`.

## Project Structure

```text
saucedemo-playwright-tests/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── components/
│   └── side-menu.component.ts
├── fixtures/
│   └── fixtures.ts
├── pages/
│   ├── login.page.ts
│   ├── inventory.page.ts
│   ├── product-details.page.ts
│   ├── cart.page.ts
│   └── ...
├── test-data/
│   ├── login.data.ts
│   ├── products.data.ts
│   └── ...
├── tests/
│   ├── access.spec.ts
│   ├── cart.spec.ts
│   ├── checkout.spec.ts
│   ├── login.spec.ts
│   └── products.spec.ts
├── package.json
├── playwright.config.ts
├── tsconfig.json
└── README.md
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS version)
- Git

### Installation

```bash
git clone https://github.com/Adrian-B99/saucedemo-playwright-tests.git
cd saucedemo-playwright-tests
npm ci
npx playwright install
```

## Running Tests

Run all tests:

```bash
npm test
```

Run a single test file:

```bash
npm run test:login
npm run test:access
npm run test:products
npm run test:cart
npm run test:checkout
```

Other useful commands:

```bash
npm run test:headed    # run with a visible browser window
npm run test:ui        # open Playwright UI mode (interactive runner)
npm run report         # open the HTML report
```

Run one test by its title:

```bash
npx playwright test -g "Login with correct data"
```

## Reports and Debugging

After a run, Playwright generates an HTML report:

```bash
npx playwright show-report
```

Failed tests keep a trace, which can be opened in the Trace Viewer:

```bash
npx playwright show-trace path/to/trace.zip
```

## Continuous Integration

The workflow in `.github/workflows/playwright.yml` runs the tests on every push and pull request. The HTML report is saved as a build artifact in each workflow run.

## Notes

- SauceDemo is a public demo application created for practising testing, so its behaviour may change.

## Related Project

- [Manual QA Portfolio](https://github.com/Adrian-B99/Manual-QA-Portfolio): test planning, test cases, bug reports, SQL and API testing

## Contact

- Email: adrian.64@wp.pl
- GitHub: [Adrian-B99](https://github.com/Adrian-B99)
- LinkedIn: [Adrian Bondziul](https://www.linkedin.com/in/adrian-bondziul-b94611271/)
