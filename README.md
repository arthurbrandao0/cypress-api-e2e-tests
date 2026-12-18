# Cypress API + E2E Tests

[![Cypress tests](https://github.com/arthurbrandao0/cypress-api-e2e-tests/actions/workflows/tests.yml/badge.svg)](https://github.com/arthurbrandao0/cypress-api-e2e-tests/actions/workflows/tests.yml)

Test automation with **Cypress** for [ServeRest](https://serverest.dev), a public demo store with a REST API and a web front end.

| Layer | Target | What is covered |
|-------|--------|-----------------|
| **API** | https://serverest.dev | Login (token, wrong password, missing field), users (create, get, duplicate email, delete), products (admin create, 401 without token, 403 for regular users) |
| **UI (E2E)** | https://front.serverest.dev | Login (regular user, admin, special-character password, invalid credentials), sign up, search a product and add it to the shopping list |

## Highlights

- **Every test creates its own data.** Users and products are created through the API with unique emails and names, so tests do not depend on accounts that may disappear.
- **API to prepare, UI to verify.** The shopping list test creates the product through the API as admin, then checks the user flow in the browser and deletes the product at the end.
- **Page Objects** keep selectors in one place (`cypress/pages`).
- **Custom commands** for the common API steps (`cy.apiCreateUser`, `cy.apiLogin`, `cy.apiCreateProduct`).
- **CI on GitHub Actions** for every push and pull request, with screenshots uploaded when a test fails.

## Project structure

```
cypress/
├── e2e/
│   ├── api/                # API tests
│   │   ├── login.cy.js
│   │   ├── users.cy.js
│   │   └── products.cy.js
│   └── ui/                 # Browser tests
│       ├── login.cy.js
│       ├── signup.cy.js
│       └── shopping-list.cy.js
├── pages/                  # Page Objects
└── support/
    ├── api.js              # API base URL
    ├── commands.js         # API shortcuts used to prepare data
    └── factories.js        # Unique test data (users, products)
cypress.config.js           # baseUrl of the web app
.github/workflows/tests.yml
```

## How to run

Requirements: Node.js 20+.

```bash
npm install

npm test            # all tests, headless
npm run test:api    # API only
npm run test:ui     # UI only
npm run cy:open     # interactive mode
```
