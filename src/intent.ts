/**
 * A typed line is either a command that changes surface, or work that stays
 * on the project. The caller seats the surface; this function only classifies.
 */

export type Surface = 'user' | 'discover' | 'project';

export type Route = {
  surface: Surface;
  reason: string;
};

function plain(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[?.!]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Leading verb that means “move me”, not “describe the job”. */
function isMoveCommand(text: string): boolean {
  return /^(please )?(go to|open|take me to|show me) /.test(text);
}

/**
 * "go to my user" seats the user surface.
 * "open discover" or "who can do this" seats discovery.
 * Anything else is project work and stays in the forum.
 */
export function parseIntent(text: string): Route {
  const q = plain(text);
  if (!q) {
    return { surface: 'project', reason: 'empty_stays_on_project' };
  }

  const moving = isMoveCommand(q);
  if ((moving && /\b(user|my page|profile)\b/.test(q)) || q === 'my user') {
    return { surface: 'user', reason: 'command_user' };
  }
  if ((moving && /\bdiscover\b/.test(q)) || q === 'discover') {
    return { surface: 'discover', reason: 'command_discover' };
  }
  if (/\b(who can|find someone|source workers)\b/.test(q)) {
    return { surface: 'discover', reason: 'command_source_workers' };
  }
  return { surface: 'project', reason: 'work_description' };
}
