/**
 * Address checks for props that become an href or a form action, so a
 * value from data can never run script (AGENTS.md, Security).
 */

const BLOCKED = /^\s*(javascript|data|vbscript|file):/i;

/** An href: anything but javascript:, data:, vbscript: or file: addresses, which become "#". */
export function safeHref(url: string | undefined): string | undefined {
  if (url === undefined) return undefined;
  return BLOCKED.test(url) ? "#" : url;
}

/** A form action: a path on the app's own site, or https. Anything else becomes "" (the same page). */
export function safeAction(url: string | undefined): string | undefined {
  if (url === undefined) return undefined;
  if (/^https:\/\//i.test(url)) return url;
  if (/^(\/(?!\/)|\.{0,2}\/|\?|#|[^:/?#]+(\/|$|\?))/.test(url) && !BLOCKED.test(url)) return url;
  return "";
}
