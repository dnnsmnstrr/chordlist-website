import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Download, Music } from "lucide-react"

import { AppCTA } from "@/components/app-cta"
import { InlineMarkup } from "@/components/inline-markup"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"
import { christmasCarolsZipHref, getChristmasCarols } from "@/lib/christmas-carols"
import { pageMetadata } from "@/lib/page-metadata"
import { christmasCopy } from "@/locales/en"

export const metadata: Metadata = pageMetadata({
  path: "/christmas",
  title: christmasCopy.metadata.title,
  description: christmasCopy.metadata.description,
})

export default async function ChristmasPage() {
  const carols = await getChristmasCarols()
  if (carols.length === 0) notFound()

  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <article id="main-content" tabIndex={-1} className="mx-auto w-full max-w-3xl px-6 py-16">
        <header className="border-b border-border pb-8">
          <p className="font-mono text-sm text-muted-foreground">{christmasCopy.eyebrow}</p>
          <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">{christmasCopy.title}</h1>
          <p className="mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
            {christmasCopy.introduction}
          </p>

          <div className="mt-8 flex flex-col items-start gap-3">
            <Button
              size="lg"
              className="gap-2"
              nativeButton={false}
              render={
                <a href={christmasCarolsZipHref} download>
                  <Download aria-hidden="true" />
                  {christmasCopy.download}
                </a>
              }
            />
            <p className="font-mono text-xs text-muted-foreground">{christmasCopy.size(carols.length)}</p>
          </div>
        </header>

        <div className="mt-10 flex flex-col gap-10">
          <section>
            <h2 className="text-xl font-semibold">{christmasCopy.songs.title}</h2>
            <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {carols.map((carol) => (
                <li key={`${carol.artist}/${carol.title}`} className="flex items-start gap-3">
                  <Music aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted-foreground" />
                  <span>
                    <span className="block font-medium">{carol.title}</span>
                    <span className="block text-sm text-muted-foreground">
                      {carol.artist}
                      {carol.key ? ` · ${christmasCopy.songs.key(carol.key)}` : null}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold">{christmasCopy.steps.title}</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 leading-7 text-muted-foreground marker:font-mono marker:text-sm">
              {christmasCopy.steps.items.map((item) => (
                <li key={item} className="text-pretty pl-1">
                  <InlineMarkup text={item} />
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className="text-xl font-semibold">{christmasCopy.rights.title}</h2>
            <p className="mt-3 text-pretty leading-7 text-muted-foreground">{christmasCopy.rights.body}</p>
          </section>

          <section className="rounded-xl border border-border p-6">
            <h2 className="text-xl font-semibold">{christmasCopy.app.title}</h2>
            <p className="mt-3 text-pretty leading-7 text-muted-foreground">{christmasCopy.app.body}</p>
            <div className="mt-5">
              <AppCTA />
            </div>
          </section>
        </div>
      </article>

      <SiteFooter compact />
    </main>
  )
}
