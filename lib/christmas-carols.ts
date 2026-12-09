import "server-only"

import { existsSync } from "node:fs"
import { readdir, readFile } from "node:fs/promises"
import path from "node:path"
import { parse } from "yaml"

import { splitFrontmatter } from "@/lib/frontmatter"

/**
 * The free Christmas collection: the public-domain carol pack prepared in chordlist-backend, copied
 * into `public/songs/christmas-carols/` as `Artist/Title.md`, and the zip of that folder that
 * `pnpm build:christmas` makes. The page lists what is in the folder, so the list and the download
 * cannot disagree.
 */
export const christmasCarolsFolder = path.join(process.cwd(), "public", "songs", "christmas-carols")
export const christmasCarolsZipName = "chordlist-christmas-carols.zip"
export const christmasCarolsZipHref = `/songs/${christmasCarolsZipName}`

export type ChristmasCarol = {
  title: string
  artist: string
  key: string | null
}

/**
 * Every song in the collection, sorted by title. Empty until the export has been copied in and zipped,
 * which is what keeps /christmas a 404 rather than a page with nothing to download.
 */
export async function getChristmasCarols(): Promise<ChristmasCarol[]> {
  if (!existsSync(path.join(process.cwd(), "public", "songs", christmasCarolsZipName))) return []

  const artists = await readdir(christmasCarolsFolder, { withFileTypes: true }).catch(() => [])
  const carols: ChristmasCarol[] = []

  for (const artist of artists) {
    if (!artist.isDirectory() || artist.name.startsWith(".")) continue
    const files = await readdir(path.join(christmasCarolsFolder, artist.name))

    for (const file of files) {
      if (!file.endsWith(".md")) continue
      const source = await readFile(path.join(christmasCarolsFolder, artist.name, file), "utf8")
      carols.push(readCarol(source, artist.name, file.slice(0, -".md".length)))
    }
  }

  return carols.sort((a, b) => a.title.localeCompare(b.title, "en"))
}

/** The frontmatter wins, as in the app; the file and folder names stand in for anything it leaves out. */
function readCarol(source: string, folderArtist: string, fileTitle: string): ChristmasCarol {
  const { frontmatter } = splitFrontmatter(source)
  const fields: unknown = frontmatter ? parse(frontmatter) : null
  const record = typeof fields === "object" && fields !== null ? (fields as Record<string, unknown>) : {}

  return {
    title: typeof record.title === "string" ? record.title : fileTitle,
    artist: typeof record.artist === "string" ? record.artist : folderArtist,
    key: typeof record.key === "string" ? record.key : null,
  }
}
