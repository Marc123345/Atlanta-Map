import { RADIUS_MILES } from '@/lib/zones'
import LeadZoneMap from '@/components/LeadZoneMap'

export default function Page() {
  return (
    <>
      <header>
        <h1>Atlanta Commercial Coating Lead Zones</h1>
        <p>
          Roof coating &amp; commercial painting &middot; five ranked metro zones plus the{' '}
          {RADIUS_MILES}-mile service radius &middot; click a zone or card for details
        </p>
      </header>
      {/* LeadZoneMap is a client component that only reaches for Leaflet inside
          an effect, so the shell still server-renders and no `ssr: false`
          escape hatch is needed. */}
      <LeadZoneMap />
    </>
  )
}
