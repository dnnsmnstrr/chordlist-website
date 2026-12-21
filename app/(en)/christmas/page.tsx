import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ChristmasPage } from "@/components/christmas-page"
import { getChristmasCarols } from "@/lib/christmas-carols"
import { pageMetadata } from "@/lib/page-metadata"
import { christmasCopy } from "@/locales/en"

export const metadata: Metadata = pageMetadata({
  path: "/christmas",
  title: christmasCopy.metadata.title,
  description: christmasCopy.metadata.description,
})

export default async function Page() {
  const [carols, german] = await Promise.all([getChristmasCarols("en"), getChristmasCarols("de")])
  if (carols.length === 0) notFound()

  return <ChristmasPage language="en" carols={carols} otherLanguages={german.length > 0 ? ["de"] : []} />
}
