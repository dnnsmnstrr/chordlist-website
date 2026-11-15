import designTokens from "@/design/tokens.json"
import { formatNumber as n, glyphPath, glyphSize, hairlineWidth, tilePaths } from "@/lib/merch/mark-geometry"

/**
 * Lays out the chordlist mark and wordmark as a print-ready SVG.
 *
 * `pnpm build:merch` writes its ready-made files through this, and the /merch builder previews and
 * exports through it, so a file from either is drawn by the same code. Every shape is written out at its
 * final coordinates — no transforms, masks, or clips — and each color is a single path, which is what a
 * print shop's or cutting plotter's software handles most reliably. The SVG is sized in millimeters.
 */

export const merchLayouts = ["mark", "wordmark", "horizontal", "stacked"] as const
export type MerchLayout = (typeof merchLayouts)[number]

/** `glyph` is the keys alone; `knockout` the tile with them cut out; `tile` the two-color standard logo. */
export const merchMarks = ["knockout", "glyph", "tile"] as const
export type MerchMark = (typeof merchMarks)[number]

export const merchSides = ["width", "height"] as const
export type MerchSide = (typeof merchSides)[number]

export type MerchSpec = {
  layout: MerchLayout
  mark: MerchMark
  /** The one color of a one-color print, and the wordmark's color beside a two-color tile. */
  ink: string
  /** The two-color tile's colors. */
  tileColor: string
  glyphColor: string
  /** The wordmark's font size and the space between mark and wordmark, as fractions of the mark's height. */
  wordmarkScale: number
  gap: number
  /** Which side `mm` measures. */
  side: MerchSide
  mm: number
}

/** The wordmark as `pnpm build:merch` wrote it to lib/merch/wordmark.json: set at 1000 units, baseline at 0. */
export type WordmarkGeometry = {
  d: string
  bounds: { minX: number; minY: number; maxX: number; maxY: number }
  ascender: number
  descender: number
}

/** The lockup's proportions, from `lockup()` in scripts/lib/social-templates.mjs: a 56 px tile, the name at 34 px, 18 px apart. */
export const defaultMerchSpec: MerchSpec = {
  layout: "horizontal",
  mark: "knockout",
  ink: "#FFFFFF",
  tileColor: designTokens.brand.tile.toUpperCase(),
  glyphColor: designTokens.brand.glyph.toUpperCase(),
  wordmarkScale: 34 / 56,
  gap: 18 / 56,
  side: "width",
  mm: 280,
}

export const merchLimits = {
  mm: { min: 5, max: 600 },
  wordmarkScale: { min: 0.2, max: 2 },
  gap: { min: 0, max: 1.5 },
} as const

/** Thinnest line a print should carry. Print shops differ — ask yours — but much below half a millimeter a hairline starts to break up in DTF and screen print. */
export const minimumLineMm = 0.5

export type MerchLayer = { fill: string; d: string }

export type ComposedMerch = {
  /** The file to download or write, without a trailing newline. */
  svg: string
  viewBox: string
  layers: MerchLayer[]
  widthMm: number
  heightMm: number
  /** How wide the hairlines print, or null when there is no mark. */
  hairlineMm: number | null
}

/** The mark's height in layout units. Everything else is measured against it. */
const markHeight = 1000

let tileCache: { knockout: string; glyph: string } | undefined
let glyphCache: string | undefined

/**
 * Scales absolute path data by `scale` about the origin and moves it by (`dx`, `dy`). Handles the
 * commands this module's sources use — M, L, H, V, Q, A, and Z, all absolute — and throws on anything
 * else rather than misplacing it.
 */
export function transformPath(d: string, scale: number, dx: number, dy: number): string {
  const tokens = d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/g) ?? []
  let out = ""
  let command = ""
  let index = 0
  const next = () => Number(tokens[index++])
  const x = () => n(next() * scale + dx)
  const y = () => n(next() * scale + dy)

  while (index < tokens.length) {
    const token = tokens[index] ?? ""
    if (/[a-zA-Z]/.test(token)) {
      command = token
      index += 1
      if (command === "Z" || command === "z") {
        out += "Z"
        continue
      }
    }
    switch (command) {
      case "M":
      case "L":
        out += `${command}${x()},${y()}`
        break
      case "H":
        out += `H${x()}`
        break
      case "V":
        out += `V${y()}`
        break
      case "Q":
        out += `Q${x()},${y()} ${x()},${y()}`
        break
      case "A": {
        const rx = n(next() * scale)
        const ry = n(next() * scale)
        const rotation = next()
        const large = next()
        const sweep = next()
        out += `A${rx},${ry} ${rotation} ${large} ${sweep} ${x()},${y()}`
        break
      }
      default:
        throw new Error(`transformPath cannot handle "${command}" commands`)
    }
  }
  return out
}

export function composeMerch(spec: MerchSpec, wordmark: WordmarkGeometry): ComposedMerch {
  const layers: MerchLayer[] = []
  const box = { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity }
  const include = (minX: number, minY: number, maxX: number, maxY: number) => {
    box.minX = Math.min(box.minX, minX)
    box.minY = Math.min(box.minY, minY)
    box.maxX = Math.max(box.maxX, maxX)
    box.maxY = Math.max(box.maxY, maxY)
  }

  const hasMark = spec.layout !== "wordmark"
  const hasWordmark = spec.layout !== "mark"

  // The mark, `markHeight` tall at the origin. The glyph fills a tile's height, so both are that tall.
  let markWidth = 0
  if (hasMark) {
    if (spec.mark === "glyph") {
      glyphCache ??= glyphPath()
      const scale = markHeight / glyphSize.height
      markWidth = glyphSize.width * scale
      layers.push({ fill: spec.ink, d: transformPath(glyphCache, scale, 0, 0) })
    } else {
      tileCache ??= tilePaths(markHeight)
      markWidth = markHeight
      if (spec.mark === "knockout") {
        layers.push({ fill: spec.ink, d: tileCache.knockout })
      } else {
        layers.push({ fill: spec.tileColor, d: tileCache.knockout }, { fill: spec.glyphColor, d: tileCache.glyph })
      }
    }
    include(0, 0, markWidth, markHeight)
  }

  if (hasWordmark) {
    // On its own the wordmark is set at its own size; in a lockup, relative to the mark.
    const scale = hasMark ? (spec.wordmarkScale * markHeight) / 1000 : 1
    const ink = wordmark.bounds
    let dx = 0
    let dy = 0
    if (spec.layout === "horizontal") {
      // Like the social lockup, the name's line box — ascender to descender — is centered on the mark,
      // so the lowercase sits where it does everywhere else rather than centered on its own ink.
      const lineHeight = (wordmark.ascender - wordmark.descender) * scale
      // The gap runs to the start of the line, as in the social lockup, not to the first letter's ink.
      dx = markWidth + spec.gap * markHeight
      dy = (markHeight - lineHeight) / 2 + wordmark.ascender * scale
    } else if (spec.layout === "stacked") {
      // Below the mark, centered on it, with the gap measured to the top of the tallest letter.
      dx = markWidth / 2 - ((ink.minX + ink.maxX) / 2) * scale
      dy = markHeight + spec.gap * markHeight - ink.minY * scale
    }
    layers.push({ fill: spec.ink, d: transformPath(wordmark.d, scale, dx, dy) })
    include(ink.minX * scale + dx, ink.minY * scale + dy, ink.maxX * scale + dx, ink.maxY * scale + dy)
  }

  // One path per color, in the order the colors first appear.
  const merged: MerchLayer[] = []
  for (const layer of layers) {
    const existing = merged.find((candidate) => candidate.fill.toLowerCase() === layer.fill.toLowerCase())
    if (existing) existing.d += layer.d
    else merged.push({ ...layer })
  }

  const width = box.maxX - box.minX
  const height = box.maxY - box.minY
  const mmPerUnit = spec.mm / (spec.side === "width" ? width : height)
  const widthMm = width * mmPerUnit
  const heightMm = height * mmPerUnit
  const viewBox = `${n(box.minX)} ${n(box.minY)} ${n(width)} ${n(height)}`

  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${n(widthMm)}mm" height="${n(heightMm)}mm" viewBox="${viewBox}">`,
    ...merged.map((layer) => `<path fill="${layer.fill}" d="${layer.d}"/>`),
    `</svg>`,
  ].join("")

  return {
    svg,
    viewBox,
    layers: merged,
    widthMm,
    heightMm,
    hairlineMm: hasMark ? (hairlineWidth / glyphSize.height) * markHeight * mmPerUnit : null,
  }
}

const colorPattern = /^#[0-9a-f]{6}$/i

function clamp(value: number, { min, max }: { min: number; max: number }) {
  return Math.min(max, Math.max(min, value))
}

/**
 * A spec from URL search parameters, so a layout can be linked to. Anything missing or invalid keeps its
 * default rather than failing: the parameters come from an address bar.
 */
export function merchSpecFromParams(params: URLSearchParams): MerchSpec {
  const spec = { ...defaultMerchSpec }
  const pick = <T extends string>(key: string, options: readonly T[]) => {
    const value = params.get(key)
    return options.find((option) => option === value)
  }
  const color = (key: string) => {
    const value = params.get(key)
    return value && colorPattern.test(value) ? value.toUpperCase() : undefined
  }
  const number = (key: string) => {
    const value = Number(params.get(key) ?? "")
    return params.has(key) && Number.isFinite(value) ? value : undefined
  }

  spec.layout = pick("layout", merchLayouts) ?? spec.layout
  spec.mark = pick("mark", merchMarks) ?? spec.mark
  spec.side = pick("side", merchSides) ?? spec.side
  spec.ink = color("ink") ?? spec.ink
  spec.tileColor = color("tile") ?? spec.tileColor
  spec.glyphColor = color("glyph") ?? spec.glyphColor
  const mm = number("mm")
  if (mm !== undefined) spec.mm = clamp(mm, merchLimits.mm)
  const scale = number("scale")
  if (scale !== undefined) spec.wordmarkScale = clamp(scale, merchLimits.wordmarkScale)
  const gap = number("gap")
  if (gap !== undefined) spec.gap = clamp(gap, merchLimits.gap)
  return spec
}

/** The parameters `merchSpecFromParams()` reads back, leaving out every value that is the default. */
export function merchSpecToParams(spec: MerchSpec): URLSearchParams {
  const params = new URLSearchParams()
  const set = (key: string, value: string | number, fallback: string | number) => {
    if (value !== fallback) params.set(key, String(value))
  }
  const d = defaultMerchSpec
  set("layout", spec.layout, d.layout)
  set("mark", spec.mark, d.mark)
  set("ink", spec.ink.toUpperCase(), d.ink)
  set("tile", spec.tileColor.toUpperCase(), d.tileColor)
  set("glyph", spec.glyphColor.toUpperCase(), d.glyphColor)
  set("scale", Number(spec.wordmarkScale.toFixed(4)), Number(d.wordmarkScale.toFixed(4)))
  set("gap", Number(spec.gap.toFixed(4)), Number(d.gap.toFixed(4)))
  set("side", spec.side, d.side)
  set("mm", Number(spec.mm.toFixed(1)), d.mm)
  return params
}

/** A file name that says what is in the file, e.g. `chordlist-horizontal-knockout-ffffff-280mm.svg`. */
export function merchFileName(spec: MerchSpec): string {
  const parts = ["chordlist", spec.layout]
  if (spec.layout !== "wordmark") parts.push(spec.mark)
  parts.push(spec.mark === "tile" && spec.layout === "mark" ? "brand" : spec.ink.replace("#", "").toLowerCase())
  parts.push(`${Math.round(spec.mm)}mm`)
  return `${parts.join("-")}.svg`
}
