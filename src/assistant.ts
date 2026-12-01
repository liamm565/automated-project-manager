/**
 * The assistant sits on one project.
 * A move command leaves the forum and seats another surface.
 * A work description closes the forum, asks the attached model for a plan,
 * and sources workers from that same description.
 *
 * The model is an interface. A Gemini client would implement `plan`.
 * This file does not call a network or read a key.
 */

import { closeForum, openForum, type ForumEntry } from './forum.ts';
import { parseIntent, type Route } from './intent.ts';
import { sourceWorkers, type Proof, type WorkerMatch } from './sourcing.ts';

export type Model = {
  plan(work: string): Promise<string>;
};

/** Stand-in used when no model is attached. Repeats the work; does not invent a job. */
export class LocalPlan implements Model {
  async plan(work: string): Promise<string> {
    const line = work.replace(/\s+/g, ' ').trim();
    return line ? `Keep the project on what was written: ${line}` : 'The forum closed with no work written.';
  }
}

export type AssistantInput = {
  text: string;
  openedAt: number;
  now: number;
  model: Model;
  proofs: Proof[];
};

export type AssistantResult = {
  route: Route;
  forum: ForumEntry | null;
  plan: string | null;
  workers: WorkerMatch[];
};

export async function runAssistant(input: AssistantInput): Promise<AssistantResult> {
  const route = parseIntent(input.text);
  if (route.surface !== 'project') {
    return { route, forum: null, plan: null, workers: [] };
  }
  const forum = closeForum(openForum(input.openedAt), input.text, input.now);
  const plan = await input.model.plan(forum.work);
  const workers = sourceWorkers(forum.work, input.proofs);
  return { route, forum, plan, workers };
}
