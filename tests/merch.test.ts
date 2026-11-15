import assert from "node:assert/strict"
import { existsSync, readFileSync } from "node:fs"
import path from "node:path"
import test from "node:test"

import manifest from "../public/merch/manifest.json"
import wordmark from "../lib/merch/wordmark.json"
import {
  composeMerch,
  defaultMerchSpec,
  merchSpecFromParams,
  merchSpecToParams,
  transformPath,
  type MerchSpec,
} from "../lib/merch/compose"
import { loadFont, textOutline } from "../lib/merch/font-outline"
import { merchCopy } from "../locales/en"

test("every ready-made merch file has a title and description", () => {
  const missing = manifest.map((entry) => entry.slug).filter((slug) => !(slug in merchCopy.variants))
  assert.deepEqual(missing, [], "add these to merchCopy.variants in locales/en.ts")
})

test("every ready-made merch file exists and matches what the builder makes from its link", () => {
  for (const entry of manifest) {
    const file = path.join("public", entry.file)
    assert.ok(existsSync(file), `${entry.slug}: ${file} is missing — run pnpm build:merch`)
    const built = composeMerch(merchSpecFromParams(new URLSearchParams(entry.params)), wordmark)
    assert.equal(readFileSync(file, "utf8").trim(), built.svg, `${entry.slug} is stale — run pnpm build:merch`)
  }
})

test("the committed wordmark outline is the one the font draws", () => {
  const font = loadFont(readFileSync(wordmark.font))
  const fresh = textOutline(font, wordmark.text, { size: wordmark.size, tracking: wordmark.tracking })
  assert.equal(fresh.d, wordmark.d, "lib/merch/wordmark.json is stale — run pnpm build:merch")
})

test("a builder link reads back as the layout it was made from", () => {
  const spec: MerchSpec = {
    ...defaultMerchSpec,
    layout: "stacked",
    mark: "tile",
    ink: "#12AB34",
    tileColor: "#FFFFFF",
    glyphColor: "#000000",
    wordmarkScale: 0.5,
    gap: 0.25,
    side: "height",
    mm: 42.5,
  }
  assert.deepEqual(merchSpecFromParams(merchSpecToParams(spec)), spec)
  assert.equal(merchSpecToParams(defaultMerchSpec).toString(), "", "the default layout needs no parameters")
})

test("a hand-edited link falls back to defaults instead of failing", () => {
  const spec = merchSpecFromParams(new URLSearchParams("layout=diagonal&ink=red&mm=-4&gap=abc"))
  assert.equal(spec.layout, defaultMerchSpec.layout)
  assert.equal(spec.ink, defaultMerchSpec.ink)
  assert.equal(spec.gap, defaultMerchSpec.gap)
  assert.ok(spec.mm > 0)
})

test("the requested side gets the requested size", () => {
  const wide = composeMerch({ ...defaultMerchSpec, side: "width", mm: 200 }, wordmark)
  assert.ok(Math.abs(wide.widthMm - 200) < 1e-9)
  const tall = composeMerch({ ...defaultMerchSpec, layout: "stacked", side: "height", mm: 120 }, wordmark)
  assert.ok(Math.abs(tall.heightMm - 120) < 1e-9)
})

test("transformPath scales arcs and moves every absolute command", () => {
  assert.equal(transformPath("M0,0H10V10A5,5 0 0 1 5,15Q1,2 3,4L1,1Z", 2, 1, -1), "M1,-1H21V19A10,10 0 0 1 11,29Q3,3 7,7L3,1Z")
  assert.throws(() => transformPath("M0,0l1,1", 1, 0, 0))
})
