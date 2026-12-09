import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ChristmasPage } from "@/components/christmas-page"
import { getChristmasCarols } from "@/lib/christmas-carols"
import { pageMetadata } from "@/lib/page-metadata"
import { christmasCopy } from "@/locales/de"

export const metadata: Metadata = pageMetadata({
  path: "/de/weihnachten",
  title: christmasCopy.metadata.title,
  description: christmasCopy.metadata.description,
  language: "de",
})

export default async function Page() {
  const [carols, english] = await Promise.all([getChristmasCarols("de"), getChristmasCarols("en")])
  if (carols.length === 0) notFound()

  return <ChristmasPage language="de" carols={carols} otherLanguages={english.length > 0 ? ["en"] : []} />
}
