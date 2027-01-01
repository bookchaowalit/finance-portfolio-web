# Baseline: what BookPortfolio does today

Written 2027-01-01 from the code and its tests. It adds no requirement: purpose, users and limits are in
[`PRODUCT.md`](../../PRODUCT.md), the steps in [`01-business-process.md`](../../docs/diagrams/01-business-process.md).

## Acceptance criteria

Each line describes the case that the named test runs, and no more. CI runs all of them (`npm test`).
What is known to fall outside is under Known gaps.

| # | Case | Test |
| --- | --- | --- |
| 1 | Every request goes to the BookFinance API v1 path with the bearer token | `tests/finance-contract.test.ts`: "dashboard consumer uses only the authenticated finance read model" |
| 2 | Without an API token the page shows the setup state and no portfolio value | `tests/page.test.tsx`: "without API configuration the page shows the setup state…" |
| 3 | When accounts and valuations fail, the page names them, shows no portfolio total, and the accounts panel says that it could not load | `tests/page.test.tsx`: "a failed endpoint is reported…" |
| 4 | The loader reads both pages when holdings and valuations come in two pages | `tests/finance-contract.test.ts`: "dashboard follows pagination for complete portfolio reads" |
| 5 | The baht amounts in the tests add up without float drift, and each yen amount is rounded before it is added | `tests/finance-contract.test.ts`: "money totals are summed in minor units…", "portfolio totals and gain/loss are exact…" |
| 6 | Holdings in another currency, or whose price is `null`, stay out of the known value | `tests/finance-contract.test.ts`: "portfolio snapshot excludes other currencies…" |
| 7 | A holding whose `current_value` is `null` and that has no valuation is counted as unpriced | `tests/page.test.tsx`: "holdings without any price are counted as unpriced…" |
| 8 | A latest valuation without a price does not fall back to the old value of the holding | `tests/finance-contract.test.ts`: "portfolio projection prefers the latest valuation snapshot…" |
| 9 | The period check accepts calendar months only | `tests/finance-contract.test.ts`: "reporting period selection accepts only calendar months" |
| 10 | Error reports are off when `SENTRY_DSN` is unset or blank | `tests/sentry.test.ts`: "stays disabled when SENTRY_DSN is unset or blank" |
| 11 | A report carries no request, user, extra data, tags or breadcrumbs, and an exception message that is not the app's own is redacted | `tests/sentry.test.ts`: "drops request, user, extra, tags and breadcrumbs…", "redacts exception messages…" |
| 12 | The files that the test reads name neither `fonts.googleapis.com` nor `fonts.gstatic.com` | `tests/fonts.test.ts`: "the page does not fetch fonts from Google" |

## Known gaps

Found while this page was reviewed on 2027-01-01. The code is unchanged.

- When transactions fail, the page names the failure but still shows `0` items; when reconciliations fail, the queue can look empty and the
  difference can read zero.
- When the summary fails, every panel is hidden; when risk readiness has the wrong shape, the reconciliation queue is hidden too.
- Amounts with more decimals than the currency has can show a gain of one minor unit that does not exist.
- A holding sent without the field `current_value` (not `null`, but missing) and without a valuation is counted as priced, at zero.
- The loader reads at most 100 pages of each endpoint. When page 100 points to another page, that endpoint is marked as failed.
- When accounts fail, the count of active accounts at the top still comes from the summary.
