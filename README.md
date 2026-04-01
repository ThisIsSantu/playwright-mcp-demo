# Playwright MCP + GitHub Copilot — AI-Augmented Test Framework

> A production-grade UI automation framework using **Playwright** with **MCP (Model Context Protocol)** server integration and **GitHub Copilot** for AI-assisted test generation.  
> Built and demonstrated org-wide at Blackhawk Network — now adopted as the standard UI testing approach across all product teams.

---

## What this shows

- AI-augmented test generation using Playwright MCP server + GitHub Copilot
- Page Object Model (POM) pattern with TypeScript
- Auto-retry, soft assertions, and screenshot on failure
- CI/CD integration via GitHub Actions
- Allure reporting

---

## Tech stack

| Tool | Purpose |
|------|---------|
| Playwright | Browser automation |
| TypeScript | Type-safe test authoring |
| MCP Server | AI-assisted test scaffolding from user stories |
| GitHub Copilot | Test review and refinement |
| Allure | Test reporting |
| GitHub Actions | CI/CD pipeline |

---

## Project structure

```
playwright-mcp-demo/
├── tests/
│   ├── login.spec.ts          # Login flow tests
│   ├── search.spec.ts         # Search feature tests
│   └── checkout.spec.ts       # Checkout flow tests
├── pages/
│   ├── LoginPage.ts           # Login POM
│   ├── SearchPage.ts          # Search POM
│   └── CheckoutPage.ts        # Checkout POM
├── mcp/
│   └── mcp-server.ts          # MCP server for AI test generation
├── utils/
│   └── testHelpers.ts         # Reusable helpers
├── .github/workflows/
│   └── playwright-ci.yml      # GitHub Actions pipeline
├── playwright.config.ts
└── package.json
```

---

## Quick start

```bash
# Install dependencies
npm install

# Install browsers
npx playwright install

# Run all tests
npm test

# Run with UI mode
npm run test:ui

# Generate Allure report
npm run report
```

---

## MCP Server — AI test generation

The MCP server exposes a tool that accepts a user story and Swagger spec, then generates a Playwright test stub via GitHub Copilot.

```bash
# Start MCP server
npm run mcp:start

# Example: generate test from a user story
# Input:  "As a user I want to search for products by keyword"
# Output: A scaffolded Playwright spec with selectors and assertions
```

---

## CI/CD pipeline

Every push triggers:
1. Lint + TypeScript check
2. Playwright tests across Chromium, Firefox, WebKit
3. Allure report published to GitHub Pages
4. Slack notification on failure
