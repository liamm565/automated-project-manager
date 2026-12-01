# Automated project manager

A full project cycle that works as an automated project manager. An AI assistant attaches to the project. The project is a 60-second forum: people fill out what they are doing. That record can be pushed to discovery, where workers are sourced from the work that was written.

Part of [Little Works](https://little-works.com). This repository is a small sample of that product. It is not the production service.

## Run the sample

Node.js 22 or newer. From this directory:

```
npm run demo
```

No install. The demo uses the names Alex, Jordan, and Sam and made-up finished work. No model key is read.

You should see “go to my user” routed to the user surface; “paint the porch rail” kept on the project, closed as submitted when 20 seconds have passed, and closed as time when 90 seconds have passed; Alex matched.

## Files

- `src/intent.ts` — a typed line routes to the user surface, to discovery, or stays on the project.
- `src/forum.ts` — the clock closes on submit, or at 60 seconds.
- `src/sourcing.ts` — score the written work against the sample list.
- `src/assistant.ts` — a move command stops before the forum closes. Project work closes the forum, asks a `Model` for a one-line plan, then sources workers. `LocalPlan` stands in for an attached model.
- `src/demo.ts` — runs a command, a submitted forum, and a forum that hits the minute.
