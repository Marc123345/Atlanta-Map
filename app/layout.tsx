import type { Metadata } from 'next'
import 'leaflet/dist/leaflet.css'
import './globals.css'

export const metadata: Metadata = {
  title: 'Atlanta Commercial Coating Lead Zones',
  description:
    'Roof coating and commercial painting lead zones across metro Atlanta and the 100-mile service radius.',
  // This is a prospecting map, not a marketing page — it names target accounts
  // and should not be indexed.
  robots: { index: false, follow: false },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
