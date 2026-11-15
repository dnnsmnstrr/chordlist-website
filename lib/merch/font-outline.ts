/**
 * Turns a line of text into SVG outlines, straight from a TrueType font's bytes.
 *
 * Print shops, cutting plotters, and embroidery software do not have Geist Mono, so a wordmark meant
 * for them has to be shapes rather than text. This reads only what that needs from the font — the
 * character map, advance widths, and the quadratic outlines in `glyf` — and nothing that shapes text:
 * no kerning, ligatures, or contextual alternates. That is exact for a monospaced font set as one plain
 * word, which is what the wordmark is; anything else should go through a real text engine.
 */

type Point = { x: number; y: number; onCurve: boolean }
export type Bounds = { minX: number; minY: number; maxX: number; maxY: number }

export type Font = {
  unitsPerEm: number
  /** Height above and depth below the baseline of a line, in font units; descender is negative. */
  ascender: number
  descender: number
  glyphFor: (codePoint: number) => number
  advance: (glyph: number) => number
  /** The glyph's contours in font units, y up. */
  contours: (glyph: number) => Point[][]
}

/** Parses the tables this module uses. Throws for a CFF (`.otf`) font, which has no `glyf`. */
export function loadFont(bytes: Uint8Array): Font {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  const u8 = (at: number) => view.getUint8(at)
  const i8 = (at: number) => view.getInt8(at)
  const u16 = (at: number) => view.getUint16(at)
  const i16 = (at: number) => view.getInt16(at)
  const u32 = (at: number) => view.getUint32(at)

  const tables: Record<string, number> = {}
  for (let i = 0; i < u16(4); i += 1) {
    const entry = 12 + i * 16
    const tag = String.fromCharCode(u8(entry), u8(entry + 1), u8(entry + 2), u8(entry + 3))
    tables[tag] = u32(entry + 8)
  }
  const table = (tag: string) => {
    const offset = tables[tag]
    if (offset === undefined) throw new Error(`The font has no ${tag} table; only TrueType outlines are supported`)
    return offset
  }
  const head = table("head")
  const hhea = table("hhea")
  const hmtx = table("hmtx")
  const loca = table("loca")
  const glyf = table("glyf")
  const glyphCount = u16(table("maxp") + 4)
  const metricCount = u16(hhea + 34)
  const longLoca = i16(head + 50) === 1

  const glyphOffset = (glyph: number) => (longLoca ? u32(loca + glyph * 4) : u16(loca + glyph * 2) * 2)

  const readSimple = (at: number, contourCount: number): Point[][] => {
    let cursor = at + 10
    const ends: number[] = []
    for (let i = 0; i < contourCount; i += 1) {
      ends.push(u16(cursor))
      cursor += 2
    }
    const pointCount = (ends[ends.length - 1] ?? -1) + 1
    cursor += 2 + u16(cursor) // Skip the hinting instructions.

    const flags: number[] = []
    while (flags.length < pointCount) {
      const flag = u8(cursor++)
      flags.push(flag)
      if (flag & 8) {
        const repeats = u8(cursor++)
        for (let i = 0; i < repeats; i += 1) flags.push(flag)
      }
    }

    const coordinates = (shortBit: number, sameBit: number) => {
      const values: number[] = []
      let value = 0
      for (const flag of flags) {
        if (flag & shortBit) {
          const delta = u8(cursor++)
          value += flag & sameBit ? delta : -delta
        } else if (!(flag & sameBit)) {
          value += i16(cursor)
          cursor += 2
        }
        values.push(value)
      }
      return values
    }
    const xs = coordinates(2, 16)
    const ys = coordinates(4, 32)

    const contours: Point[][] = []
    let first = 0
    for (const end of ends) {
      const contour: Point[] = []
      for (let i = first; i <= end; i += 1) {
        contour.push({ x: xs[i] ?? 0, y: ys[i] ?? 0, onCurve: Boolean((flags[i] ?? 0) & 1) })
      }
      contours.push(contour)
      first = end + 1
    }
    return contours
  }

  // A composite glyph: other glyphs placed with an offset and an optional scale or 2×2 transform.
  const readComposite = (at: number): Point[][] => {
    const contours: Point[][] = []
    const f2dot14 = (offset: number) => i16(offset) / 16384
    let cursor = at + 10
    let more = true
    while (more) {
      const flags = u16(cursor)
      const component = u16(cursor + 2)
      cursor += 4

      let dx: number
      let dy: number
      if (flags & 1) {
        dx = i16(cursor)
        dy = i16(cursor + 2)
        cursor += 4
      } else {
        dx = i8(cursor)
        dy = i8(cursor + 1)
        cursor += 2
      }
      if (!(flags & 2)) throw new Error("Composite glyphs anchored by point numbers are not supported")

      let [a, b, c, d] = [1, 0, 0, 1]
      if (flags & 8) {
        a = d = f2dot14(cursor)
        cursor += 2
      } else if (flags & 0x40) {
        a = f2dot14(cursor)
        d = f2dot14(cursor + 2)
        cursor += 4
      } else if (flags & 0x80) {
        a = f2dot14(cursor)
        b = f2dot14(cursor + 2)
        c = f2dot14(cursor + 4)
        d = f2dot14(cursor + 6)
        cursor += 8
      }

      for (const contour of contours_(component)) {
        contours.push(
          contour.map((p) => ({ x: a * p.x + c * p.y + dx, y: b * p.x + d * p.y + dy, onCurve: p.onCurve })),
        )
      }
      more = Boolean(flags & 0x20)
    }
    return contours
  }

  function contours_(glyph: number): Point[][] {
    if (glyph >= glyphCount) throw new Error(`Glyph ${glyph} is out of range`)
    const start = glyphOffset(glyph)
    if (glyphOffset(glyph + 1) === start) return [] // A space: no outline at all.
    const at = glyf + start
    const contourCount = i16(at)
    return contourCount >= 0 ? readSimple(at, contourCount) : readComposite(at)
  }

  return {
    unitsPerEm: u16(head + 18),
    ascender: i16(hhea + 4),
    descender: i16(hhea + 6),
    glyphFor: characterMap(view, table("cmap")),
    advance: (glyph) => u16(hmtx + Math.min(glyph, metricCount - 1) * 4),
    contours: contours_,
  }
}

/** Unicode code point to glyph id, from a format 4 or format 12 Unicode subtable. */
function characterMap(view: DataView, cmap: number): (codePoint: number) => number {
  const subtables: { offset: number; format: number }[] = []
  for (let i = 0; i < view.getUint16(cmap + 2); i += 1) {
    const record = cmap + 4 + i * 8
    const platform = view.getUint16(record)
    const encoding = view.getUint16(record + 2)
    const offset = cmap + view.getUint32(record + 4)
    if (platform === 0 || (platform === 3 && (encoding === 1 || encoding === 10))) {
      subtables.push({ offset, format: view.getUint16(offset) })
    }
  }

  const full = subtables.find((subtable) => subtable.format === 12)
  if (full) {
    const groups = view.getUint32(full.offset + 12)
    return (codePoint) => {
      for (let i = 0; i < groups; i += 1) {
        const group = full.offset + 16 + i * 12
        const start = view.getUint32(group)
        if (codePoint >= start && codePoint <= view.getUint32(group + 4)) {
          return view.getUint32(group + 8) + codePoint - start
        }
      }
      return 0
    }
  }

  const basic = subtables.find((subtable) => subtable.format === 4)
  if (!basic) throw new Error("The font has no Unicode character map this reader understands")
  const segments = view.getUint16(basic.offset + 6) / 2
  const ends = basic.offset + 14
  const starts = ends + segments * 2 + 2
  const deltas = starts + segments * 2
  const ranges = deltas + segments * 2
  return (codePoint) => {
    for (let i = 0; i < segments; i += 1) {
      if (codePoint > view.getUint16(ends + i * 2)) continue
      const start = view.getUint16(starts + i * 2)
      if (codePoint < start) return 0
      const delta = view.getInt16(deltas + i * 2)
      const rangeOffset = view.getUint16(ranges + i * 2)
      if (rangeOffset === 0) return (codePoint + delta) & 0xffff
      const glyph = view.getUint16(ranges + i * 2 + rangeOffset + (codePoint - start) * 2)
      return glyph === 0 ? 0 : (glyph + delta) & 0xffff
    }
    return 0
  }
}

/**
 * Sets `text` on one line and returns its outline as SVG path data, y down, at font `size` with the
 * baseline starting at the origin, plus the exact bounds of the ink. `tracking` is in em, like CSS
 * `letter-spacing`, and like CSS it follows every character but the last.
 */
export function textOutline(font: Font, text: string, { size = font.unitsPerEm, tracking = 0 } = {}) {
  const scale = size / font.unitsPerEm
  const bounds: Bounds = { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity }
  const extend = (p: { x: number; y: number }) => {
    bounds.minX = Math.min(bounds.minX, p.x)
    bounds.maxX = Math.max(bounds.maxX, p.x)
    bounds.minY = Math.min(bounds.minY, p.y)
    bounds.maxY = Math.max(bounds.maxY, p.y)
  }

  const characters = [...text]
  let pen = 0
  let d = ""
  characters.forEach((character, index) => {
    const glyph = font.glyphFor(character.codePointAt(0) ?? 0)
    if (glyph === 0) throw new Error(`The font has no glyph for "${character}"`)
    for (const contour of font.contours(glyph)) {
      const placed = contour.map((p) => ({ x: (p.x + pen) * scale, y: -p.y * scale, onCurve: p.onCurve }))
      d += contourPath(placed, extend)
    }
    pen += font.advance(glyph)
    if (index < characters.length - 1) pen += tracking * font.unitsPerEm
  })

  return { d, bounds, advance: pen * scale, ascender: font.ascender * scale, descender: font.descender * scale }
}

function fmt(value: number) {
  const rounded = Math.round(value * 1000) / 1000
  return Object.is(rounded, -0) ? "0" : String(rounded)
}

/** One closed TrueType contour, already placed, as SVG path data; reports every point the ink reaches. */
function contourPath(contour: Point[], extend: (p: { x: number; y: number }) => void) {
  const point = (p: { x: number; y: number }) => `${fmt(p.x)},${fmt(p.y)}`
  const midpoint = (p: Point, q: Point): Point => ({ x: (p.x + q.x) / 2, y: (p.y + q.y) / 2, onCurve: true })
  const first = contour[0]
  const last = contour[contour.length - 1]
  if (!first || !last) return ""

  // A quadratic curve's ink reaches past its end points only at an extremum, which this finds per axis.
  const curve = (from: Point, control: Point, to: Point) => {
    for (const axis of ["x", "y"] as const) {
      const denominator = from[axis] - 2 * control[axis] + to[axis]
      if (denominator === 0) continue
      const t = (from[axis] - control[axis]) / denominator
      if (t > 0 && t < 1) {
        const at = (key: "x" | "y") => (1 - t) ** 2 * from[key] + 2 * (1 - t) * t * control[key] + t ** 2 * to[key]
        extend({ x: at("x"), y: at("y") })
      }
    }
    extend(to)
    return `Q${point(control)} ${point(to)}`
  }

  // Start on a point that is on the curve; between two off-curve points one is implied halfway.
  const firstOn = contour.findIndex((p) => p.onCurve)
  const ordered = firstOn === -1 ? [midpoint(last, first), ...contour] : [...contour.slice(firstOn), ...contour.slice(0, firstOn)]
  const start = ordered[0] ?? first
  extend(start)

  let d = `M${point(start)}`
  let previous = start
  let control: Point | null = null
  for (const p of [...ordered.slice(1), start]) {
    if (p.onCurve) {
      if (control) {
        d += curve(previous, control, p)
      } else {
        extend(p)
        d += `L${point(p)}`
      }
      previous = p
      control = null
    } else if (control) {
      const implied = midpoint(control, p)
      d += curve(previous, control, implied)
      previous = implied
      control = p
    } else {
      control = p
    }
  }
  return `${d}Z`
}
