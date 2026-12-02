// The app's name and its word for a bead, each in one place, so either can change in one line.
// (The name is still to be cleared for use; the database, caches and file names never use it.)
export const APP_TITLE = 'Gemlet';
// true: the app says "gem" ("each gem = 5 reps"). false: it says "bead".
export const GEM_WORDING = true;

const ONE = GEM_WORDING ? 'gem' : 'bead';
const MANY = GEM_WORDING ? 'gems' : 'beads';
const cap = s => s[0].toUpperCase() + s.slice(1);
export const W = { bead: ONE, beads: MANY, Bead: cap(ONE), Beads: cap(MANY) };
/** "1 gem", "3 gems". */
export const beadCount = n => `${n} ${n === 1 ? ONE : MANY}`;
