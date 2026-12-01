/**
 * After a forum closes, the written work is matched against listed proof.
 * Overlap of meaningful words is the score. The index here is a sample, not a live directory.
 */

export type Proof = {
  worker: string;
  work: string;
};

export type WorkerMatch = {
  worker: string;
  work: string;
  score: number;
};

const SKIP = new Set([
  'a',
  'an',
  'the',
  'to',
  'for',
  'of',
  'and',
  'on',
  'in',
  'my',
  'our',
  'this',
  'that',
  'with',
  'is',
  'it',
]);

export function workTokens(text: string): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of text.toLowerCase().split(/[^a-z0-9]+/)) {
    if (raw.length < 3 || SKIP.has(raw) || seen.has(raw)) continue;
    seen.add(raw);
    out.push(raw);
  }
  return out;
}

export function sourceWorkers(describedWork: string, proofs: Proof[], limit = 3): WorkerMatch[] {
  const tokens = workTokens(describedWork);
  if (!tokens.length) return [];
  const ranked: WorkerMatch[] = [];
  for (const proof of proofs) {
    const hay = workTokens(proof.work);
    let score = 0;
    for (const token of tokens) {
      if (hay.includes(token)) score += 1;
    }
    if (score > 0) ranked.push({ worker: proof.worker, work: proof.work, score });
  }
  ranked.sort((a, b) => b.score - a.score || a.worker.localeCompare(b.worker));
  return ranked.slice(0, limit);
}
