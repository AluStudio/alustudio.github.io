---
summary: l10n facts for the DingPOS, Sotto and Babbby sites — surfaces, contracts, gate, worker and ship steps read by the global l10n skill, plus where this repo departs from it
read_when:
  - Translating new or changed en strings into the sites' translated languages, or adding a DingPOS site language
  - Regenerating or reviewing zh-Hans
  - Changing l10n/config.json, a contract under .pi/l10n/, or the l10n gate
---

# Localization

翻譯、簡中產生與檢查都由全域的 `l10n` engine 做（`~/.pi/agent/bin/l10n`，程式在 `~/.pi/agent/l10n/`），流程與政策在全域 skill `~/.pi/agent/skills/l10n/`，這份文件只放本 repo 的事實與例外。

- 設定：`l10n/config.json`，三個 surface（`dingpos`、`sotto`、`babbby`），各自的 registry、字串、pack、manifest、site glossary、app repo 與進度檔位置都在裡面。
- 簡中資料：`l10n/zh-hans/<surface>.json`（`appGlossary`、`siteGlossary`、`rowColumnEntries`、`overrides`），規則見 `docs/specs/seo-aeo.md` §簡中由繁中產生。
- 合約：translator 與 reviewer 讀 `.pi/l10n/<surface>.md`，reviewer 另讀 `.pi/l10n/review.md`；簡中審查讀 `.pi/l10n/zh-hans.md`。
- 指令：`l10n <surface> new|sync|jobs|apply|bundle|apply-bundle|progress <code> …`、`l10n check`、`l10n zh-hans [--check] [--base <ref>]`。`npm run l10n -- …` 與 `npm run zh-hans` 轉呼叫同一支 engine，產生檔開頭的註記仍寫這兩個指令。
- 網站為什麼這樣翻（只從 en 翻、用詞跟 app 一致、派工形狀與審查收斂的理由）：`docs/specs/seo-aeo.md` §翻譯語言。

## Facts

```yaml
repo: alustudio.github.io
surfaces:
  dingpos:
    contract: .pi/l10n/dingpos.md
    zhHansContract: .pi/l10n/zh-hans.md
    appRepo: ~/Developer/alustudio/DingPOS
  sotto:
    contract: .pi/l10n/sotto.md
    zhHansContract: .pi/l10n/zh-hans.md
    appRepo: ~/Developer/alustudio/sotto
  babbby:
    contract: .pi/l10n/babbby.md
    zhHansContract: .pi/l10n/zh-hans.md
    appRepo: ~/Developer/alustudio/babbby-ios

checkout: single
branch: "dingpos-l10n/{code}"
base: main

worker:
  launch: --model anthropic/claude-sonnet-5-5 --thinking medium --approve
  name: "l10n-{code-lowercase}"
  timeout_minutes: 60

gate:
  - npm test
  - l10n check
  - l10n zh-hans --check
  - cd dingpos && npm run build
  - trash _site 2>/dev/null; mkdir -p _site/dingpos && node scripts/generate-sitemap.mjs --out _site/sitemap.xml && cp -r dingpos/dist/* _site/dingpos/ && node scripts/prerender.mjs --site-dir _site --only /dingpos/
review:
  packetsPerChild: 4
ship:
  - dingpos/l10n/languages.json sets "shipped": true on the {code} entry (that one value, nothing else)
  - node dingpos/scripts/copy-spa-pages.js --write-sitemap, then grep -c '/dingpos/<pathPrefix>/' sitemap.xml is 64 (pathPrefix from the registry, e.g. es for es-419)
```

## Deviations

| 項目 | 做法 | 為什麼 |
|------|------|--------|
| 新語言只做 DingPOS | `/l10n-commander` 與 `/l10n-worker` 的 surface 一律是 `dingpos`；Sotto 與 Babbby 只走 feature-delta 與 zh-Hans。 | 網站的語言跟著 app：Sotto 新語言等 app 先上，Babbby 的語言已和 app 一致（`docs/specs/seo-aeo.md` §翻譯語言）。 |
| Gate 換 surface | feature-delta 或 zh-Hans 動到 sotto 或 babbby 時，gate 的 build 與 prerender 把 `dingpos` 換成該 surface（`cd sotto && npm run build`、`--only /sotto/`）；動到幾個就跑幾個。 | 每個站各自 build 與 prerender，只跑 dingpos 會放過壞掉的站。 |
| l10n gate 只在本機 | CI 的 `npm test` 不含 l10n 檢查；每次改文案與 worker 都在 push 前跑完整 gate（含 `l10n check`、`l10n zh-hans --check`）。 | GitHub runner 沒有 `~/.pi`，engine 不在 repo 裡（owner 2026-12-08）。代價：從別處 push 的過期翻譯或手改的簡中，deploy 不會擋。 |
| Worker preflight | 加檢：app 有這個語言（`~/Developer/alustudio/DingPOS/l10n/glossary/{code}.md` 與 `DesignSystem/Sources/Resources/Strings/{code}.lproj/Localizable.strings` 存在）；root 與 `dingpos/` 有 `node_modules`（缺就 `npm ci`）。 | `sync` 需要 app 的 glossary 與字串，缺了會到 translate 才失敗；gate 的 build 需要依賴。 |
| Glossary 任務 | 任務另外寫明 app glossary 的路徑（上一列那個檔案）。 | 合約要 translator 先讀 app glossary，site glossary 不重新定義 app 的詞。 |
| Review 分組 | `review.packetsPerChild: 4`：一個 reviewer child 審同一語言約四個 segment，每個 segment 一節（標題、findings、`Reviewed units:`、VERDICT），逐節存到 `review/round-<n>/<segment>.md`。 | 固定讀取成本（合約、兩份 glossary）一個 child 付一次；仍然一個 child 只審一種語言。 |
| Park commit 範圍 | BLOCKED 時只 stage `dingpos/l10n dingpos/src sitemap.xml`。 | 單一 checkout，worker 只動這三處；其他變更不是它的。 |
| Catch-up 衝突 | `dingpos/l10n/languages.json` 或 `sitemap.xml` 衝突時（只會發生在已 ship 過的 held branch）取 main 的版本，ship 步驟會重建。 | 這兩個檔案的該語言內容全由 ship 步驟產生。 |
| 短字串不審 | feature-delta 只有幾個短 UI 字串時可以不送審查；一篇新文章或一整段新文案照常每種語言審。 | 網站改用 engine 前的規則（`docs/specs/seo-aeo.md` §翻譯語言），原文沒有寫理由；owner 確認前照舊。 |
| 產生檔註記 | 產生檔開頭仍寫 `scripts/l10n.mjs`、`scripts/gen-zh-hans.mjs` 與 `npm run l10n -- <app> …`、`npm run zh-hans`。 | 改註記會動到每個產生檔，要 owner 另外核准一個只改註解的 diff；npm 指令仍然可用。 |
