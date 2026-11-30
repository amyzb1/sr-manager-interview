# Standup notes: Filing squad, Nov 9 to Nov 13, 2026

Each engineer posts a short daily update in the team's standup channel. Lightly edited. Marcus is on vacation Mon and Tue. Jordan is covering Marcus's on-call shift (the person who gets paged if something breaks) from Monday 6 PM until Marcus is back on Wednesday morning.

## Monday, Nov 9

**Priya:** Yesterday: finished handling State C's "received, still processing" replies. Today: starting the daily check that finds filings with no receipt number (CMP-4822). Blockers: none.
**Jordan:** Yesterday: fixed the date format bug (CMP-4799). Today: finishing CMP-4821 (don't mark a filing Submitted until the state gives us a receipt number). Should be done today. Blockers: none.
**Marcus:** Vacation.
**Dana:** Yesterday: shipped new checkout wording. Today: working on how customers get split into the two groups for our experiment (CMP-4824). Blockers: none.
**Sam:** Yesterday: fixed how we credit paid ads for sign-ups. Today: PR for it, then making checkout load faster. Blockers: none.
**Lee:** Yesterday: added metrics for the email queue. Today: starting work to slow our document-scanning requests so we stay under the vendor's limit (CMP-4830). Blockers: waiting on the vendor's docs.

## Tuesday, Nov 10

**Priya:** Daily check in progress. Blockers: none.
**Jordan:** Still on CMP-4821, almost there. Pretty tired, was on-call last night. Blockers: none.
**Marcus:** Vacation.
**Dana:** Experiment split working in staging (our practice environment). Blockers: none.
**Sam:** Measuring checkout speed. Blockers: none.
**Lee:** Got the vendor docs. Rate limit work in progress. Blockers: none.

## Wednesday, Nov 11

**Priya:** Daily check: writing tests next. Blockers: none.
**Jordan:** Should have a PR up for CMP-4821 later today. The test environment for State A has been a bit flaky. Blockers: none.
**Marcus:** Back. The weekend-deadline list (CMP-4815) needs Legal to confirm State F's rule. Flagged in Jira. Blockers: Legal.
**Dana:** Handling Safari edge cases for the experiment. Blockers: none.
**Sam:** Speed work done, writing it up. Blockers: none.
**Lee:** Rate limit work needs a load test. Blockers: none.

## Thursday, Nov 12

**Priya:** Reviewed Jordan's PR (CMP-4821), left comments. Daily check on track. Blockers: none.
**Jordan:** Addressing review comments on 4821. Starting CMP-4826 (the 24-hour alert) after. State A test-environment login still pending. Blockers: none.
**Marcus:** Waiting on Legal. Picking up reminder email cleanups meanwhile.
**Dana:** Experiment split merged. Experiment can restart Monday.
**Sam:** Checkout speed results posted to the channel.
**Lee:** Rate limit handling merged.

## Friday, Nov 13

**Priya:** Daily check merged. Demo-ready.
**Jordan:** 4821 in review again. The State A test environment works now, so tests are added. 4826 not started; will start today. Blockers: none.
**Marcus:** Legal confirmed State F does not move weekend deadlines to Monday. Updating the list.
**Dana:** Preparing Monday's experiment restart.
**Sam:** Starting the funnel report for next sprint.
**Lee:** Planning next sprint's email work.
