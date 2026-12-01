/**
 * A project forum is a short fill. The clock starts when it opens.
 * It closes when the person submits, or when the minute is up.
 */

export const FORUM_LIMIT_MS = 60_000;

export type ForumClock = {
  openedAt: number;
};

export type ForumEntry = {
  work: string;
  openedAt: number;
  closedAt: number;
  closedBecause: 'submitted' | 'time';
};

export function openForum(now: number): ForumClock {
  return { openedAt: now };
}

export function closeForum(clock: ForumClock, work: string, now: number): ForumEntry {
  const elapsed = Math.max(0, now - clock.openedAt);
  const timedOut = elapsed >= FORUM_LIMIT_MS;
  return {
    work: work.trim(),
    openedAt: clock.openedAt,
    closedAt: timedOut ? clock.openedAt + FORUM_LIMIT_MS : now,
    closedBecause: timedOut ? 'time' : 'submitted',
  };
}
