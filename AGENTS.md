# AGENTS.md — alustudio.github.io

Static site hosting Alu Studio's four support/profile sites, deployed as a Cloudflare Worker (static assets) under `alu-studio.com`.

## ⚠️ Repo Guardrails

**This repo must never be renamed, deleted, or archived.** It is simultaneously:
1. The source repo for `alu-studio.com` (Cloudflare Worker + all sub-apps).
2. GitHub's permanent `alustudio.github.io` 301 redirect anchor for `alu-studio.com` — this is undocumented-but-relied-upon GitHub Pages behavior (see `docs/specs/hosting.md` §舊網域 301), and it only exists as long as this exact repo exists at this exact name with GitHub Pages custom-domain still configured.

Deleting/renaming/archiving this repo silently breaks the old-domain 301 and leaks accumulated SEO authority with no way to recover it. If a restructure ever seems warranted, read `docs/specs/hosting.md` §為什麼是單一 repo first — a single-repo-vs-split-repo tradeoff was already debated and decided against splitting.

## Structure

```
/
├── home/               # Alu Studio studio page — Vite + React (app showcase)
├── pikgeon/            # Pikgeon support site — Vite + React + Bootstrap + Sass
├── babbby/             # Babbby support site  — Vite + React + Sass, no Bootstrap
├── sotto/              # Sotto support site   — Vite + React + Bootstrap + Sass
├── dingpos/            # DingPOS support site  — Vite + React + Sass, no Bootstrap
├── src/worker.js       # Cloudflare Worker: host/path redirects, asset serving, 404
├── wrangler.jsonc      # Worker + static-assets config (routes, bindings)
├── scripts/            # Shared build-time helpers (e.g. rewrite-seo-tags.mjs)
├── robots.txt, sitemap.xml, llms.txt, index.html, 404.html   # Root-level static files
├── app-ads.txt         # Root-level static file
├── Makefile            # Dev shortcuts
└── .github/workflows/  # CI: test → build all apps → assemble _site/ → wrangler deploy
```

## Local Dev

```bash
make hm   # → http://localhost:5173/home/
make pk   # → http://localhost:5173/pikgeon/
make bb   # → http://localhost:5173/babbby/
make st   # → http://localhost:5173/sotto/
make dp   # → http://localhost:5173/dingpos/
```

Auto-installs `node_modules` if missing.

### Background Dev Server (for browser-tools / screenshots)

`make pk` etc. are foreground — they die when the shell exits.  
When you need a server that survives across tool calls (e.g. for `browser-screenshot.js`):

```bash
cd <app> && nohup npx vite preview --port 4173 --host > /dev/null 2>&1 &
disown
```

Without `nohup` + `disown`, background processes receive SIGHUP when the `Bash` tool's shell session ends.

Stop it:

```bash
kill $(lsof -t -i :4173)
```

## Deploy

Push to `main` → GitHub Actions builds all apps, assembles `_site/`, generates `_site/sitemap.xml` with git-derived `lastmod` (`scripts/generate-sitemap.mjs`), prerenders every sitemap route with headless Chrome (`scripts/prerender.mjs` — AI crawlers don't execute JS; an empty render fails the build), and runs `wrangler deploy` (Cloudflare Worker with static assets) under `alu-studio.com`.
No manual deploy. No preview script needed — `make pk` / `make bb` / etc. covers dev workflow.

Root-level Worker logic (`src/worker.js`) owns all redirect/header behavior — no `_redirects`/`_headers` files. Run its regression tests with `npm test` (repo root).

## Sub-app Notes

- Each uses `base: '/<app-name>/'` in `vite.config.js` — paths are sub-directory scoped.
- Each has its own `package.json` / `package-lock.json` — no shared root deps.
- Each app's `scripts/copy-spa-pages.js` rewrites per-route `canonical`/`og:url` and sets per-route `title`/`description` on copy (via the shared `scripts/rewrite-seo-tags.mjs` helper) — every route ships a real, self-canonical HTML file, no client-side SPA fallback.
- FAQ/accordion content must stay in the DOM when collapsed (`hidden` attr, not conditional render) — crawlers only see initial HTML; prerender can't capture unmounted nodes. SEO/AEO ground rules: `docs/specs/seo-aeo.md`.
- DingPOS FAQ is versioned against the App Store: an article for a post-1.0 feature carries `since` (the version that first shipped it), and the support page shows `VERIFIED_APP_VERSION` (the release the whole FAQ was last checked against). Rules and the per-release routine live in `dingpos/src/data/faq/version.js`; the build rejects a `since` newer than `VERIFIED_APP_VERSION`, so articles for an unreleased version wait on a `faq-<version>` branch until the App Store serves it. Retiring an indexed article slug needs a 301 in `MOVED_PATHS` (`src/worker.js`).
- DingPOS prices and the plan feature matrix live in `dingpos/src/data/plans.js`, mirrored from the product repo's `docs/specs/subscription/tiers.md` — change both together. Every price renders in TWD and USD; an inline script in `dingpos/index.html` sets `<html data-currency>` before first paint (saved choice → time zone → language) and CSS hides the other currency, so prerendered HTML never flashes the wrong price.
- DingPOS product screenshots ship as pure screen captures, one set per site language (the app in that language), and the device bezel is drawn in CSS. `dingpos/scripts/capture-screenshots.sh <raw-root>` drives the app on the iPad Pro 11-inch (M5) simulator through the four home screens in every language, on the `screenshots-en` / `screenshots-zh` fixtures (never the tweak menu's fake-data generator — it randomizes prices into nonsense); its header lists the setup (build, product photos from the app repo's `scripts/screenshots/README.md`). `dingpos/scripts/build-screenshots.sh <raw-root>` then crops the status bar and bottom corner, resizes, and writes `public/shots/<code>/<name>.webp` plus a 1080w phone copy; `src/data/shots.js` names the files and their sizes, and the build fails while a shipped language lacks one. Both are local authoring tools — outputs are committed, so CI never runs them. Re-capture after the app changes one of those screens, and when a language ships.
- DingPOS FAQ (support) articles are illustrated with per-language screen captures: a `shot` block names a picture that lives at `dingpos/public/faq/<code>/<name>.webp`, made only by `dingpos/scripts/capture-faq-shots.sh <raw-root>` (the released app on UI-test fixtures, iPad simulator; its header lists the setup) and `dingpos/scripts/build-faq-shots.sh <raw-root>`, which also writes the per-language sizes in `src/data/faq/shot-sizes.js` — never edit `public/faq` or `shot-sizes.js` by hand, and re-capture a language when the app changes one of those screens or a language ships; the build fails while a shipped language lacks a shot. en and zh-Hant drafts are written by the `faq-writer` project agent from a brief checked against the app (`.pi/faq/dingpos.md`), cleaned by `guide-cleaner`, and converted into the pack by `node scripts/faq-md.mjs <draft.md> <pack.js>`. Rules: `docs/specs/seo-aeo.md` §FAQ 圖文.
- DingPOS language is URL-driven: English at `/dingpos/...`, every other language at `/dingpos/<prefix>/...` (`zh-hant`, `zh-hans`, `ja`, …). The 32 languages, their prefixes and which are `shipped` live in `dingpos/l10n/languages.json`, which mirrors the app's `l10n/languages.json`; `dingpos/src/i18n.js` and `copy-spa-pages.js` both read it, and a page loads only its own language's strings and FAQ pack. `i18n.js` reads the prefix once and sets the router `basename`, so in-app `<Link to="/pricing/">` stays in the current language (the basename ends in `/`, and every `to` is the trailing-slash form so links never cost a 307); the language switcher is a list of real `<a href>` links to the other URLs, so crawlers can follow it. There is no browser-language detection, by design. The de pages announce only `de-AT` and `de-CH` (registry `hreflangTags`) and carry a Germany/Austria notice (`dingpos/src/data/market-notices.js`): DingPOS has no TSE and may not be advertised in Germany. After adding a route or shipping a language, run `node dingpos/scripts/copy-spa-pages.js --write-sitemap` — the build fails while the root `sitemap.xml` disagrees with the pages. Rules: `docs/specs/seo-aeo.md` §多語系 URL.
- DingPOS, Sotto and Babbby translated languages (registry `kind: translated` — DingPOS ja, th, ko, …; Sotto ja, ko, de, es, fr, it, pt-BR, ru, ar; Babbby ja, ko, es, pt-BR, de, fr) are translated from en only by the global `l10n-translator` and `l10n-reviewer` agents through the global l10n engine: `l10n <app> …` (config `l10n/config.json`; `npm run l10n -- …` calls the same tool; `<app>` is `dingpos`, `sotto` or `babbby`, and only `l10n check` may omit it). Each app has its own contract, `.pi/l10n/dingpos.md`, `.pi/l10n/sotto.md` and `.pi/l10n/babbby.md`, named in every packet's `contract` field; reviewers also read `.pi/l10n/review.md`. Packets reuse the app repo's strings, and DingPOS's and Babbby's glossaries (the Sotto app has none). Their `translation.json` and pack (`articles.<code>.js`, `guides.<code>.js`) are generated by `l10n <app> apply <code>` — never edit them by hand. Orchestration (a feature's new strings, a new language, zh-Hans) follows the global `l10n` skill with this repo's facts and deviations in `docs/LOCALIZATION.md`: translator children are dispatched only through `~/.pi/agent/workflows/l10n-translate.js` with the jobs `l10n <app> jobs <code> …` prints, and a fan-out session only dispatches and reads results — inspection and fix-ups go to worker subagents. The l10n gates (`l10n check`, `l10n zh-hans --check`) run locally only: CI has no engine, so run the `docs/LOCALIZATION.md` gate before every push that touches copy. Procedure and the reasons (quota cost): `docs/specs/seo-aeo.md` §翻譯語言.
- Acquisition guide drafts (en and zh-Hant) are written by the `guide-writer` project agent from a fact-checked brief, then cleaned of AI tone by the `guide-cleaner` project agent, as restricted Markdown that `node scripts/guide-md.mjs <draft.md> <pack.js>` appends to the pack; rules live in `.pi/guides/writer.md` and one `.pi/guides/<app>.md` per app (Babbby and Sotto so far). A Sotto emotional essay skips `guide-writer`: the main session writes zh-Hant, then en (`.pi/guides/sotto.md` §Emotional essays). Procedure: `docs/specs/seo-aeo.md` §獲客文章.
- DingPOS zh-Hans is generated from zh-Hant by `l10n zh-hans` (`npm run zh-hans`) — never edit `zh-Hans/translation.json` or `articles.zh-Hans.js` by hand; edit en / zh-Hant, run `l10n zh-hans`, and review the changed entries with the global `l10n-reviewer` in its zh-Hans mode (contract `.pi/l10n/zh-hans.md`). `l10n zh-hans --check` fails when the generated files are stale; it is part of the local gate, not CI. Its `appGlossary` (`l10n/zh-hans/dingpos.json`) mirrors the DingPOS app's zh-Hans glossary so the site names screens the way the app does — change both together. Procedure: `docs/specs/seo-aeo.md` §簡中由繁中產生.
- Sotto language is URL-driven the same way, in 12 languages: English at `/sotto/...`, the others under `/sotto/<prefix>/...` (`zh-hant`, `zh-hans`, `ja`, `ko`, `de`, `es`, `fr`, `it`, `pt-br`, `ru`, `ar`; Arabic is `dir="rtl"`). The languages, prefixes and which are `shipped` live in `sotto/l10n/languages.json` (codes are the sotto-ios lproj ids); `sotto/src/i18n.js` and `copy-spa-pages.js` both read it. After adding a route, a guide or shipping a language, run `node sotto/scripts/copy-spa-pages.js --write-sitemap` — the build fails while the root `sitemap.xml` disagrees with the pages. The build fails when any locale is missing or adds an en key (there is no fallback language), when a guide pack drifts from en's slugs, or when two pages share a title or description. Sotto loads only the page's own language at runtime and hydrates (`hydrateRoot`), with the same render-purity rules as DingPOS.
- Babbby language is URL-driven the same way, in the nine languages babbby-ios ships (the seven beyond en and zh-Hant went live on the site before the app release that adds them, by the owner's choice): English at `/babbby/...`, the others under `/babbby/<prefix>/...` (`zh-hant`, `zh-hans`, `ja`, `ko`, `es`, `pt-br`, `de`, `fr`). The registry is `babbby/l10n/languages.json` (codes are the babbby-ios lproj ids); `babbby/src/i18n.js`, `copy-spa-pages.js` and `scripts/generate-sitemap.mjs` read it. zh-Hant is written by the owner; zh-Hans is generated from it by `npm run zh-hans`, and ja, ko, es, pt-BR, de and fr are translated from en through `npm run l10n -- babbby …` under `.pi/l10n/babbby.md` — never edit those `translation.json` files by hand. FAQ, privacy and terms are UI strings; Babbby guides (`/babbby/guides/<slug>/`) come from one pack per language, `babbby/src/data/guides/guides.<code>.js`, Sotto-style: en is the source, zh-Hant is the owner's, zh-Hans is generated and the translated packs come from `npm run l10n -- babbby apply`. A guide may carry AI-generated illustrations (`image` blocks, files in `babbby/public/guides/` shared by every language, never app UI; rules in `docs/specs/seo-aeo.md` §獲客文章). Guides are written for every market, so a fact that differs by country names the countries, and an activity a guide names uses the app's activity-library name in that language. After adding a route or a language, run `node babbby/scripts/copy-spa-pages.js --write-sitemap`; the build fails while `sitemap.xml` disagrees with the pages, when a locale is missing or adds an en key, or when two pages share a title or description. Per-page titles and descriptions live in the locales (`landing.meta_*`, `faq.meta_*`, `privacy_policy.meta_description`, `terms.meta_description`).
- DingPOS guides (`/dingpos/<prefix>/guides/<slug>/`) are acquisition articles written per market, not translated: fees, laws and payment brands differ by country, and a language is not a market (zh-Hant is Taiwan and Hong Kong). Only a language with `dingpos/src/data/guides/guides.<code>.js` has a guides section, its strings live in the pack's `ui` (not `translation.json`), its pages carry no hreflang, and zh-Hans is never generated from it. Every rate or rule cites a source and a `checked` date. Rules: `docs/specs/seo-aeo.md` §獲客文章.
- Sotto guides (`/sotto/guides/<slug>/`) come from one pack per language, `sotto/src/data/guides/guides.<code>.js`; the schema lives at the top of `guides.en.js`, a guide may carry AI-generated illustrations (`image` blocks, files in `sotto/public/guides/` shared by every language; rules in `docs/specs/seo-aeo.md` §獲客文章), and the ring-size table every pack shares (mirroring the iOS app's `UnitConversionService`) is `ring-sizes.js`. The translated languages' packs are generated by `npm run l10n -- sotto apply`, which copies the ring-size rows from en, so they are never translated. Sotto's zh-Hans (UI strings and guides) is generated from zh-Hant by `npm run zh-hans`, like DingPOS's — never edit it by hand. Rules: `docs/specs/seo-aeo.md` §獲客文章 and §簡中由繁中產生.
- Sotto's home page quotes real App Store reviews (all from the Taiwan storefront, the only one with written reviews): authors and the rating in `sotto/src/data/reviews.js`, copy under `reviews` in each locale — zh-Hant is the reviewer's own words, zh-Hans is converted from it like the rest of its copy, and the other languages translate them and say so in `reviews.source`. Refresh from `asc reviews list --app 6763928854 --include-response`, and update the rating count and month together. Its redrawn screens (`HeroPhone.jsx`, `FeatureVisuals.jsx`) draw the app's own strings: `node sotto/scripts/sync-scene-strings.mjs` copies the keys listed in `sotto/src/data/scenes/keys.js` (and the question cards' ids from `ConversationPrompts.json`) from the local sotto-ios checkout into committed per-language packs (`sotto/src/data/scenes/strings.<code>.json`, zh-Hans from the app's own) — never edit those by hand; re-run it when the app rewords one of those strings or a language is added, and the build fails when a shipped language's pack lacks a key. The person, bio and field values are demo data and stay in each locale's `scene`.
- Home's app cards redraw each app's real screen (`home/src/scenes.jsx`, `home/src/_scenes.scss`) and act out its core task through `useStory` (`home/src/story.js`; Sotto's, DingPOS's and Babbby's home pages run copies, `sotto/src/story.js`, `dingpos/src/story.js` and `babbby/src/story.js` — change all four together). Step 0 is the finished frame, so prerendered HTML and reduced motion show it. Scene interface strings (cart, field labels, recognition status) are copied verbatim from the product repos' localizations — fix wording there first, then copy it over. A scene renders in the page language only when the app ships that language (`languages` in `home/src/apps.js`), English otherwise; for an app with `languageInUrl`, the card links to that language's URL under the same rule. Babbby's scene strings in each home locale's `scene.babbby` are copied from the Babbby site's synced packs (`babbby/src/data/scenes/strings.<code>.json`), so copy them again when those packs change. The hero headline is `title_1` + `title_sep` + `title_2`: one line from 1024px, two lines without the separator below it, so measure every language's width after changing it.
- DingPOS's home page follows the same two skills as home (landing-page-design, design-to-motion): spacing, type scale and radius resolve only through `dingpos/src/assets/scss/_tokens.scss`, icons are `@phosphor-icons/react` SVG (no icon font, no Bootstrap), and its scenes (`dingpos/src/components/Scenes.jsx`: the feature cards, the privacy band's Settings → Cloud Backup screen, and the onboarding wizard) redraw the iPad app with the app's own strings in every language. `node dingpos/scripts/sync-scene-strings.mjs` copies the keys listed in `dingpos/src/data/scenes/keys.js` from the local app repo's `Localizable.strings` into committed per-language packs (`dingpos/src/data/scenes/strings.<code>.json`) — never edit those by hand; re-run it when the app rewords one of those strings or a language is added, and the build fails when a shipped language's pack lacks a key. Product names are shop data, not app strings, so scenes never show them: products are their demo-catalogue photos (`dingpos/public/scene-*.webp`), and other shop data (prices, the tier name, the store name) is the same in every language. Country names and clock times come from CLDR at sync time, so render never reads a clock or a locale. A scene acts out only what the app does — e.g. each cloud holds one backup that the next one replaces (the app's `CONTEXT.md` §Backup & restore), so the backup scene has no snapshot history. FAQ category icons keep their `bi-*` names in the data packs as identifiers; `CategoryIcon.jsx` maps them to SVG. The privacy band's headline is the B11 tagline reveal (`TaglineReveal.jsx`): a CSS scroll timeline, one unit per word, or per character in Chinese and Japanese.
- Webfonts, in-page images, and Lighthouse measurement follow `docs/specs/performance.md` — never link `fonts.googleapis.com`, and measure the live site, not `wrangler dev`.
- Babbby's site follows the same two skills (landing-page-design, design-to-motion) in the app's "Soft Earth" palette (babbby-ios `DesignSystem/AppColor.swift`): tokens in `babbby/src/assets/scss/_tokens.scss`, Manrope with system CJK faces, `@phosphor-icons/react` SVG, no Bootstrap. Its home scenes (`babbby/src/components/Scenes.jsx`: the hero's Today screen, the age filter, Materials I Have, Stats) draw the app's own strings, built-in activity names and material names: `node babbby/scripts/sync-scene-strings.mjs` copies what `babbby/src/data/scenes/keys.js` lists from the local babbby-ios checkout (`Localizable.strings` and `ActivityData/`) into committed packs (`babbby/src/data/scenes/strings.<code>.json`), plus the week strip's weekdays from CLDR — never edit those by hand; re-run it when the app rewords a listed string, changes its activity data or adds a language. Activities are named by position (`age/category/index` in ActivityData, the same in every language), and the sync fails when a material step lists an activity that needs none of the step's materials, so the filter scene never shows a result the app would not. The child's name is demo data in each locale's `scene`; the stats numbers are demo data in `Scenes.jsx`.
- DingPOS, Sotto and Babbby hydrate their prerendered DOM (`hydrateRoot`); home and pikgeon still re-render it with `createRoot`. A DingPOS, Sotto or Babbby component must render the same output in the prerender's headless Chrome and on the visitor's device, so never read the clock, viewport, or storage during render (the footer year is the build year for this reason). `scripts/prerender.mjs` reloads every `/dingpos/`, `/sotto/` and `/babbby/` route after writing it and fails the build on a React hydration error or a replaced DOM. Rules: `docs/specs/seo-aeo.md` §Prerender.
- Every app mounts `<BrowserRouter>`, not `createBrowserRouter`. React Router's data-router features are therefore unavailable, and the ones that are props fail *silently* rather than erroring — `<Link viewTransition>` is accepted and never calls `startViewTransition`. `dingpos/src/components/TransitionLink.jsx` drives it by hand instead; verify any such prop actually fires before believing it works.
- Route changes scroll to top from one place (`dingpos/src/components/ScrollToTop.jsx`, and its copies in `sotto/` and `babbby/`), not per page: it has to run in `useLayoutEffect` with `behavior: "instant"`, because an effect scrolls after paint and `html { scroll-behavior: smooth }` turns the correction into a visible slide. POP is left to the browser so Back keeps the reader's place.
- Runtime: Node 22, npm.

## Product Repos

Site content (features, FAQ) makes claims about app behavior — the app's source repo is the source of truth. Verify there before adding or removing a claim.

| Site | Product repo(s) |
|------|-----------------|
| `pikgeon/` | `~/Developer/alustudio/pikgeon-ios`, `~/Developer/alustudio/pikgeon-android` |
| `babbby/` | `~/Developer/alustudio/babbby-ios` |
| `sotto/` | `~/Developer/alustudio/sotto` (monorepo: `sotto-ios` + `sotto-android`) |
| `dingpos/` | `~/Developer/alustudio/DingPOS` |
| `home/` | — studio page; its app scenes mirror the four product repos above |

## Conventions

- Commits: Conventional Commits (`feat|fix|refactor|build|ci|chore|docs|style|perf|test`).
- Docs: current rules live in `docs/specs/`; in-flight work lives in `docs/drafts/` and is deleted once its rules land in a spec (doc-system skill). Backlog lives in Linear, not in docs.

## Project Skills

Ten UI/animation skills from [emilkowalski/skills](https://github.com/emilkowalski/skills) load via `.pi/settings.json`: the repo is a plain clone at `~/Developer/emilkowalski/skills` (from `make -C ~ install-skill-packs` — a target in the home-directory Makefile, not this repo's — outside pi's auto-discovery), and this repo declares it as a local-path package with the web subset. Manage with the global `/ui-skills` prompt template; update by re-running `make -C ~ install-skill-packs` — `pi update` never touches a local-path package. `animate-expo` (React Native), `ask-sonner` (not a dependency), `write-swift` (Swift language guidance), and `mobile-native` stay off.

Three globally installed skills are off in this repo only, since it has no iOS or self-improvement work: `maestro` (auto-discovered) is a pair of `skills` entries, the plain path then the same path with `-`; `swift-concurrency` and `learn-loop` (from global packages) are `autoload: false` package entries carrying a `-skills/<name>` filter, which act as a delta over the global package instead of installing a project copy. The plain `maestro` line looks redundant but claims the path into project scope so the `-` line can remove it — delete it and the skill silently returns.

`ui-design-principles` (typography, color, spacing, interaction states, UX writing, AI-slop checklist) is enabled by listing `~/.pi/agent/skill-library/ui-design-principles` in the `skills` array of `.pi/settings.json`; `skill-library/` is never auto-discovered, so that entry is the only thing that turns it on. Both `~/` paths are the `/ui-skills` opt-in idiom, not a leak: pi expands `~` per machine and skips a missing path silently, so the entries are inert where the sources are absent. Do not "fix" them away.

`review-animations`, `pick-ui-library`, and `prototype` carry `disable-model-invocation: true` upstream — they stay out of the system prompt and only run via `/skill:<name>`.

**Repo rules override skill advice.** These skills assume a conventional React app; three constraints here do not match that assumption:
- Collapsed FAQ/accordion content stays in the DOM (see Sub-app Notes) — no mount/unmount exit animations on that content, or prerender loses it.
- No animation library is installed: pikgeon and sotto use Bootstrap 5 + Sass; home, dingpos and babbby use Sass only. Advice naming Motion/Framer Motion means adding a dependency to all five apps — confirm before doing that.
- **No JS-gated scroll reveals.** `scripts/prerender.mjs` writes the rendered DOM back to each `index.html`, so an IntersectionObserver pattern that starts at `opacity: 0` ships that hidden state as the served HTML — the page then renders blank until React remounts, and stays blank forever without JS. Entrance motion must be a pure-CSS `animation` (it plays with no JS and leaves nothing hidden). The DingPOS hero (`dingpos/src/assets/scss/home.scss`) is the worked example. Scroll-linked reveals use CSS scroll-driven animations (`animation-timeline: view()` inside `@supports`), as in `home/src/index.scss` and `dingpos/src/assets/scss/base.scss`; browsers without them simply show the content.

### SEO skills (claude-seo)

[AgriciDaniel/claude-seo](https://github.com/AgriciDaniel/claude-seo) v2.3.1 is installed machine-locally: 23 `seo*` skills in `.pi/skills/` and 18 `seo-*` agents in `.pi/agents/`, all gitignored (the Python + Chromium runtime is ~1 GB), so another machine has none of it until installed there. Run bundled scripts from the repo root as `.pi/skills/seo/scripts/claude-seo run <script.py>` — the skill paths are cwd-relative; `claude-seo doctor --json` checks the runtime.
- The `seo-*` agents declare Claude Code tool names (`Glob`, `WebFetch`) and bare model names, so they may not run under pi-subagents; audits here run the bundled scripts plus Lighthouse directly instead.
- Google credentials are machine-local too, in `~/.config/claude-seo/` (GCP project `alu-studio-seo`, owned by the studio Google account that owns the GSC property): service account `claude-seo@alu-studio-seo.iam.gserviceaccount.com` with Full permission on GSC `sc-domain:alu-studio.com`, plus an API key restricted to PageSpeed Insights + CrUX. `google_auth.py --check --json` reports the tier. A machine without these files runs PSI on the shared, usually exhausted quota — use `npx lighthouse` there.
- GA4 is intentionally unconfigured: the site ships no GA4 tag, and adding one (consent, privacy policy, a third-party script on five apps) was declined on 2026-10-25. Organic search numbers come from GSC; real-user metrics from Cloudflare Web Analytics.
- `docs/specs/seo-aeo.md` owns this site's SEO decisions — skill advice that contradicts it (llms.txt investment, FAQ rich results) loses.

## Linear

Tickets for this repo: label `fe` on team `OH`. Narrow to one sub-site by adding its product label (`--label pikgeon` / `babbby` / `sotto`; repeated `--label` is ANDed).

```bash
LINEAR_API_KEY="$(cat ~/.config/linear/api_key)" linear issue query --team OH --label fe
```
