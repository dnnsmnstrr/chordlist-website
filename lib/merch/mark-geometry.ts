import mark from "@/design/mark.json"

/**
 * The chordlist mark as print-ready outlines, read from design/mark.json.
 *
 * design/mark.json draws each key and its hairline as two overlapping shapes, which is right for a
 * screen and wrong for a plotter cutting flex or vinyl: it follows every outline, so it would cut a line
 * across each key where the hairline starts. Everything here is plain filled outlines instead — no
 * overlaps, masks, clips, or even-odd holes, which print and cutting software do not all honor.
 *
 * Pure geometry with no Node or DOM dependency, so `pnpm build:merch` and the /merch builder draw the
 * same shapes.
 */

const [, , viewWidth, viewHeight] = mark.viewBox.split(" ").map(Number)

/** The glyph's own coordinate space. */
export const glyphSize = { width: viewWidth ?? 270, height: viewHeight ?? 613 }

/** The tile's superellipse exponent, matching `squirclePath()` in scripts/lib/chordlist-mark.mjs. */
export const squircleExponent = 5

type Key = { x: number; y: number; width: number; height: number; rt: number; rb: number }
type Stem = { x: number; y: number; width: number; height: number }

/** Rounds for output, and never writes `-0`. */
export function formatNumber(value: number) {
  const rounded = Math.round(value * 1000) / 1000
  return Object.is(rounded, -0) ? "0" : String(rounded)
}
const n = formatNumber

/**
 * Reads a key from the rounded-rectangle path design/build.py writes:
 * `M x,y h a rt,rt 0 0 1 rt,rt v a rb,rb 0 0 1 -rb,rb h a … v a … z`, where `rt` and `rb` are the top
 * and bottom corner radii. Anything else throws, so a change to how the mark is drawn surfaces here
 * instead of printing the wrong shape.
 */
function parseKey(d: string): Key {
  const number = "(-?[\\d.]+(?:e[-+]?\\d+)?)"
  const arc = `a${number},${number} 0 0 1 ${number},${number}`
  const pattern = new RegExp(
    `^M${number},${number} h${number} ${arc} v${number} ${arc} h${number} ${arc} v${number} ${arc} z$`,
    "i",
  )
  const match = pattern.exec(d.trim())
  if (!match) throw new Error(`Unexpected key path in design/mark.json: ${d}`)

  const [x = 0, y = 0, topEdge = 0, rt = 0, , , , sideEdge = 0, rb = 0] = match.slice(1).map(Number)
  return { x, y, width: topEdge + rt * 2, height: rt + sideEdge + rb, rt, rb }
}

/**
 * Each key with the hairline hanging from it, left to right, in glyph units. A hairline has to leave
 * through the flat part of its key's bottom edge, which is how the mark is drawn; the outlines below are
 * built on that, so if it ever stops being true this throws rather than printing the wrong shape.
 */
function glyphParts(): { key: Key; stem: Stem }[] {
  const keys = mark.shapes.flatMap((shape) => ("d" in shape && shape.d ? [parseKey(shape.d)] : []))
  const stems = mark.shapes.flatMap((shape) =>
    shape.tag === "rect" && "x" in shape
      ? [{ x: Number(shape.x), y: Number(shape.y), width: Number(shape.width), height: Number(shape.height) }]
      : [],
  )
  if (keys.length === 0 || keys.length !== stems.length) {
    throw new Error("Expected one hairline per key in design/mark.json")
  }

  return keys
    .map((key) => {
      const stem = stems.find((candidate) => candidate.x >= key.x && candidate.x + candidate.width <= key.x + key.width)
      const bottom = key.y + key.height
      if (
        !stem ||
        stem.x < key.x + key.rb ||
        stem.x + stem.width > key.x + key.width - key.rb ||
        stem.y > bottom ||
        stem.y + stem.height <= bottom
      ) {
        throw new Error("A hairline no longer leaves through the bottom of its key; update glyphParts()")
      }
      return { key, stem }
    })
    .sort((a, b) => a.key.x - b.key.x)
}

/** The width of the thinnest hairline, in glyph units. */
export const hairlineWidth = Math.min(...glyphParts().map(({ stem }) => stem.width))

/** A corner arc to (x, y), or nothing for a square corner. */
function corner(radius: number, x: number, y: number, sweep: 0 | 1 = 1) {
  return radius > 0 ? `A${n(radius)},${n(radius)} 0 0 ${sweep} ${n(x)},${n(y)}` : ""
}

/** Each key and its hairline as a single clockwise outline, in glyph units. */
export function glyphPath(): string {
  return glyphParts()
    .map(({ key, stem }) => {
      const right = key.x + key.width
      const bottom = key.y + key.height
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
      ].join("")
    })
    .join("")
}

/**
 * The tile split along the glyph, `units` square: `knockout` is the tile with the glyph cut out of it,
 * `glyph` is the glyph trimmed to the tile. Together they fill the tile exactly, without overlapping, so
 * the two-color logo prints as two separate pieces and the one-color knockout lets the shirt show
 * through as the glyph.
 *
 * The glyph fills the tile's height, so each key breaks through the tile's top edge and its hairline
 * through the bottom: the knockout falls apart into one piece per gap — left of the first key, between
 * the keys, right of the last — each one the squircle's edge between two glyph edges, closed by the
 * glyph's own contour. The glyph's pieces are the same idea the other way round: a key's top and a
 * hairline's foot follow the squircle instead of running past it.
 */
export function tilePaths(units: number): { knockout: string; glyph: string } {
  const r = units / 2
  const exponent = squircleExponent
  const scale = units / glyphSize.height
  const offsetX = (units - glyphSize.width * scale) / 2
  const toX = (x: number) => offsetX + x * scale
  const toY = (y: number) => y * scale

  // Where the vertical line at x meets the squircle, as an angle of its parametric form
  // (x, y) = r + sign·|cos t|^(2/n)·r, r + sign·|sin t|^(2/n)·r. Angles grow clockwise on screen.
  const angleAt = (x: number, edge: "top" | "bottom") => {
    const u = (x - r) / r
    if (Math.abs(u) >= 1) throw new Error("The glyph is wider than its tile")
    const cos = Math.sign(u) * Math.abs(u) ** (exponent / 2)
    const sin = Math.sqrt(1 - cos ** 2)
    return Math.atan2(edge === "top" ? -sin : sin, cos)
  }
  const pointAt = (t: number) => ({
    x: r + Math.sign(Math.cos(t)) * Math.abs(Math.cos(t)) ** (2 / exponent) * r,
    y: r + Math.sign(Math.sin(t)) * Math.abs(Math.sin(t)) ** (2 / exponent) * r,
  })
  const edgeY = (x: number, edge: "top" | "bottom") => pointAt(angleAt(x, edge)).y
  // The squircle's edge from angle `from` to `to`, clockwise, excluding its first point.
  const along = (from: number, to: number) => {
    let end = to
    while (end <= from) end += Math.PI * 2
    const steps = Math.max(2, Math.ceil(((end - from) / (Math.PI * 2)) * 720))
    let d = ""
    for (let i = 1; i <= steps; i += 1) {
      const point = pointAt(from + ((end - from) * i) / steps)
      d += `L${n(point.x)},${n(point.y)}`
    }
    return d
  }

  const parts = glyphParts().map(({ key, stem }) => {
    const part = {
      left: toX(key.x),
      right: toX(key.x + key.width),
      topInner: toY(key.y + key.rt),
      bottom: toY(key.y + key.height),
      rb: key.rb * scale,
      stemLeft: toX(stem.x),
      stemRight: toX(stem.x + stem.width),
      stemBottom: toY(stem.y + stem.height),
    }
    // Everything below rests on the glyph breaking through both edges of the tile.
    for (const x of [part.left, part.right]) {
      if (part.topInner > edgeY(x, "top")) throw new Error("A key no longer reaches the top of the tile")
    }
    for (const x of [part.stemLeft, part.stemRight]) {
      if (part.stemBottom < edgeY(x, "bottom")) throw new Error("A hairline no longer reaches the bottom of the tile")
    }
    return part
  })
  type Part = (typeof parts)[number]

  // Every piece is traced clockwise, so the squircle's edge always runs the way `along()` walks it.
  const downLeft = (part: Part) =>
    `V${n(part.bottom - part.rb)}` +
    corner(part.rb, part.left + part.rb, part.bottom, 0) +
    `H${n(part.stemLeft)}V${n(edgeY(part.stemLeft, "bottom"))}`
  const upRight = (part: Part) =>
    `V${n(part.bottom)}H${n(part.right - part.rb)}` +
    corner(part.rb, part.right, part.bottom - part.rb, 0) +
    `V${n(edgeY(part.right, "top"))}`

  const first = parts[0]
  const last = parts[parts.length - 1]
  if (!first || !last) throw new Error("design/mark.json has no keys")

  const knockout = [
    // Left of the first key: up the tile's left side from the bottom, then down the key's left contour.
    `M${n(first.stemLeft)},${n(edgeY(first.stemLeft, "bottom"))}` +
      along(angleAt(first.stemLeft, "bottom"), angleAt(first.left, "top")) +
      downLeft(first),
  ]
  // Between each pair of keys: along the top, down the right key, back along the bottom, up the left key.
  parts.slice(0, -1).forEach((a, i) => {
    const b = parts[i + 1]
    if (!b) return
    knockout.push(
      `M${n(a.right)},${n(edgeY(a.right, "top"))}` +
        along(angleAt(a.right, "top"), angleAt(b.left, "top")) +
        downLeft(b) +
        along(angleAt(b.stemLeft, "bottom"), angleAt(a.stemRight, "bottom")) +
        upRight(a),
    )
  })
  // Right of the last key: down the tile's right side, then up the key's right contour.
  knockout.push(
    `M${n(last.right)},${n(edgeY(last.right, "top"))}` +
      along(angleAt(last.right, "top"), angleAt(last.stemRight, "bottom")) +
      upRight(last),
  )

  // Each key and hairline, with the key's top and the hairline's foot on the squircle's edge.
  const glyph = parts.map(
    (part) =>
      `M${n(part.left)},${n(edgeY(part.left, "top"))}` +
      along(angleAt(part.left, "top"), angleAt(part.right, "top")) +
      `V${n(part.bottom - part.rb)}` +
      corner(part.rb, part.right - part.rb, part.bottom) +
      `H${n(part.stemRight)}V${n(edgeY(part.stemRight, "bottom"))}` +
      along(angleAt(part.stemRight, "bottom"), angleAt(part.stemLeft, "bottom")) +
      `V${n(part.bottom)}H${n(part.left + part.rb)}` +
      corner(part.rb, part.left, part.bottom - part.rb) +
      `V${n(edgeY(part.left, "top"))}Z`,
  )

  return { knockout: knockout.map((piece) => `${piece}Z`).join(""), glyph: glyph.join("") }
}
