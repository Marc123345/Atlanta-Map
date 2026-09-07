'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import type { Map as LeafletMap, FeatureGroup } from 'leaflet'
import { ATLANTA, HONORABLE, OUTER, RADIUS_MILES, ZONES } from '@/lib/zones'
import { milesLabel } from '@/lib/geo'

const RANKS_LIGHT = ['#104281', '#1c5cab', '#2a78d6', '#5598e7', '#86b6ef']
const RANKS_DARK = ['#184f95', '#256abf', '#3987e5', '#6da7ec', '#9ec5f4']
const HM_COLOR = '#898781'
/** The outer ring reads as a different kind of lead, so it gets its own hue. */
const OUTER_COLOR = '#8a6d3b'
const OUTER_COLOR_DARK = '#c39a55'

const METERS_PER_MILE = 1609.344

/** What the map opens on: the whole radius, or just the metro. */
type View = 'radius' | 'metro'

export default function LeadZoneMap() {
  const mapRef = useRef<LeafletMap | null>(null)
  const zoneLayers = useRef<Record<number, FeatureGroup>>({})
  const outerLayers = useRef<Record<number, FeatureGroup>>({})
  const containerRef = useRef<HTMLDivElement | null>(null)

  const [ready, setReady] = useState(false)
  const [activeZone, setActiveZone] = useState<number | null>(null)
  const [activeOuter, setActiveOuter] = useState<number | null>(null)
  const [view, setView] = useState<View>('radius')

  // Distances are measured, not typed — if a centre ever moves, the label moves
  // with it.
  const outerDistances = useMemo(
    () => OUTER.map((m) => milesLabel(ATLANTA, m.center)),
    []
  )

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return
    let cancelled = false
    // The map this particular effect run owns. React mounts effects twice in
    // development, and cleanup must only tear down (and un-register) the map it
    // actually created — clearing the ref unconditionally leaves the second
    // run's live map on screen with nothing pointing at it, so every later
    // flyTo silently does nothing.
    let created: LeafletMap | null = null

    // Leaflet reaches for `window` at import time, so it cannot be pulled in
    // until the component is actually running in the browser.
    import('leaflet').then((mod) => {
      if (cancelled || !containerRef.current) return
      const L = mod.default ?? mod
      const isDark =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-color-scheme: dark)').matches
      const RANKS = isDark ? RANKS_DARK : RANKS_LIGHT
      const outerColor = isDark ? OUTER_COLOR_DARK : OUTER_COLOR

      const map = L.map(containerRef.current, {
        zoomControl: true,
        minZoom: 7,
        // Tiles carry real streets, so zooming to a single building is now
        // worth allowing — you can read a roof at 16.
        maxZoom: 16,
        // Roughly the 100-mile circle plus a margin, so the ring can never be
        // panned entirely off screen.
        maxBounds: [
          [31.6, -87.2],
          [36.0, -81.6],
        ],
      }).setView(ATLANTA, 8)
      created = map
      mapRef.current = map

      // A real basemap: streets, town names and interstates come from the tiles
      // rather than from coordinates kept by hand. The style has to be
      // deliberately low-contrast — the zone fills sit on top and have to stay
      // the loudest thing on the map.
      //
      // This was CARTO Positron / Dark Matter. CARTO now gates those tiles and
      // serves them stamped "API KEY REQUIRED" across every tile, which is what
      // was showing on the live map. Esri's Canvas Light/Dark Gray are the same
      // kind of muted grey basemap and need no key.
      //
      // Esri orders its path row-then-column, hence {z}/{y}/{x} rather than the
      // usual {z}/{x}/{y}. Attribution is required and set below.
      L.tileLayer(
        isDark
          ? 'https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}'
          : 'https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
        {
          // Tiles run out past 18; upscale the last level rather than leaving
          // holes if someone zooms further in.
          maxNativeZoom: 18,
          maxZoom: 19,
          attribution:
            'Tiles &copy; <a href="https://www.esri.com/">Esri</a> &mdash; Esri, HERE, Garmin, &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        }
      ).addTo(map)

      // Esri splits its Canvas basemaps in two: the base carries terrain and
      // boundaries, the reference layer carries the place names, roads and
      // interstate shields. Without this second layer the map loses every town
      // label, which is most of why the tiles are here.
      L.tileLayer(
        isDark
          ? 'https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}'
          : 'https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}',
        { maxNativeZoom: 18, maxZoom: 19, pane: 'overlayPane' }
      ).addTo(map)

      const label = (className: string, html: string, lat: number, lng: number) =>
        L.marker([lat, lng], {
          icon: L.divIcon({ className, html, iconSize: undefined }),
          interactive: false,
        }).addTo(map)

      // The service radius itself. Drawn first and left non-interactive so it
      // never swallows a click meant for a zone underneath it.
      L.circle(ATLANTA, {
        radius: RADIUS_MILES * METERS_PER_MILE,
        color: outerColor,
        weight: 2,
        dashArray: '10 8',
        fill: false,
        interactive: false,
      }).addTo(map)
      label(
        'city-label radius-label',
        `${RADIUS_MILES}-mile service radius`,
        ATLANTA[0] + 1.31,
        ATLANTA[1]
      )

      OUTER.forEach((m, i) => {
        const group = L.featureGroup()
        L.circle(m.center, {
          radius: m.r,
          color: outerColor,
          weight: 2,
          fillColor: outerColor,
          fillOpacity: 0.22,
        }).addTo(group)
        L.marker(m.center, {
          icon: L.divIcon({
            className: 'zone-label',
            html: `<div class="pin outer" style="background:${outerColor}">◇</div>`,
            iconSize: [26, 26],
            iconAnchor: [13, 13],
          }),
        }).addTo(group)
        group.bindPopup(
          `<div class="pop-title">${m.name}</div>
           <div class="pop-sub">${m.hook}</div>
           <div><b>Industry:</b> ${m.industry}</div>
           <div><b>Who to call:</b> ${m.call}</div>
           <div class="pop-zips">${milesLabel(ATLANTA, m.center)} from downtown Atlanta</div>`,
          { maxWidth: 300 }
        )
        group.bindTooltip(m.name, {
          permanent: true,
          direction: 'bottom',
          offset: [0, 14],
          className: 'outer-tip',
        })
        group.on('click', () => setActiveOuter(i))
        group.addTo(map)
        outerLayers.current[i] = group
      })

      HONORABLE.forEach((h) => {
        L.circle(h.center, {
          radius: h.r,
          color: HM_COLOR,
          weight: 2,
          dashArray: '6 5',
          fillColor: HM_COLOR,
          fillOpacity: 0.12,
        })
          .bindPopup(
            `<div class="pop-title">${h.name}</div><div class="pop-sub">${h.hook}</div>`,
            { maxWidth: 280 }
          )
          .addTo(map)
      })

      // Metro zones added last so they sit on top of the outer tier.
      ZONES.forEach((z, i) => {
        const color = RANKS[i]
        const group = L.featureGroup()
        z.polys.forEach((coords) => {
          L.polygon(coords, { color, weight: 2, fillColor: color, fillOpacity: 0.42 }).addTo(group)
        })
        L.marker(z.center, {
          icon: L.divIcon({
            className: 'zone-label',
            html: `<div class="pin" style="background:${color}">${z.rank}</div>`,
            iconSize: [26, 26],
            iconAnchor: [13, 13],
          }),
        }).addTo(group)
        group.bindPopup(
          `<div class="pop-title">#${z.rank} — ${z.name}</div>
           <div class="pop-sub">${z.hook}</div>
           <div><b>Who to call:</b> ${z.call}</div>
           <div class="pop-zips"><b>Zips:</b> ${z.zips}</div>`,
          { maxWidth: 300 }
        )
        group.on('click', () => setActiveZone(i))
        group.addTo(map)
        zoneLayers.current[i] = group
      })

      setReady(true)
    })

    return () => {
      cancelled = true
      created?.remove()
      if (mapRef.current === created) mapRef.current = null
    }
  }, [])

  // Highlighting is driven off state rather than done inline at click time, so
  // a card click and a polygon click end up in exactly the same place.
  useEffect(() => {
    if (!ready) return
    Object.entries(zoneLayers.current).forEach(([key, group]) => {
      const on = Number(key) === activeZone
      group.eachLayer((l) => {
        const path = l as unknown as { setStyle?: (s: object) => void }
        path.setStyle?.({ weight: on ? 3.5 : 2, fillOpacity: on ? 0.55 : 0.42 })
      })
    })
  }, [activeZone, ready])

  useEffect(() => {
    if (!ready) return
    Object.entries(outerLayers.current).forEach(([key, group]) => {
      const on = Number(key) === activeOuter
      group.eachLayer((l) => {
        const path = l as unknown as { setStyle?: (s: object) => void }
        path.setStyle?.({ weight: on ? 3.5 : 2, fillOpacity: on ? 0.34 : 0.22 })
      })
    })
  }, [activeOuter, ready])

  const showRadius = () => {
    setView('radius')
    mapRef.current?.flyTo(ATLANTA, 8, { duration: 0.7 })
  }

  const showMetro = () => {
    setView('metro')
    mapRef.current?.flyTo([33.8, -84.3], 10, { duration: 0.7 })
  }

  const pickZone = (i: number) => {
    setActiveZone(i)
    setActiveOuter(null)
    const group = zoneLayers.current[i]
    if (!group || !mapRef.current) return
    mapRef.current.flyToBounds(group.getBounds().pad(0.25), { duration: 0.7 })
    group.openPopup(ZONES[i].center)
  }

  const pickOuter = (i: number) => {
    setActiveOuter(i)
    setActiveZone(null)
    const group = outerLayers.current[i]
    if (!group || !mapRef.current) return
    mapRef.current.flyToBounds(group.getBounds().pad(0.4), { duration: 0.7 })
    group.openPopup(OUTER[i].center)
  }

  return (
    <div className="layout">
      <div id="sidebar">
        <div className="view-toggle">
          <button
            type="button"
            className={view === 'radius' ? 'on' : ''}
            onClick={showRadius}
          >
            {RADIUS_MILES}-mile radius
          </button>
          <button type="button" className={view === 'metro' ? 'on' : ''} onClick={showMetro}>
            Metro only
          </button>
        </div>

        <div className="section-label">Priority zones — metro</div>
        {ZONES.map((z, i) => (
          <div
            key={z.rank}
            className={`card zone${activeZone === i ? ' active' : ''}`}
            onClick={() => pickZone(i)}
          >
            <div className="card-head">
              <div className="badge" style={{ background: RANKS_LIGHT[i] }}>
                {z.rank}
              </div>
              <h2>{z.name}</h2>
            </div>
            <div className="hook">{z.hook}</div>
            <div className="stats">
              {z.stats.map(([v, k]) => (
                <div className="stat" key={k}>
                  <div className="v">{v}</div>
                  <div className="k">{k}</div>
                </div>
              ))}
            </div>
            <div className="meta">
              <b>Zips:</b> {z.zips}
              <br />
              <b>Who to call:</b> {z.call}
            </div>
          </div>
        ))}

        <div className="section-label">Within {RADIUS_MILES} miles — day-trip markets</div>
        {OUTER.map((m, i) => (
          <div
            key={m.name}
            className={`card outer${activeOuter === i ? ' active' : ''}`}
            onClick={() => pickOuter(i)}
          >
            <div className="card-head">
              <div className="badge outer-badge">◇</div>
              <h2>{m.name}</h2>
              <span className="dist">{outerDistances[i]}</span>
            </div>
            <div className="industry">{m.industry}</div>
            <div className="hook">{m.hook}</div>
            <div className="meta">
              <b>Who to call:</b> {m.call}
            </div>
          </div>
        ))}

        <div className="section-label">Honorable mentions</div>
        {HONORABLE.map((h) => (
          <div
            key={h.name}
            className="card"
            onClick={() => mapRef.current?.flyTo(h.center, 11, { duration: 0.7 })}
          >
            <div className="card-head">
              <div className="badge hm-badge">–</div>
              <h2>{h.name}</h2>
            </div>
            <div className="hook">{h.hook}</div>
          </div>
        ))}
      </div>

      <div id="map" ref={containerRef}>
        <div className="legend-fixed">
          <div className="t">Lead priority</div>
          {ZONES.map((z, i) => (
            <div className="row" key={z.rank}>
              <span className="sw" style={{ background: RANKS_LIGHT[i] }} />#{z.rank}{' '}
              {z.name.split(' / ')[0]}
            </div>
          ))}
          <div className="row">
            <span className="sw outer-sw" />
            Within {RADIUS_MILES} miles
          </div>
          <div className="row">
            <span className="sw dash" />
            Honorable mention
          </div>
        </div>
      </div>
    </div>
  )
}
