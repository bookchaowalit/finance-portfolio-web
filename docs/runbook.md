# Runbook

This app has never been released to a host and has no live address. The owner runs it on their own machine.
What a release would need first is in the [README](../README.md): a gateway with TLS, managed secrets and a load test.

## Start

Install and set up `.env.local` as [`PRODUCT.md`](../PRODUCT.md) shows under "How to run", then:

```bash
npm run build && npm run start
```

The API token stays on the server. Never give it a name that starts with `NEXT_PUBLIC_`.

## Check that it works

`bash scripts/check.sh` runs lint, tests, type check and build. With the app started, open
`http://localhost:3000`:

| What the page shows | Meaning |
| --- | --- |
| the dashboard without a list of failed endpoints | every endpoint answered |
| the setup state | the token is missing, or the summary could not be read: no answer, an HTTP error or a wrong shape |
| a list of failed endpoints | those did not load. Do not trust a zero or an empty list that belongs to one of them |

Without an address the app asks `http://127.0.0.1:3001`. Look at the finance API first when several endpoints fail together. The app keeps no data of its own.

## Way back

1. Stop the app.
2. `git revert <commit>` for the change that broke it.
3. `npm ci && npm run build && npm run start`, then look at the page again.

The app only reads: going back needs no database restore and cannot change a finance record.
