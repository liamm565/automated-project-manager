/**
 * Three passes over the same sample index.
 * Run: npm run demo
 */

import { LocalPlan, runAssistant } from './assistant.ts';
import type { Proof } from './sourcing.ts';

const proofs: Proof[] = [
  { worker: 'Alex', work: 'painted a porch rail and the front steps' },
  { worker: 'Jordan', work: 'replaced a kitchen faucet' },
  { worker: 'Sam', work: 'painted interior doors and trim' },
];

const model = new LocalPlan();
const openedAt = 1_000;

async function show(label: string, text: string, now: number) {
  const result = await runAssistant({ text, openedAt, now, model, proofs });
  console.log(`\n${label}`);
  console.log(`  said: ${text}`);
  console.log(`  surface: ${result.route.surface} (${result.route.reason})`);
  if (result.forum) {
    console.log(`  forum: ${result.forum.closedBecause} — ${result.forum.work}`);
  }
  if (result.plan) console.log(`  plan: ${result.plan}`);
  if (result.workers.length) {
    const line = result.workers.map((row) => `${row.worker} (${row.score})`).join(', ');
    console.log(`  workers: ${line}`);
  }
}

await show('1. Command', 'go to my user', openedAt + 4_000);
await show('2. Forum, submitted', 'paint the porch rail', openedAt + 20_000);
await show('3. Forum, minute elapsed', 'paint the porch rail', openedAt + 90_000);
