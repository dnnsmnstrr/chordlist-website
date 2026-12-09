import { Download, Music } from "lucide-react"

import { AppCTA } from "@/components/app-cta"
import { ChristmasLanguageHint } from "@/components/christmas-language-hint"
import { InlineMarkup } from "@/components/inline-markup"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { Button } from "@/components/ui/button"
import { type ChristmasCarol, christmasCarolsZipHref } from "@/lib/christmas-carols"
import { christmasHref } from "@/lib/christmas-routes"
import { dictionary, languages, type Language } from "@/locales"

type ChristmasPageProps = {
  language: Language
  carols: ChristmasCarol[]
  /** The other languages whose collection has songs, so the page only points to one that exists. */
  otherLanguages: Language[]
}

/** The free Christmas carol download, in one language. The routes decide whether it exists at all. */
export function ChristmasPage({ language, carols, otherLanguages }: ChristmasPageProps) {
  const { christmas } = dictionary(language)
  const alternates = Object.fromEntries(
    languages.filter((other) => other === language || otherLanguages.includes(other)).map((other) => [other, christmasHref[other]]),
  )
  const offers = otherLanguages.map((other) => ({
    language: other,
    href: christmasHref[other],
    ...dictionary(other).christmas.languageHint,
  }))

  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader language={language} />

      <article id="main-content" tabIndex={-1} className="mx-auto w-full max-w-3xl px-6 py-16">
        <ChristmasLanguageHint offers={offers} />

        <header className="border-b border-border pb-8">
          <p className="font-mono text-sm text-muted-foreground">{christmas.eyebrow}</p>
          <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">{christmas.title}</h1>
          <p className="mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">{christmas.introduction}</p>

          <div className="mt-8 flex flex-col items-start gap-3">
            <Button
              size="lg"
              className="gap-2"
              nativeButton={false}
              render={
                <a href={christmasCarolsZipHref(language)} download>
                  <Download aria-hidden="true" />
                  {christmas.download}
                </a>
              }
            />
            <p className="font-mono text-xs text-muted-foreground">{christmas.size(carols.length)}</p>
          </div>
        </header>

        <div className="mt-10 flex flex-col gap-10">
          <section>
            <h2 className="text-xl font-semibold">{christmas.songs.title}</h2>
            <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {carols.map((carol) => (
                <li key={`${carol.artist}/${carol.title}`} className="flex items-start gap-3">
                  <Music aria-hidden="true" className="mt-1 size-4 shrink-0 text-muted-foreground" />
                  <span>
                    <span className="block font-medium">{carol.title}</span>
                    <span className="block text-sm text-muted-foreground">
                      {carol.artist}
                      {carol.key ? ` · ${christmas.songs.key(carol.key)}` : null}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold">{christmas.steps.title}</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 leading-7 text-muted-foreground marker:font-mono marker:text-sm">
              {christmas.steps.items.map((item) => (
                <li key={item} className="text-pretty pl-1">
                  <InlineMarkup text={item} />
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className="text-xl font-semibold">{christmas.rights.title}</h2>
            <p className="mt-3 text-pretty leading-7 text-muted-foreground">{christmas.rights.body}</p>
          </section>

          <section className="rounded-xl border border-border p-6">
            <h2 className="text-xl font-semibold">{christmas.app.title}</h2>
            <p className="mt-3 text-pretty leading-7 text-muted-foreground">{christmas.app.body}</p>
            <div className="mt-5">
              <AppCTA language={language} />
            </div>
          </section>
        </div>
      </article>

      <SiteFooter compact language={language} alternates={alternates} />
    </main>
  )
}
