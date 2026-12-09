/**
 * Zips the free Christmas collection for /christmas.
 *
 *   pnpm build:christmas
 *
 * Reads the song files in public/songs/christmas-carols/<Artist>/<Title>.md — the public-domain
 * carol pack prepared in chordlist-backend (imports/christmas-pack), copied in by hand — and writes
 * public/songs/chordlist-christmas-carols.zip.
 * The zip holds one top-level folder, so unzipping it in Files never scatters artist folders across
 * Downloads. With no songs, the zip is removed, and the page 404s rather than offer an empty download.
 */
import { existsSync } from "node:fs"
import { readdir, readFile, rm, writeFile } from "node:fs/promises"
import path from "node:path"

import { zipArchive } from "./lib/zip-archive.mjs"

const CONFIG = {
  source: path.join(process.cwd(), "public", "songs", "christmas-carols"),
  output: path.join(process.cwd(), "public", "songs", "chordlist-christmas-carols.zip"),
  folderInZip: "chordlist Christmas Carols",
}

const entries = []
const artists = existsSync(CONFIG.source) ? await readdir(CONFIG.source, { withFileTypes: true }) : []

for (const artist of artists.sort((a, b) => a.name.localeCompare(b.name))) {
  if (!artist.isDirectory() || artist.name.startsWith(".")) continue
  const files = (await readdir(path.join(CONFIG.source, artist.name))).filter((file) => file.endsWith(".md")).sort()

  for (const file of files) {
    const data = await readFile(path.join(CONFIG.source, artist.name, file))
    if (!data.toString("utf8").startsWith("---\n")) {
      throw new Error(`${artist.name}/${file} has no frontmatter; is it a chordlist song file?`)
    }
    entries.push({ name: `${CONFIG.folderInZip}/${artist.name}/${file}`, data })
  }
}

if (entries.length === 0) {
  await rm(CONFIG.output, { force: true })
  console.log("No songs in public/songs/christmas-carols/, so no zip; /christmas stays a 404.")
} else {
  await writeFile(CONFIG.output, zipArchive(entries))
  console.log(`Wrote ${path.relative(process.cwd(), CONFIG.output)} with ${entries.length} songs.`)
}
