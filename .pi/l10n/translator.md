# Website translator contract — router

Read by the global `l10n-translator` agent (`~/.pi/agent/agents/l10n-translator.md`) when a task names no contract. This repo translates three sites, each with its own contract; this file only says which one applies. Open the packet only to read its `contract` field, then read that contract in full before any other file, and follow it as written.

- The task gives a packet (`.logs/l10n/<app>/<code>/packets/<segment>.json`, or a fix task naming one) or a bundle (`.logs/l10n/<app>/bundle/bundle.json`): read the file named in its `contract` field — `.pi/l10n/dingpos.md`, `.pi/l10n/sotto.md` or `.pi/l10n/babbby.md`.
- The task is a site glossary ("Site glossary for <code>") and names the app or its glossary path (`dingpos/l10n/glossary/<code>.md`, `sotto/l10n/glossary/<code>.md`, `babbby/l10n/glossary/<code>.md`): read `.pi/l10n/<app>.md`.
- Neither the packet nor the task names an app: end with `BLOCKED: no app named — the packet's contract field or the task must say dingpos, sotto or babbby`.

## Task shape 4 — translate a bundle

Every app's contract covers this shape the same way, so it lives here; read the app's contract first, then this section. A bundle (`npm run l10n -- <app> bundle <code> …`) holds a delta of at most five UI strings for every language that needs them, in one file, so the fixed reading is paid once instead of once per language. It replaces the per-language packets and glossary files:

| field | meaning |
|-------|---------|
| `units` | the UI strings: `id`, `en`, `enHash`, as in the app contract's Task shape 2 |
| `siblingEn` | the en text of every sibling quoted below |
| `languages.<code>.units` | the units this language needs — not always all of them — with `appMatch`, `current`, `stale`, `previousEn` as its packet had them |
| `languages.<code>.glossary` | the rows of the language's app glossary (`source: "app"`) and site glossary (`source: "site"`) whose term the strings mention, with each table's own columns |
| `languages.<code>.siblings` | the language's shipped values for the nearest UI strings under the same top-level key — match their wording |
| `output` | the one file you write, `.logs/l10n/<app>/bundle/out.json` |

Do not read the glossary files. Open a language's own `translation.json` only to grep one word the siblings leave open.

Translate each language on its own, by the app contract's Task shape 2 rules: `appMatch` and its glossary rows win, the contract's register and punctuation rules apply per language. A value in one language is never evidence for another — never carry a word, word order or punctuation from the language before.

Write the output in one `write`, every language and only the units its `units` lists:

```json
{"languages": {"<code>": {"units": [{"id": "...", "enHash": "...", "value": "..."}], "appMatchDeviations": [], "enIssues": []}}}
```

Validate with `npm run -s l10n -- <app> apply-bundle --dry-run`; fix every rejected value with `edit` and re-run until it reports `0 rejected`. Reply with one line: `bundle: <k> units × <n> languages translated, <d> appMatch deviations, <e> enIssues, dry run OK`.
