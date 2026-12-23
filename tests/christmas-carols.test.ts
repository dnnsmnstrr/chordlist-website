import assert from "node:assert/strict"
import { globSync, readFileSync } from "node:fs"
import test from "node:test"
import { parse } from "yaml"

import { splitFrontmatter } from "../lib/frontmatter"

const files = globSync("public/songs/christmas-carols/*/*/*.md")

test("each carol has the Christmas tag and a short set of chords per section, as the app's own imports do", () => {
  assert.ok(files.length > 0)

  for (const file of files) {
    const { frontmatter } = splitFrontmatter(readFileSync(file, "utf8"))
    const { chords, tags } = parse(frontmatter ?? "") as { chords: string; tags: string[] }

    assert.ok(tags.includes("Christmas"), `${file} has no Christmas tag`)
    // The song list shows this field as written, so it names each chord once rather than every change.
    for (const set of chords.split(",")) {
      const names = set.trim().split(/\s+/)
      assert.equal(new Set(names).size, names.length, `${file} repeats a chord in "${set.trim()}"`)
    }
  }
})
