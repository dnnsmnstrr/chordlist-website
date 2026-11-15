import type { Metadata } from "next"
import Link from "next/link"
import { Download, SlidersHorizontal } from "lucide-react"

import { InlineMarkup } from "@/components/inline-markup"
import { MerchBuilder } from "@/components/merch-builder"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"
import { merchSpecFromParams, merchSpecToParams } from "@/lib/merch/compose"
import { shirtForVariant } from "@/lib/merch/shirts"
import { pageMetadata } from "@/lib/page-metadata"
import { requireAdmin } from "@/lib/server/admin-auth"
import { merchCopy } from "@/locales/en"
import manifest from "@/public/merch/manifest.json"

export const metadata: Metadata = pageMetadata({
  path: "/merch",
  title: merchCopy.metadata.title,
  description: merchCopy.metadata.description,
  // Unlisted, so it gets no generated card of its own.
  image: "/og.png",
  extra: { robots: { index: false, follow: false } },
})

type MerchPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

const formatMm = (value: number) => String(Math.round(value * 10) / 10)

/// The ready-made merch files from `pnpm build:merch`, and a builder for new ones. Everything is
/// committed under public/ or drawn in the browser, so the page works on the deployed site behind the
/// login. The builder's layout lives in the query string, which is how each ready-made file opens in it.
export default async function MerchPage({ searchParams }: MerchPageProps) {
  await requireAdmin("/merch")

  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(await searchParams)) {
    if (typeof value === "string") params.set(key, value)
  }
  const initialSpec = merchSpecFromParams(params)

  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <article id="main-content" tabIndex={-1} className="mx-auto w-full max-w-5xl px-6 py-16">
        <header className="max-w-2xl border-b border-border pb-8">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{merchCopy.eyebrow}</p>
          <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">{merchCopy.title}</h1>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">{merchCopy.introduction}</p>
        </header>

        <section aria-labelledby="merch-library" className="mt-12">
          <h2 id="merch-library" className="text-2xl font-semibold tracking-tight">
            {merchCopy.library.title}
          </h2>
          <p className="mt-2 max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground">
            <InlineMarkup text={merchCopy.library.description} />
          </p>

          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {manifest.map((entry) => {
              const copy = merchCopy.variants[entry.slug]
              const title = copy?.title ?? entry.slug
              const shirt = entry.shirt === "light" ? "light" : "dark"
              return (
                <li key={entry.slug} className="flex flex-col overflow-hidden rounded-xl border border-border">
                  <div
                    className="flex aspect-[3/2] items-center justify-center p-10"
                    style={{ backgroundColor: shirtForVariant[shirt] }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element -- a generated SVG, shown as it will print */}
                    <img
                      src={entry.file}
                      alt={merchCopy.library.previewAlt(title)}
                      className="max-h-full max-w-full object-contain"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="font-medium">{title}</h3>
                      <span className="font-mono text-xs text-muted-foreground">
                        {merchCopy.library.shirts[shirt]}
                      </span>
                    </div>
                    {copy ? (
                      <p className="mt-1 text-pretty text-sm leading-relaxed text-muted-foreground">{copy.description}</p>
                    ) : null}
                    <p className="mt-3 font-mono text-xs text-muted-foreground">
                      {merchCopy.library.size(formatMm(entry.widthMm), formatMm(entry.heightMm))}
                      {entry.hairlineMm === null ? null : ` · ${merchCopy.library.hairline(formatMm(entry.hairlineMm))}`}
                    </p>
                    <div className="mt-auto flex flex-wrap gap-2 pt-4">
                      <Button
                        size="sm"
                        nativeButton={false}
                        render={
                          <a
                            href={entry.file}
                            download={`chordlist-${entry.slug}.svg`}
                            aria-label={merchCopy.library.downloadLabel(title)}
                          >
                            <Download aria-hidden="true" />
                            {merchCopy.library.download}
                          </a>
                        }
                      />
                      <Button
                        size="sm"
                        variant="outline"
                        nativeButton={false}
                        render={
                          <Link href={entry.params ? `/merch?${entry.params}#builder` : "/merch#builder"}>
                            <SlidersHorizontal aria-hidden="true" />
                            {merchCopy.library.customize}
                          </Link>
                        }
                      />
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </section>

        <section id="builder" aria-labelledby="merch-builder" className="mt-16 scroll-mt-8 border-t border-border pt-12">
          <h2 id="merch-builder" className="text-2xl font-semibold tracking-tight">
            {merchCopy.builder.title}
          </h2>
          <p className="mt-2 max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground">
            {merchCopy.builder.description}
          </p>
          <div className="mt-8">
            {/* Keyed by the layout, so opening a ready-made file in the builder replaces what is there. */}
            <MerchBuilder key={merchSpecToParams(initialSpec).toString()} initialSpec={initialSpec} />
          </div>
        </section>
      </article>

      <SiteFooter />
    </main>
  )
}
