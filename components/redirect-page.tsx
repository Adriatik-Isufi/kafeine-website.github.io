/**
 * Static forwarder for short links (works on GitHub Pages, which has no server redirects).
 * The site's menu lives on the homepage, so /menu/... addresses forward into it.
 */
export function RedirectPage({ to, label }: { to: string; label: string }) {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${to}`} />
      <main className="min-h-screen flex items-center justify-center bg-[#252421] px-4">
        <a href={to} className="text-[#e18b1a] text-lg font-semibold underline underline-offset-4">
          {label} →
        </a>
      </main>
    </>
  )
}
