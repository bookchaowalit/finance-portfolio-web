# Baseline: what BookPortfolio does today

Written 2027-01-01 from the code and its tests. It adds no requirement: purpose, users and limits are in
[`PRODUCT.md`](../../PRODUCT.md), the steps in [`01-business-process.md`](../../docs/diagrams/01-business-process.md).

## Acceptance criteria

Each line is proven by the test beside it; CI runs all of them (`npm test`).

| # | The system must | Test |
| --- | --- | --- |
| 1 | read finance data only through the authenticated, read-only BookFinance API v1 | `tests/finance-contract.test.ts`: "dashboard consumer uses only the authenticated finance read model" |
| 2 | show the setup state when the API is not configured, not zero balances | `tests/page.test.tsx`: "without API configuration the page shows the setup state…" |
| 3 | say that an endpoint failed, and never show the failure as an empty or zero panel | `tests/page.test.tsx`: "a failed endpoint is reported…"; `tests/finance-contract.test.ts`: "dashboard exposes a partial endpoint failure…" |
| 4 | close only the panel of an endpoint whose answer has the wrong shape | `tests/finance-contract.test.ts`: "a malformed endpoint payload fails closed for that endpoint only" |
| 5 | read every page of holdings and valuations before it shows a total | `tests/finance-contract.test.ts`: "dashboard follows pagination for complete portfolio reads" |
| 6 | add money in whole minor units, without rounding drift | `tests/finance-contract.test.ts`: "money totals are summed in minor units…", "portfolio totals and gain/loss are exact…" |
| 7 | leave other currencies and holdings without a price out of the known value | `tests/finance-contract.test.ts`: "portfolio snapshot excludes other currencies…"; `tests/page.test.tsx`: "holdings without any price are counted as unpriced…" |
| 8 | use the latest valuation, and not fall back to an old number when the latest has no price | `tests/finance-contract.test.ts`: "portfolio projection prefers the latest valuation snapshot…" |
| 9 | accept only calendar months as the reporting period | `tests/finance-contract.test.ts`: "reporting period selection accepts only calendar months" |
| 10 | send no error report without `SENTRY_DSN`, and no request, user or free text in one | `tests/sentry.test.ts`: "stays disabled when SENTRY_DSN is unset or blank", "drops request, user, extra, tags and breadcrumbs…", "redacts exception messages…" |
| 11 | take its fonts from its own files | `tests/fonts.test.ts`: "the page does not fetch fonts from Google" |
