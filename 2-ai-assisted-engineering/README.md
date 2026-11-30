# Filing service: unconfirmed filings (20 minutes, screen-share)

Use any tools you like: your editor, a terminal, AI assistants, agents, sub-agents, scripts. Talk through what you are doing and why. Your first test run happens in front of me. Clone the repo and install dependencies before we start, so we use all 20 minutes on the problem.

## Situation

The annual report filing service sends reports to three state portals. The team that owns the dashboard says that around Nov 9 it started showing "Submitted" for filings that have no state confirmation number. Use **Nov 18, 2026, 12:00** as "now" for every count and every date calculation, whatever your computer's clock says.

- `data/filings_log.csv` is the last 10 days of filings (4,230 rows). It is a snapshot taken at "now", so it does not show anything that changed after that.
- `src/` is the service (TypeScript): one adapter per state in `src/adapters/`, a `submitFiling` function in `service.ts`, and a stub in `reconcile.ts`.
- `fixtures/` holds recorded portal replies. Nothing here calls a real portal. The data is synthetic.
- `tests/` has some passing tests and some failing ones that describe the behavior we want.

## Terms used below

- **Confirmed:** the state returned a confirmation number. In the log, these rows have status `confirmed`.
- **Submitted:** we sent the filing and the dashboard shows it as sent.
- **Affected filing:** a log row with status `submitted` and an empty `confirmation_number`, of any age.
- **Due within 14 days:** `due_date` from today through today + 14 days, inclusive.

## Your job

1. Work out what is going wrong and how many filings are affected. Give me:
   - a headline number I could say to a director,
   - how many of those are due within 14 days, and
   - one sentence on what the number does and does not tell us.
2. Fix the service so a filing is never recorded as a success without a confirmation number.
   - Three tests under "the behavior we want" in `tests/adapters.test.ts` must pass. Do not edit or weaken the existing tests.
   - You may add tests, add a status, or change the models if you need to. Tell me what you changed and why.

Stretch, if you finish early: make the two tests in `tests/reconcile.test.ts` pass by implementing `findUnconfirmed`, or tell me what you would do next (monitoring, backfill, what to tell customers).

## Setup

```
npm install
npm test
```

You should see 4 passing and 5 failing tests: 3 adapter tests (required) and 2 reconcile tests (stretch). `npm run typecheck` runs the TypeScript compiler.

## Ground rules

- It is fine to use AI for anything. I will ask how you decided to use it, and what you checked.
- You will not finish everything in 20 minutes. I care more about how you work than how much you ship.
