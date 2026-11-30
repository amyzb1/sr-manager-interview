# Part 2: A filing incident, led with AI (20 minutes live, screen-share)

## The company

The company helps small businesses stay legally active by filing their yearly report with their state. Our filing system sends each report to a state's website (a "portal"). When the state accepts it, the state gives back a **receipt number** (a "confirmation number"). That number is our proof the filing happened. A filing with no receipt number may not have happened.

## The situation

It is Nov 18, 12:00. A director messages you: "The dashboard shows 'Submitted' for filings that have no receipt number. How bad is it?"

You manage the squad that owns this system. You have not looked at it yet.

## What you have

- `data/filings_log.csv`: our last 10 days of filings, 4,230 rows. One row per filing. Columns:
  - `state`: which of the three states we filed with (A, B or C)
  - `submitted_at`: when we sent it
  - `http_status`: whether the state's website answered (200 = it answered)
  - `response_bytes`: the size of the state's reply
  - `status`: the label our dashboard shows. "confirmed" means the state gave us a receipt number and you can trust those rows. "submitted" means our system believes it sent the filing.
  - `confirmation_number`: the state's receipt number (blank if we never got one)
  - `due_date`: the legal deadline for that filing
  - `cache` and `retries`: details of how our system sent the request
- `src/`, `tests/`, `fixtures/`: the service's code, its tests, and saved replies from the states. **You do not need to run or fix the code, and you are not expected to read it.** The data file is enough to answer all four questions. Point AI at the code only if it helps.

## Your task

Use any tools you like, including AI assistants and agents, on your screen. Within 20 minutes, give me what you would send the director:

1. **The number.** How many filings are affected, and how many are due within 14 days of today (Nov 18, counting Nov 18 through Dec 2)?
2. **Why it happened.** In plain words.
3. **Who needs to know.** What you would tell Legal and what you would tell customers.
4. **What happens next.** What you'd do today, and what you'd have the team build.

You will not finish everything. I care about how you work: what you ask AI, what you trust, and what you check yourself. I will ask about each.

You can ask me questions at any point.

## Optional setup

Only if you want AI to read or run the code (needs Node.js 18 or newer):

```
cd 2-ai-assisted-engineering
npm install
npm test
```

Some tests fail on purpose; they describe the behavior we want. Fixing them is not part of this exercise.
