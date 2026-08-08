# DemoBlaze E2E Testing with Video Evidence

[![CI Pipeline](https://github.com/Djones-qa/demoblaze-e2e-evidence/actions/workflows/ci.yml/badge.svg)](https://github.com/Djones-qa/demoblaze-e2e-evidence/actions/workflows/ci.yml)
[![Playwright](https://img.shields.io/badge/Playwright-45ba4b.svg?logo=playwright&logoColor=white)](https://playwright.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-20-green.svg)](https://nodejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

E2E test suite for DemoBlaze.com with step-labeled video recordings. Each test displays visible step annotations on screen during execution for self-documenting video evidence.

## Test Results

| Test | Steps | Result | Video Size |
|------|-------|--------|-----------|
| Browse and purchase a laptop | 10 | PASS | 1.06 MB |
| Verify all product categories load | 4 | PASS | 0.59 MB |
| Verify contact form opens | 4 | PASS | 0.72 MB |

**3/3 tests passing** with annotated video recordings.

## What Makes This Different

Each test injects a visible step overlay on screen during execution. This makes every video self-documenting - anyone watching can follow the test steps without reading code.

## Test Coverage

- **Purchase Flow** - Browse laptops, view details, add to cart, fill payment, confirm order
- **Category Navigation** - Phones, Laptops, Monitors all load with products
- **Contact Form** - Modal opens, fields fillable, closes correctly

## Getting Started

```bash
git clone https://github.com/Djones-qa/demoblaze-e2e-evidence.git
cd demoblaze-e2e-evidence
npm install
npx playwright install chromium
npx playwright test
```

## Author

**Darrius Jones**

- GitHub: [@Djones-qa](https://github.com/Djones-qa)
- LinkedIn: [darrius-jones-28226b350](https://www.linkedin.com/in/darrius-jones-28226b350)

## License

MIT - 2026 Darrius Jones

See [LICENSE](./LICENSE) for details.
