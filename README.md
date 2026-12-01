# Automated project manager

A full project cycle that works as an automated project manager. An AI assistant attaches to the project. The project is a 60-second forum: people fill out what they are doing. That record can be pushed to discovery, where workers are sourced from the work that was written.

This repository is a small sample of that shape. It is not the production service. It has no accounts, no live directory, and no model key.

## What the sample does

1. `src/intent.ts` reads a typed line. "go to my user" routes to the user surface. "open discover" and "who can do this" route to discovery. Other text stays on the project.
2. `src/forum.ts` opens a clock and closes it on submit, or at 60 seconds.
3. `src/sourcing.ts` scores the written work against a sample list of finished work and returns the closest workers.
4. `src/assistant.ts` runs those three in order. A move command stops before the forum closes. Project work closes the forum, asks a `Model` for a one-line plan, then sources workers. `LocalPlan` is the stand-in. A Gemini client would implement the same `plan` method.

`src/demo.ts` runs a command, a submitted forum, and a forum that hits the minute.

```
npm run demo
```
