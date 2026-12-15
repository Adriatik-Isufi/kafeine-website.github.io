import type { Metadata } from "next"
import { RedirectPage } from "@/components/redirect-page"

/**
 * Printed on QR codes: https://www.kafeine-ks.com/menu/salads/
 * Forwards to the homepage menu with the Salads tab open (/#salads).
 *
 * Do not delete or rename this page while those QR codes are in circulation.
 */
export const metadata: Metadata = {
  title: "Sallata | Salads – Kafeine",
  robots: { index: false, follow: true },
}

export default function SaladsShortLink() {
  return <RedirectPage to="/#salads" label="Sallata / Salads" />
}
