"use client"

import { useSyncExternalStore } from "react"
import type { Route } from "next"
import Link from "next/link"
import { Languages } from "lucide-react"

import type { Language } from "@/locales"

type ChristmasLanguageHintProps = {
  /** The collection's other languages, each with its page and its wording in that language. */
  offers: { language: Language; href: Route; text: string; link: string }[]
}

/**
 * Points a visitor whose browser prefers another language to that language's collection. It runs
 * in the browser so the page stays static, and it renders nothing until it has looked, so a visitor
 * who already reads the right page never sees it flash.
 */
export function ChristmasLanguageHint({ offers }: ChristmasLanguageHintProps) {
  const preferred = useSyncExternalStore(subscribeToLanguage, browserLanguage, () => null)
  const offer = preferred ? offers.find(({ language }) => preferred === language) : undefined
  if (!offer) return null

  return (
    <p
      lang={offer.language}
      className="mb-8 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg border border-border px-4 py-3 text-sm"
    >
      <Languages aria-hidden="true" className="size-4 text-muted-foreground" />
      <span className="text-muted-foreground">{offer.text}</span>
      <Link
        href={offer.href}
        hrefLang={offer.language}
        className="font-medium underline underline-offset-4 transition-colors hover:text-muted-foreground"
      >
        {offer.link}
      </Link>
    </p>
  )
}

function subscribeToLanguage(onChange: () => void) {
  window.addEventListener("languagechange", onChange)
  return () => window.removeEventListener("languagechange", onChange)
}

/** The primary subtag of the browser's first preferred language: "de" for "de-AT". */
function browserLanguage() {
  return (navigator.languages[0] ?? navigator.language).toLowerCase().split("-")[0] ?? null
}
