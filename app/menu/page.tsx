import type { Metadata } from "next"
import { RedirectPage } from "@/components/redirect-page"

/** www.kafeine-ks.com/menu/ → the menu section on the homepage. */
export const metadata: Metadata = {
  title: "Menyja | Menu – Kafeine",
  robots: { index: false, follow: true },
}

export default function MenuShortLink() {
  return <RedirectPage to="/#menu" label="Menyja / Menu" />
}
