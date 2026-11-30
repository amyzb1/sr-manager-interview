# Senior manager interview kit

Two exercises for the AI-native engineering manager interview. You get Part 1 24 hours before the loop. Part 2 you set up before the loop and work on live.

Names are pseudonyms and details are changed. Nothing here calls a real state portal.

## Get started

```
git clone https://github.com/amyzb1/sr-manager-interview.git
cd sr-manager-interview
```

You can also download the repo as a ZIP from the green **Code** button on GitHub.

## Part 1: AI management scenario (15 minutes live)

Folder: `1-management-scenario/`

1. Read `candidate-prompt.md` first. It has the task.
2. Read the three data files: `standups.md`, `jira_export.csv`, `slack_thread.md`.
3. In the room you may ask clarifying questions, show how you use AI to prep (on screen), then give your plan.

There is nothing to install. Use whichever AI tool you like, and have it ready to share your screen.

## Part 2: AI-assisted engineering (20 minutes live)

Folder: `2-ai-assisted-engineering/`

Do this before the loop, so the live time goes to the problem.

You need Node.js 18 or newer.

```
cd 2-ai-assisted-engineering
npm install
npm test
```

You should see 4 passing and 5 failing tests. That is expected. If you see something else, tell your interviewer before the loop.

Read `2-ai-assisted-engineering/README.md` for the situation and your job. Please don't start on the problem until the interview. Use any tools you like, including AI assistants and agents.

## What to bring

- A laptop with the repo cloned and `npm test` run once.
- The AI tool(s) you want to use, signed in.
- A screen-share you have tested.
