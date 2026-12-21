import type { Route } from "next"

import type { Language } from "@/locales"

/** The Christmas carol page in each language. Kept apart from lib/christmas-carols.ts, which reads files. */
export const christmasHref = { en: "/christmas", de: "/de/weihnachten" } as const satisfies Record<Language, Route>
