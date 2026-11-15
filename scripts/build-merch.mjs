/**
 * Builds print-ready SVGs of the chordlist mark for merch, from the one shared definition of it.
 *
 *   pnpm build:merch                       every variant, at the sizes in CONFIG
 *   pnpm build:merch --only glyph-white    one variant
 *   pnpm build:merch --mm 120              every variant, with its longest side 120 mm
 *
 * Files land in public/merch/<slug>.svg. Each one is sized in millimetres, so a print shop's software
 * opens it at the size it is meant to be printed, and the viewBox keeps the mark's own units so it
 * still scales cleanly to any other size.
 *
 * The glyph only variants draw each key and its hairline as one outline rather than the four
 * overlapping shapes in design/mark.json. A screen or a DTF print does not care, but a plotter cutting
 * flex or vinyl follows every outline, and overlapping shapes would cut a line across each key where
 * its hairline starts.
 *
 * Geometry comes from scripts/lib/chordlist-mark.mjs, like the favicons and the Open Graph cards.
 */
import { mkdir, readdir, rm, writeFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { parseArgs } from "node:util"

import { GLYPH, markSvg } from "./lib/chordlist-mark.mjs"
import { tokens } from "./lib/design-tokens.mjs"

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

/* ─────────────────────────────── CONFIG ─────────────────────────────── */

const CONFIG = {
  outputDirectory: "public/merch",

  // Thinnest line a print should carry. Print shops differ — ask yours — but much below half a
  // millimetre a hairline starts to break up in DTF and screen print. The build warns, it does not fail.
  minimumLineMm: 0.5,

  // The tile's squircle, matching the favicons.
  squircleExponent: 5,

  /**
   * Every variant the build writes. `size` is the longest side in millimetres.
   *
   * The glyph only variants use pure white and black rather than the brand's #FAFAFA and #0A0A0A:
   * on a shirt the color is ink, not a screen tone, and a printer reads a near-white as "slightly
   * less white ink". The tile is the standard logo, so it keeps the brand colors exactly.
   */
  variants: [
    {
      slug: "glyph-white",
      description: "For dark shirts: the keys and hairlines in white, nothing else.",
      kind: "glyph",
      color: "#FFFFFF",
      size: 100,
    },
    {
      slug: "glyph-black",
      description: "For light shirts: the keys and hairlines in black, nothing else.",
      kind: "glyph",
      color: "#000000",
      size: 100,
    },
    {
      slug: "tile",
      description: "The standard logo: the dark glyph on its light squircle tile.",
      kind: "tile",
      tileColor: tokens.brand.tile,
      glyphColor: tokens.brand.glyph,
      size: 80,
    },
  ],
}

/* ───────────────────────────── END CONFIG ───────────────────────────── */

/** Rounds for output, and never writes `-0`. */
function n(value) {
  const rounded = Math.round(value * 1000) / 1000
  return Object.is(rounded, -0) ? "0" : String(rounded)
}

/**
 * Reads a key from the rounded-rectangle path design/build.py writes:
 * `M x,y h a rt,rt 0 0 1 rt,rt v a rb,rb 0 0 1 -rb,rb h a … v a … z`, where `rt` and `rb` are the
 * top and bottom corner radii. Anything else throws, so a change to how the mark is drawn surfaces
 * here instead of printing the wrong shape.
 */
function parseKey(d) {
  const number = "(-?[\\d.]+(?:e[-+]?\\d+)?)"
  const arc = `a${number},${number} 0 0 1 ${number},${number}`
  const pattern = new RegExp(
    `^M${number},${number} h${number} ${arc} v${number} ${arc} h${number} ${arc} v${number} ${arc} z$`,
    "i",
  )
  const match = pattern.exec(d.trim())
  if (!match) throw new Error(`Unexpected key path in design/mark.json: ${d}`)

  const values = match.slice(1).map(Number)
  const [x, y, topEdge, rt, , , , sideEdge, rb] = values
  return { x, y, width: topEdge + rt * 2, height: rt + sideEdge + rb, rt, rb }
}

/**
 * Each key and the hairline hanging from it as a single clockwise outline. A hairline has to leave
 * through the flat part of its key's bottom edge, which is how the mark is drawn; if that ever stops
 * being true, merging them by hand would be wrong, so it throws.
 */
function glyphOutlines() {
  const keys = GLYPH.shapes.filter((shape) => shape.tag === "path").map((shape) => parseKey(shape.d))
  const stems = GLYPH.shapes
    .filter((shape) => shape.tag === "rect")
    .map((shape) => ({ x: Number(shape.x), y: Number(shape.y), width: Number(shape.width), height: Number(shape.height) }))

  if (keys.length !== stems.length) throw new Error("Expected one hairline per key in design/mark.json")

  return keys.map((key) => {
    const stem = stems.find((candidate) => candidate.x >= key.x && candidate.x + candidate.width <= key.x + key.width)
    const bottom = key.y + key.height
    if (
      !stem ||
      stem.x < key.x + key.rb ||
      stem.x + stem.width > key.x + key.width - key.rb ||
      stem.y > bottom ||
      stem.y + stem.height <= bottom
    ) {
      throw new Error("A hairline no longer leaves through the bottom of its key; update glyphOutlines()")
    }

    const right = key.x + key.width
    const corner = (radius, x, y) => (radius > 0 ? `A${n(radius)},${n(radius)} 0 0 1 ${n(x)},${n(y)}` : "")
    return [
      `M${n(key.x + key.rt)},${n(key.y)}`,
      `H${n(right - key.rt)}`,
      corner(key.rt, right, key.y + key.rt),
      `V${n(bottom - key.rb)}`,
      corner(key.rb, right - key.rb, bottom),
      `H${n(stem.x + stem.width)}`,
      `V${n(stem.y + stem.height)}`,
      `H${n(stem.x)}`,
      `V${n(bottom)}`,
      `H${n(key.x + key.rb)}`,
      corner(key.rb, key.x, bottom - key.rb),
      `V${n(key.y + key.rt)}`,
      corner(key.rt, key.x + key.rt, key.y),
      "Z",
    ]
      .filter(Boolean)
      .join("")
  })
}

/** The glyph alone, in one color, sized so its longest side is `size` millimetres. */
function glyphSvg({ color, size }) {
  const scale = size / Math.max(GLYPH.width, GLYPH.height)
  return {
    svg: [
      `<svg xmlns="http://www.w3.org/2000/svg" width="${n(GLYPH.width * scale)}mm" height="${n(GLYPH.height * scale)}mm" viewBox="0 0 ${GLYPH.width} ${GLYPH.height}">`,
      `<path fill="${color}" d="${glyphOutlines().join("")}"/>`,
      `</svg>`,
    ].join(""),
    widthMm: GLYPH.width * scale,
    heightMm: GLYPH.height * scale,
    // The glyph fills the box's height, so one glyph unit is `scale` millimetres.
    lineMm: hairlineWidth() * scale,
  }
}

/** The standard logo on its tile, `size` millimetres square. */
function tileSvg({ tileColor, glyphColor, size }) {
  // markSvg works in its own units; 1000 keeps its rounding far below anything a printer resolves.
  const units = 1000
  const svg = markSvg({ size: units, exponent: CONFIG.squircleExponent, tileColor, glyphColor }).replace(
    `width="${units}" height="${units}"`,
    `width="${n(size)}mm" height="${n(size)}mm"`,
  )
  // The glyph fills the tile's height.
  return { svg, widthMm: size, heightMm: size, lineMm: (hairlineWidth() / GLYPH.height) * size }
}

function hairlineWidth() {
  return Math.min(...GLYPH.shapes.filter((shape) => shape.tag === "rect").map((shape) => Number(shape.width)))
}

async function main() {
  const { values } = parseArgs({ options: { only: { type: "string" }, mm: { type: "string" } } })
  const override = values.mm === undefined ? undefined : Number(values.mm)
  if (override !== undefined && !(override > 0)) throw new Error(`--mm takes a size in millimetres, not "${values.mm}"`)

  const variants = values.only ? CONFIG.variants.filter((variant) => variant.slug === values.only) : CONFIG.variants
  if (variants.length === 0) {
    throw new Error(`Unknown variant "${values.only}". Known: ${CONFIG.variants.map((v) => v.slug).join(", ")}`)
  }

  const directory = path.join(projectRoot, CONFIG.outputDirectory)
  await mkdir(directory, { recursive: true })

  // A variant removed from CONFIG takes its file with it, as the social build does — but only on a
  // full run, so `--only` never deletes the others.
  if (!values.only) {
    const known = new Set(CONFIG.variants.map((variant) => `${variant.slug}.svg`))
    for (const file of await readdir(directory)) {
      if (file.endsWith(".svg") && !known.has(file)) await rm(path.join(directory, file))
    }
  }

  console.log("Building merch:")
  for (const variant of variants) {
    const size = override ?? variant.size
    const result = variant.kind === "tile" ? tileSvg({ ...variant, size }) : glyphSvg({ ...variant, size })
    const file = path.join(CONFIG.outputDirectory, `${variant.slug}.svg`)
    await writeFile(path.join(projectRoot, file), `${result.svg}\n`)

    console.log(`  ${file} — ${n(result.widthMm)} × ${n(result.heightMm)} mm, hairline ${result.lineMm.toFixed(2)} mm`)
    console.log(`    ${variant.description}`)
    if (result.lineMm < CONFIG.minimumLineMm) {
      console.warn(`    Warning: the hairline is thinner than ${CONFIG.minimumLineMm} mm at this size; print it larger.`)
    }
  }
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
