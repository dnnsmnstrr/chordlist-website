/**
 * Zips the free Christmas collections for /christmas and /de/weihnachten.
 *
 *   pnpm build:christmas
 *
 * Reads the song files in public/songs/christmas-carols/<language>/<Artist>/<Title>.md and writes one
 * zip per language into public/songs/. Each zip holds one top-level folder, so unzipping it in Files
 * never scatters artist folders across Downloads. A language with no songs loses its zip, and its
 * page 404s rather than offer an empty download.
 */
import { existsSync } from "node:fs"
import { readdir, readFile, rm, writeFile } from "node:fs/promises"
import path from "node:path"

import { zipArchive } from "./lib/zip-archive.mjs"

const CONFIG = {
  source: path.join(process.cwd(), "public", "songs", "christmas-carols"),
  // Keep the file names in step with christmasCarolsZipName in lib/christmas-carols.ts.
  collections: {
    en: { zip: "chordlist-christmas-carols.zip", folderInZip: "chordlist Christmas Carols" },
    de: { zip: "chordlist-weihnachtslieder.zip", folderInZip: "chordlist Weihnachtslieder" },
  },
}

for (const [language, { zip, folderInZip }] of Object.entries(CONFIG.collections)) {
  const source = path.join(CONFIG.source, language)
  const output = path.join(process.cwd(), "public", "songs", zip)
  const entries = []
  const artists = existsSync(source) ? await readdir(source, { withFileTypes: true }) : []

  for (const artist of artists.sort((a, b) => a.name.localeCompare(b.name))) {
    if (!artist.isDirectory() || artist.name.startsWith(".")) continue
    const files = (await readdir(path.join(source, artist.name))).filter((file) => file.endsWith(".md")).sort()

    for (const file of files) {
      const data = await readFile(path.join(source, artist.name, file))
      if (!data.toString("utf8").startsWith("---\n")) {
        throw new Error(`${language}/${artist.name}/${file} has no frontmatter; is it a chordlist song file?`)
      }
      entries.push({ name: `${folderInZip}/${artist.name}/${file}`, data })
    }
  }

  if (entries.length === 0) {
    await rm(output, { force: true })
    console.log(`${language}: no songs, so no zip; its page stays a 404.`)
  } else {
    await writeFile(output, zipArchive(entries))
    console.log(`${language}: wrote ${path.relative(process.cwd(), output)} with ${entries.length} songs.`)
  }
}
