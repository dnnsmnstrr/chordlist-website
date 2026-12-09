import "server-only"

import { existsSync } from "node:fs"
import { readdir, readFile } from "node:fs/promises"
import path from "node:path"
import { parse } from "yaml"

import { splitFrontmatter } from "@/lib/frontmatter"
import type { Language } from "@/locales"

/**
 * The free Christmas collections, one per language: song files in
 * `public/songs/christmas-carols/<language>/<Artist>/<Title>.md`, and the zip of each folder that
 * `pnpm build:christmas` makes. The page lists what is in the folder, so the list and the download
 * cannot disagree. The English set is the public-domain carol pack prepared in chordlist-backend.
 */
export const christmasCarolsZipName = {
  en: "chordlist-christmas-carols.zip",
  de: "chordlist-weihnachtslieder.zip",
} as const satisfies Record<Language, string>

export function christmasCarolsZipHref(language: Language) {
  return `/songs/${christmasCarolsZipName[language]}`
}

export type ChristmasCarol = {
  title: string
  artist: string
  key: string | null
}

/**
 * Every song in a language's collection, sorted by title. Empty until its files and zip are there,
 * which is what keeps that language's page a 404 rather than a page with nothing to download.
 */
export async function getChristmasCarols(language: Language): Promise<ChristmasCarol[]> {
  const songs = path.join(process.cwd(), "public", "songs")
  if (!existsSync(path.join(songs, christmasCarolsZipName[language]))) return []

  const folder = path.join(songs, "christmas-carols", language)
  const artists = await readdir(folder, { withFileTypes: true }).catch(() => [])
  const carols: ChristmasCarol[] = []

  for (const artist of artists) {
    if (!artist.isDirectory() || artist.name.startsWith(".")) continue
    const files = await readdir(path.join(folder, artist.name))

    for (const file of files) {
      if (!file.endsWith(".md")) continue
      const source = await readFile(path.join(folder, artist.name, file), "utf8")
      carols.push(readCarol(source, artist.name, file.slice(0, -".md".length)))
    }
  }

  return carols.sort((a, b) => a.title.localeCompare(b.title, language))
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
