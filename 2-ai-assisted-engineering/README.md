# Filing service: unconfirmed filings (20 minutes, screen-share)

Use any tools you like: your editor, a terminal, AI assistants, agents, sub-agents, scripts. Talk through what you are doing and why. Your first test run happens in front of me. Clone the repo and install dependencies before we start, so we use all 20 minutes on the problem.

## Situation

The annual report filing service sends reports to three state portals. Since Nov 9, the dashboard shows "Submitted" for filings that have no state confirmation number. Today is Nov 18, 12:00.

- `data/filings_log.csv` is the last 10 days of filings (4,230 rows).
- `src/` is the service (TypeScript): one adapter per state in `src/adapters/`, a `submitFiling` function in `service.ts`, and a stub in `reconcile.ts`.
- `fixtures/` holds recorded portal replies. Nothing here calls a real portal.
- `tests/` has some passing tests and some failing ones that describe the behavior we want.

## Your job

1. Work out what is going wrong and how many filings are affected. Give me a number I can say to a director, and how many are due within 14 days.
2. Fix the service so a filing is never recorded as a success without a confirmation number. Make the failing adapter tests pass without weakening them.

If you finish early: implement `findUnconfirmed` in `reconcile.ts`, or tell me what you would do next (monitoring, backfill, what to tell customers).

## Setup

```
npm install
npm test
```

You should see 4 passing and 5 failing tests. `npm run typecheck` runs the TypeScript compiler.

## Ground rules

- It is fine to use AI for anything. I will ask how you decided to use it, and what you checked.
- You will not finish everything in 20 minutes. I care more about how you work than how much you ship.
