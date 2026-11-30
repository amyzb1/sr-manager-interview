# #compliance-growth, Wed Nov 11 to Thu Nov 12, 2026

Names are pseudonyms. Times are local.

**Wed Nov 11**

**Taylor (PM) 11:05 AM:** @Jordan is CMP-4821 on track for the 2 PM demo? Execs asked to see confirmation-gating today.

**Jordan 1:12 PM:** Not quite. PR later today. Demo tomorrow?

**Taylor (PM) 1:15 PM:** We told the VP today. This is the third time this quarter a Jordan ticket has slipped, I would like to understand why.

**Priya 1:30 PM:** Taylor, probably worth a DM rather than the channel.

**Taylor (PM) 1:34 PM:** Fair. Moving the demo to Friday. @Jordan please post status here by EOD.

**Jordan 5:50 PM:** PR is up for 4821. Haven't added tests for the maintenance case yet, need the sandbox working to record the response.

**Priya 6:20 PM:** Sandbox is down for State A? I had the same issue last month. Did you open a Platform ticket?

**Jordan 6:41 PM:** Opened Tuesday morning. PLAT-2230.

**Priya 6:45 PM:** Oh. Okay. You didn't mention it in standup, I didn't know you were waiting on that.

**Thu Nov 12**

**Priya 9:15 AM:** Left review comments on 4821. Main ones: no tests for the maintenance page or the queued state, and the retry loop can run forever if the portal keeps returning 200.

**Jordan 9:40 AM:** The tests for the maintenance page depend on the sandbox. Retry loop is out of scope for this PR, I'll file a ticket.

**Priya 9:44 AM:** If it ships without bounded retries it can stall the worker. I'd call that in scope. Happy to pair.

**Jordan 10:02 AM:** Ok.

**Dana 11:30 AM:** @Jordan the replay fixtures you made Tuesday night saved me a day on the bucketing tests. Thank you.

**Jordan 11:33 AM:** Np.

**Ravi (Platform) 4:40 PM:** Sandbox creds for State A refreshed. Sorry for the wait, that ticket sat in our queue.

**Taylor (PM) 4:52 PM:** Jordan, with the new date for 4821 on Friday, are we good?

**Jordan 7:05 PM:** Yes, will be ready.

**Taylor (PM) 7:20 PM:** Also, the reopen on 4788 is on you, QA found a gap. Please fix by Friday as well.

**Jordan 7:41 PM:** Ok. Note that the acceptance criteria changed on Tuesday, but I can fix it.
