"use client"

import { useEffect, useId, useMemo, useState, type ReactNode } from "react"
import { Check, Download, Link2, RotateCcw } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  composeMerch,
  defaultMerchSpec,
  merchFileName,
  merchLayouts,
  merchLimits,
  merchMarks,
  merchSides,
  merchSpecToParams,
  minimumLineMm,
  type MerchSpec,
} from "@/lib/merch/compose"
import { shirtColors, type ShirtColor } from "@/lib/merch/shirts"
import wordmark from "@/lib/merch/wordmark.json"
import { cn } from "@/lib/utils"
import { merchCopy } from "@/locales/en"

const copy = merchCopy.builder

type MerchBuilderProps = {
  initialSpec: MerchSpec
}

const formatMm = (value: number) => String(Math.round(value * 10) / 10)
const percent = (fraction: number) => Math.round(fraction * 100)

/**
 * The /merch builder: a layout of the mark and the name, previewed on a shirt color and exported as the
 * same print-ready SVG `pnpm build:merch` writes — both go through `composeMerch()`.
 *
 * The layout is mirrored into the query string as it changes, so the address bar is always a link back
 * to it, and the page can open a ready-made file here by linking to its parameters.
 */
export function MerchBuilder({ initialSpec }: MerchBuilderProps) {
  const [spec, setSpec] = useState<MerchSpec>(initialSpec)
  const [shirt, setShirt] = useState<string>(
    initialSpec.ink.toUpperCase() === "#000000" ? shirtColors.white : shirtColors.black,
  )
  const [copied, setCopied] = useState(false)

  const result = useMemo(() => composeMerch(spec, wordmark), [spec])
  const update = (patch: Partial<MerchSpec>) => {
    setSpec((current) => ({ ...current, ...patch }))
    setCopied(false)
  }

  const hasMark = spec.layout !== "wordmark"
  const hasWordmark = spec.layout !== "mark"
  const isLockup = spec.layout === "horizontal" || spec.layout === "stacked"
  const twoColor = hasMark && spec.mark === "tile"
  const thin = result.hairlineMm !== null && result.hairlineMm < minimumLineMm

  useEffect(() => {
    const query = merchSpecToParams(spec).toString()
    const url = `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`
    window.history.replaceState(window.history.state, "", url)
  }, [spec])

  function download() {
    const blob = new Blob([`${result.svg}\n`], { type: "image/svg+xml" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = merchFileName(spec)
    link.click()
    URL.revokeObjectURL(url)
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const swatches = [
    { label: copy.colors.white, value: "#FFFFFF" },
    { label: copy.colors.black, value: "#000000" },
  ]

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div className="flex min-w-0 flex-col gap-4">
        <Panel title={copy.layout.label}>
          <Choice
            name="layout"
            value={spec.layout}
            onChange={(layout) => update({ layout })}
            options={merchLayouts.map((value) => ({ value, label: copy.layout.options[value] }))}
          />
        </Panel>

        {hasMark ? (
          <Panel title={copy.mark.label}>
            <Choice
              name="mark"
              value={spec.mark}
              onChange={(mark) => update({ mark })}
              options={merchMarks.map((value) => ({ value, label: copy.mark.options[value] }))}
            />
            <p className="text-pretty text-sm text-muted-foreground">{copy.mark.hints[spec.mark]}</p>
          </Panel>
        ) : null}

        <Panel
          title={copy.colors.label}
          actions={
            twoColor ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => update({ tileColor: defaultMerchSpec.tileColor, glyphColor: defaultMerchSpec.glyphColor })}
              >
                {copy.colors.brand}
              </Button>
            ) : null
          }
        >
          {twoColor ? (
            <>
              <ColorField label={copy.colors.tile} value={spec.tileColor} onChange={(tileColor) => update({ tileColor })} swatches={swatches} />
              <ColorField label={copy.colors.glyph} value={spec.glyphColor} onChange={(glyphColor) => update({ glyphColor })} swatches={swatches} />
            </>
          ) : null}
          {!twoColor || hasWordmark ? (
            <ColorField
              label={twoColor ? copy.colors.inkWithTile : copy.colors.ink}
              value={spec.ink}
              onChange={(ink) => update({ ink })}
              swatches={swatches}
            />
          ) : null}
        </Panel>

        {isLockup ? (
          <Panel
            title={copy.proportions.label}
            actions={
              <Button
                variant="ghost"
                size="sm"
                onClick={() => update({ wordmarkScale: defaultMerchSpec.wordmarkScale, gap: defaultMerchSpec.gap })}
              >
                {copy.proportions.reset}
              </Button>
            }
          >
            <p className="text-pretty text-sm text-muted-foreground">{copy.proportions.hint}</p>
            <RangeField
              label={copy.proportions.wordmarkScale}
              value={percent(spec.wordmarkScale)}
              min={percent(merchLimits.wordmarkScale.min)}
              max={percent(merchLimits.wordmarkScale.max)}
              display={copy.proportions.percent(percent(spec.wordmarkScale))}
              onChange={(value) => update({ wordmarkScale: value / 100 })}
            />
            <RangeField
              label={copy.proportions.gap}
              value={percent(spec.gap)}
              min={percent(merchLimits.gap.min)}
              max={percent(merchLimits.gap.max)}
              display={copy.proportions.percent(percent(spec.gap))}
              onChange={(value) => update({ gap: value / 100 })}
            />
          </Panel>
        ) : null}

        <Panel title={copy.size.label}>
          <Choice
            name="side"
            value={spec.side}
            onChange={(side) => update({ side })}
            options={merchSides.map((value) => ({ value, label: copy.size.side[value] }))}
          />
          <MillimeterField
            label={copy.size.side[spec.side]}
            value={spec.mm}
            onChange={(mm) => update({ mm })}
          />
        </Panel>

        <Panel title={copy.shirt.label}>
          <ColorField
            label={copy.shirt.custom}
            hideLabel
            value={shirt}
            onChange={setShirt}
            swatches={(Object.keys(shirtColors) as ShirtColor[]).map((key) => ({
              label: copy.shirt.options[key],
              value: shirtColors[key],
            }))}
          />
          <p className="text-pretty text-sm text-muted-foreground">{copy.shirt.hint}</p>
        </Panel>
      </div>

      {/* First on a phone, so the preview is in view while the controls below change it. */}
      <div className="order-first min-w-0 lg:sticky lg:top-6 lg:order-none lg:self-start">
        <div
          className="flex aspect-[4/3] items-center justify-center rounded-xl border border-border p-8 sm:p-12"
          style={{ backgroundColor: shirt }}
        >
          <svg
            role="img"
            aria-label={copy.previewLabel(formatMm(result.widthMm), formatMm(result.heightMm))}
            viewBox={result.viewBox}
            className="max-h-full max-w-full"
            style={{ aspectRatio: `${result.widthMm} / ${result.heightMm}` }}
          >
            {result.layers.map((layer) => (
              <path key={layer.fill} fill={layer.fill} d={layer.d} />
            ))}
          </svg>
        </div>

        <div className="mt-4 space-y-1">
          <p className="font-mono text-sm">{copy.summary.size(formatMm(result.widthMm), formatMm(result.heightMm))}</p>
          {result.hairlineMm === null ? null : (
            <p className={cn("text-pretty text-sm", thin ? "text-destructive" : "text-muted-foreground")}>
              {thin
                ? copy.summary.thin(result.hairlineMm.toFixed(2), String(minimumLineMm))
                : copy.summary.hairline(result.hairlineMm.toFixed(2))}
            </p>
          )}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <Button onClick={download}>
            <Download aria-hidden="true" />
            {copy.download}
          </Button>
          <Button variant="outline" onClick={copyLink}>
            {copied ? <Check aria-hidden="true" /> : <Link2 aria-hidden="true" />}
            {copied ? copy.copied : copy.copyLink}
          </Button>
          <Button variant="ghost" onClick={() => update(defaultMerchSpec)}>
            <RotateCcw aria-hidden="true" />
            {copy.reset}
          </Button>
        </div>
        <p className="sr-only" aria-live="polite">
          {copied ? copy.copied : ""}
        </p>
      </div>
    </div>
  )
}

type PanelProps = {
  title: string
  children: ReactNode
  actions?: ReactNode
}

function Panel({ title, children, actions }: PanelProps) {
  return (
    <fieldset className="flex min-w-0 flex-col gap-3 rounded-xl border border-border p-5">
      <div className="flex min-h-8 items-center justify-between gap-2">
        <legend className="contents">
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{title}</span>
        </legend>
        {actions}
      </div>
      {children}
    </fieldset>
  )
}

type ChoiceProps<T extends string> = {
  name: string
  value: T
  onChange: (value: T) => void
  options: readonly { value: T; label: string }[]
}

/** A row of radio buttons drawn as a segmented control. */
function Choice<T extends string>({ name, value, onChange, options }: ChoiceProps<T>) {
  const id = useId()
  return (
    <div className="flex flex-wrap gap-1 rounded-lg bg-muted p-1">
      {options.map((option) => (
        <label
          key={option.value}
          className={cn(
            "flex-1 cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-center text-sm transition-colors",
            "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
            option.value === value
              ? "bg-background font-medium text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          <input
            type="radio"
            name={`${id}-${name}`}
            value={option.value}
            checked={option.value === value}
            onChange={() => onChange(option.value)}
            className="sr-only"
          />
          {option.label}
        </label>
      ))}
    </div>
  )
}

type ColorFieldProps = {
  label: string
  value: string
  onChange: (value: string) => void
  swatches: { label: string; value: string }[]
  /** For a field that is the panel's only one, whose legend already names it. */
  hideLabel?: boolean
}

function ColorField({ label, value, onChange, swatches, hideLabel = false }: ColorFieldProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {hideLabel ? null : <span className="w-16 shrink-0 text-sm">{label}</span>}
      {swatches.map((swatch) => {
        const selected = swatch.value.toUpperCase() === value.toUpperCase()
        return (
          <button
            key={swatch.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(swatch.value.toUpperCase())}
            className={cn(
              "flex items-center gap-2 rounded-full border px-3 py-1 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              selected ? "border-foreground" : "border-border hover:border-foreground/40",
            )}
          >
            <span
              aria-hidden="true"
              className="size-3.5 rounded-full border border-border"
              style={{ backgroundColor: swatch.value }}
            />
            {swatch.label}
          </button>
        )
      })}
      <label className="relative flex size-8 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-border has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring">
        <span className="sr-only">{copy.colors.pick(label)}</span>
        <span aria-hidden="true" className="size-5 rounded-full border border-border" style={{ backgroundColor: value }} />
        <input
          type="color"
          value={value.toLowerCase()}
          onChange={(event) => onChange(event.target.value.toUpperCase())}
          className="absolute inset-0 cursor-pointer opacity-0"
        />
      </label>
      <span className="font-mono text-xs text-muted-foreground">{value.toUpperCase()}</span>
    </div>
  )
}

type RangeFieldProps = {
  label: string
  value: number
  min: number
  max: number
  display: string
  onChange: (value: number) => void
}

function RangeField({ label, value, min, max, display, onChange }: RangeFieldProps) {
  const id = useId()
  return (
    <div className="grid grid-cols-[5rem_minmax(0,1fr)_3rem] items-center gap-3">
      <label htmlFor={id} className="text-sm">
        {label}
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="w-full accent-foreground"
      />
      <span className="text-right font-mono text-xs text-muted-foreground">{display}</span>
    </div>
  )
}

type MillimeterFieldProps = {
  label: string
  value: number
  onChange: (value: number) => void
}

/** The print size: a number to type and a slider to drag, both in millimeters. */
function MillimeterField({ label, value, onChange }: MillimeterFieldProps) {
  const id = useId()
  // The text being typed, while it is not yet a usable number ("", "0.").
  const [draft, setDraft] = useState<string | null>(null)
  const { min, max } = merchLimits.mm
  const clamp = (mm: number) => Math.min(max, Math.max(min, mm))

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_7rem] items-center gap-3">
      <input
        type="range"
        aria-label={label}
        min={10}
        max={400}
        step={1}
        value={Math.min(400, Math.max(10, value))}
        onChange={(event) => {
          setDraft(null)
          onChange(Number(event.target.value))
        }}
        className="w-full accent-foreground"
      />
      <div className="flex items-center gap-2">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={0.5}
          aria-label={label}
          value={draft ?? formatMm(value)}
          onChange={(event) => {
            const text = event.target.value
            setDraft(text)
            const parsed = Number(text)
            if (text.trim() !== "" && Number.isFinite(parsed) && parsed >= min && parsed <= max) onChange(parsed)
          }}
          onBlur={() => {
            if (draft !== null) {
              const parsed = Number(draft)
              if (draft.trim() !== "" && Number.isFinite(parsed)) onChange(clamp(parsed))
              setDraft(null)
            }
          }}
          className="w-full rounded-lg border border-border bg-background px-2 py-1.5 text-right font-mono text-base outline-none focus:border-foreground/40 focus:ring-2 focus:ring-ring/30 pointer-fine:text-sm"
        />
        <span className="text-sm text-muted-foreground">{copy.size.unit}</span>
      </div>
    </div>
  )
}
