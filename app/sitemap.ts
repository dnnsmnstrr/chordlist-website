import type { MetadataRoute } from "next"

import { getPublishedPosts } from "@/lib/blog"
import { getChristmasCarols } from "@/lib/christmas-carols"
import { christmasHref } from "@/lib/christmas-routes"
import { faqHref } from "@/lib/faq-routes"
import { imprintHref } from "@/lib/legal-routes"
import { siteConfig } from "@/lib/site-config"
import { supportHref } from "@/lib/support-routes"
import { defaultLanguage, dictionary, homeHref, languages } from "@/locales"

/** Matches the blog routes, so a scheduled post enters the sitemap when it goes live. */
export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPublishedPosts()
  const christmasCarols = await Promise.all(languages.map((language) => getChristmasCarols(language)))

  const pages: MetadataRoute.Sitemap = ["", "/docs", "/blog", "/beta", "/press", "/screens", "/privacy", "/tools/chordpro"].map((path) => ({
    url: `${siteConfig.url}${path}`,
    changeFrequency: path === "" ? "monthly" : path === "/blog" ? "weekly" : "yearly",
    priority: path === "" ? 1 : path === "/blog" ? 0.7 : 0.6,
  }))

  // The home page in every language other than the default, which is already "" above. Listed with
  // the same `alternates.languages` set the pages themselves advertise, so the sitemap and the
  // hreflang tags cannot disagree about which translations exist.
  const homeAlternates = Object.fromEntries(
    languages.map((language) => [dictionary(language).locale.htmlLang, `${siteConfig.url}${homeHref[language]}`]),
  )

  const translatedHomes: MetadataRoute.Sitemap = languages
    .filter((language) => language !== defaultLanguage)
    .map((language) => ({
      url: `${siteConfig.url}${homeHref[language]}`,
      changeFrequency: "monthly",
      priority: 1,
      alternates: { languages: homeAlternates },
    }))

  const englishHome = pages[0]
  if (englishHome) englishHome.alternates = { languages: homeAlternates }

  const imprintAlternates = Object.fromEntries(
    languages.map((language) => [dictionary(language).locale.htmlLang, `${siteConfig.url}${imprintHref[language]}`]),
  )
  const imprintPages: MetadataRoute.Sitemap = languages.map((language) => ({
    url: `${siteConfig.url}${imprintHref[language]}`,
    changeFrequency: "yearly",
    priority: 0.5,
    alternates: { languages: imprintAlternates },
  }))

  const faqAlternates = Object.fromEntries(
    languages.map((language) => [dictionary(language).locale.htmlLang, `${siteConfig.url}${faqHref[language]}`]),
  )
  const faqPages: MetadataRoute.Sitemap = languages.map((language) => ({
    url: `${siteConfig.url}${faqHref[language]}`,
    changeFrequency: "yearly",
    priority: 0.6,
    alternates: { languages: faqAlternates },
  }))

  const supportAlternates = Object.fromEntries(
    languages.map((language) => [dictionary(language).locale.htmlLang, `${siteConfig.url}${supportHref[language]}`]),
  )
  const supportPages: MetadataRoute.Sitemap = languages.map((language) => ({
    url: `${siteConfig.url}${supportHref[language]}`,
    changeFrequency: "yearly",
    priority: 0.6,
    alternates: { languages: supportAlternates },
  }))

  const chordlinkAlternates = {
    en: `${siteConfig.url}/chordlink`,
    de: `${siteConfig.url}/de/chordlink`,
  }
  const chordlinkDiyAlternates = {
    en: `${siteConfig.url}/chordlink/diy`,
    de: `${siteConfig.url}/de/chordlink/diy`,
  }
  const chordlinkPages: MetadataRoute.Sitemap = [
    ...Object.values(chordlinkAlternates).map((url) => ({
      url,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: { languages: chordlinkAlternates },
    })),
    ...Object.values(chordlinkDiyAlternates).map((url) => ({
      url,
      changeFrequency: "yearly" as const,
      priority: 0.7,
      alternates: { languages: chordlinkDiyAlternates },
    })),
  ]

  // Each language's Christmas page is listed only while it has songs to offer; without them it 404s.
  const christmasLanguages = languages.filter((_, index) => (christmasCarols[index]?.length ?? 0) > 0)
  const christmasAlternates = Object.fromEntries(
    christmasLanguages.map((language) => [
      dictionary(language).locale.htmlLang,
      `${siteConfig.url}${christmasHref[language]}`,
    ]),
  )
  const seasonalPages: MetadataRoute.Sitemap = christmasLanguages.map((language) => ({
    url: `${siteConfig.url}${christmasHref[language]}`,
    changeFrequency: "yearly",
    priority: 0.6,
    alternates: { languages: christmasAlternates },
  }))

  const postPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${siteConfig.url}${post.href}`,
    lastModified: new Date(post.publishedISO),
    changeFrequency: "yearly",
    priority: 0.5,
  }))

  return [...pages, ...translatedHomes, ...imprintPages, ...faqPages, ...supportPages, ...chordlinkPages, ...seasonalPages, ...postPages]
}
