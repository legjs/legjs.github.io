import { getDictionary, type Locale } from "@/lib/i18n"
import type { Dictionary } from "@/lib/i18n/dictionaries/en"

export type ElNinoCopy = Dictionary["elNino"]

/** UI copy for the ENSO visualisation, resolved from the main dictionaries. */
export function elNinoCopy(locale: Locale): ElNinoCopy {
  return getDictionary(locale).elNino
}

/** BCP47 tag for Intl formatting inside the ENSO components. */
export function elNinoLocaleTag(locale: Locale): string {
  return locale === "zh-TW" ? "zh-TW" : "en-US"
}
