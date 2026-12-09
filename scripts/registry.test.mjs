import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const REPO = join(dirname(fileURLToPath(import.meta.url)), "..");
const languages = (app) => JSON.parse(readFileSync(join(REPO, app, "l10n", "languages.json"), "utf8")).languages;

test("registry (DingPOS): every prefix is its hreflang in lowercase, and es-419 is served as es", () => {
  const list = languages("dingpos");
  assert.equal(list.length, 32);
  assert.equal(new Set(list.map((l) => l.pathPrefix)).size, list.length);
  for (const l of list) assert.equal(l.pathPrefix, l.code === "en" ? "" : l.hreflang.toLowerCase(), l.code);
  const es = list.find((l) => l.code === "es-419");
  assert.deepEqual([es.hreflang, es.pathPrefix], ["es", "es"]);
  assert.equal(list[0].code, "en");
});

test("registry (Sotto): the sotto-ios languages, prefixes are hreflang in lowercase, only ar is right-to-left", () => {
  const list = languages("sotto");
  assert.deepEqual(list.map((l) => l.code), ["en", "zh-Hant", "zh-Hans", "ja", "ko", "de", "es", "fr", "it", "pt-BR", "ru", "ar"]);
  assert.equal(new Set(list.map((l) => l.pathPrefix)).size, list.length);
  for (const l of list) assert.equal(l.pathPrefix, l.code === "en" ? "" : l.hreflang.toLowerCase(), l.code);
  assert.deepEqual(list.filter((l) => l.dir).map((l) => [l.code, l.dir]), [["ar", "rtl"]]);
  assert.deepEqual(
    list.filter((l) => l.kind !== "translated").map((l) => [l.code, l.kind]),
    [["en", "source"], ["zh-Hant", "owner"], ["zh-Hans", "generated"]],
  );
});
