/**
 * The visitor's cookie choices, kept in their own browser.
 * Load anything optional only when this allows it:
 *
 *   import { onConsent } from '../scripts/consent';
 *   onConsent('analytics', () => { ...start analytics... });
 */
export type Kind = 'analytics' | 'marketing';
export type Choices = Record<Kind, boolean>;

const KEY = 'datacairns-cookie-choice';
/** Raise this when new kinds of cookies are added, so everyone is asked again. */
const VERSION = 2;
/** How long a choice is remembered before asking again: 14 days. The Cookie Policy states this too. */
const MAX_AGE = 14 * 24 * 60 * 60 * 1000;

let current: Choices | null = null;
try {
  const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null');
  if (saved?.v === VERSION && Date.now() - saved.at < MAX_AGE) {
    current = { analytics: saved.analytics === true, marketing: saved.marketing === true };
  }
} catch {
  // Storage is blocked or unreadable: ask again.
}

/** The saved choices, or null when the visitor has not chosen yet. */
export const getChoices = () => current;

export function saveChoices(choices: Choices) {
  const before = current;
  current = choices;
  try {
    localStorage.setItem(KEY, JSON.stringify({ v: VERSION, ...choices, at: Date.now() }));
  } catch {
    // Storage is blocked: the choice still holds until the page is closed.
  }
  (Object.keys(choices) as Kind[]).forEach((kind) => {
    if (choices[kind] && !before?.[kind]) window.dispatchEvent(new Event(`cookies-accepted:${kind}`));
  });
}

/** Runs `start` once: now if this kind is already accepted, otherwise when it is. */
export function onConsent(kind: Kind, start: () => void) {
  if (current?.[kind]) start();
  else window.addEventListener(`cookies-accepted:${kind}`, start, { once: true });
}
