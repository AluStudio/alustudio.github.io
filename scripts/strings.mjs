// Parser for an iOS app's Localizable.strings, used by the sites' sync-scene-strings scripts.

const STRINGS_ENTRY = /^\s*"((?:[^"\\]|\\.)*)"\s*=\s*"((?:[^"\\]|\\.)*)"\s*;\s*$/;
const STRINGS_NOTE = /^\/\* @([a-z]+)(?: max:(\d+))?(?: — (.*?))? \*\/$/;

const decodeStrings = (raw) =>
  raw.replace(/\\(U[0-9A-Fa-f]{4}|.)/g, (_, c) => (c.length === 5 ? String.fromCharCode(parseInt(c.slice(1), 16)) : { n: "\n", t: "\t", r: "\r" }[c] ?? c));

/** key → { value, note } of an app `.strings` file, in file order; notes come from the line above. */
export function parseStrings(text) {
  const entries = new Map();
  const lines = text.split("\n");
  lines.forEach((line, i) => {
    const match = line.match(STRINGS_ENTRY);
    if (!match) return;
    const note = (lines[i - 1] ?? "").trim().match(STRINGS_NOTE);
    entries.set(match[1], {
      value: decodeStrings(match[2]),
      note: note ? { role: note[1], max: note[2] ? Number(note[2]) : null, gloss: note[3] ?? "" } : null,
    });
  });
  return entries;
}
