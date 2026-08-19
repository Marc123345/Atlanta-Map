# Atlanta Commercial Coating Lead Zones

A prospecting map for roof coating and commercial painting work: five ranked
priority zones inside metro Atlanta, plus the markets that sit inside a
100-mile service radius of downtown.

```bash
npm install
npm run dev     # http://localhost:5251
npm run build && npm start
```

Port 5251 is deliberate — a service worker from another project on this machine
hijacks 5173, so nothing else should use it.

## Where things live

| Path | What it is |
| --- | --- |
| `lib/zones.ts` | **The zone data — edit this to change what the map shows.** |
| `lib/geo.ts` | Distance maths |
| `components/LeadZoneMap.tsx` | The map and the sidebar |
| `app/globals.css` | All styling, light and dark |

## Two tiers, two kinds of claim

The five **metro priority zones** carry the figures from the original market
research — vacancy, absorption, rents — quoted as they were given.

The **100-mile markets** carry no statistics. They name the industry that is
actually there (carpet mills in Dalton, poultry plants around Gainesville, the
Kia supplier corridor south of LaGrange) and nothing more, because no research
pass has been run on them yet. Their distances are computed from coordinates at
render time rather than typed in, so they cannot drift out of date.

If you want the outer markets sized the way the metro ones are, that is a
research job, and the shape of `OuterMarket` will need a `stats` field.

## Notes for whoever picks this up

- **Real Leaflet tiles** (CARTO Positron / Dark Matter, following the viewer's
  theme). Streets, town names and interstates come from the basemap rather than
  from coordinates kept by hand. The tiles are deliberately low-contrast so the
  zone fills stay the loudest thing on the map. Attribution is required by the
  tile terms — leave the control in place.
- **Leaflet only loads in the browser**, inside an effect, because it touches
  `window` at import time. The page shell still server-renders.
- **Cleanup only removes the map it created.** React mounts effects twice in
  development; clearing the ref unconditionally leaves a live map on screen with
  nothing pointing at it, and every later `flyTo` silently does nothing.
- **Not indexed** (`robots: noindex, nofollow` in the layout) — the map names
  target accounts.
