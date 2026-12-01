# Automated project manager

The assistant sits on a project. The project is a one-minute forum: you write what you're doing, and it closes when you submit or when the minute is up. "go to my user" leaves the forum and opens your page. Work text stays on the project, gets a one-line plan from whatever model is attached, then gets matched to people whose finished work shares those words. `LocalPlan` stands in. No key and no network call.

## Six nodes

The chat does not try to do everything. Every line is sent toward one of six jobs: explore real solutions, book a service, source materials, find something to cook, learn a skill, or listen to music. A supervisor watches the thread and keeps the reply on one of those. "haircut" goes to book a service. This repo is explore real solutions.

[Little Works](https://little-works.com). This is not the live assistant.

Node 22+:

```
npm run demo
```

The first line routes to the user surface. "paint the porch rail" stays on the project, closes as submitted at 20 seconds and as time at 90, and matches Alex.

`src/intent.ts` classifies the line. `src/forum.ts` is the clock. `src/sourcing.ts` scores the sample list. `src/assistant.ts` runs them in that order. `src/demo.ts` is the three passes.
