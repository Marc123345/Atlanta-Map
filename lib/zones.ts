/**
 * The lead-zone data.
 *
 * Two tiers, and they are not the same kind of claim:
 *
 *  - `ZONES` are the five metro priority zones, carried over verbatim from the
 *    original single-file map. Their figures came from market research and are
 *    quoted as-is.
 *  - `OUTER` are the markets inside the 100-mile service radius. These carry no
 *    invented statistics — only what the industry there actually is, plus a
 *    distance the app computes rather than asserts.
 */

export type LatLng = [number, number]

export interface Zone {
  rank: number
  name: string
  hook: string
  stats: [string, string][]
  zips: string
  call: string
  center: LatLng
  polys: LatLng[][]
}

export interface OuterMarket {
  name: string
  hook: string
  industry: string
  call: string
  center: LatLng
  /** Drawn radius in metres — the rough spread of the built-up area, not a claim. */
  r: number
}

export interface Mention {
  name: string
  hook: string
  center: LatLng
  r: number
}

/** Downtown Atlanta — the origin every radius and distance is measured from. */
export const ATLANTA: LatLng = [33.749, -84.388]

/** The service radius, in miles. The ring on the map is drawn from this. */
export const RADIUS_MILES = 100

export const ZONES: Zone[] = [
  {
    rank: 1,
    name: 'Fulton Industrial Blvd / I-20 West',
    hook: 'Densest single target zone in the Southeast — 55M+ sq ft of 1960s–90s industrial across 1,000+ businesses. Older flat roofs (BUR, mod-bit, aging metal) prime for coating over tear-off.',
    stats: [['55M+', 'sq ft industrial'], ['1,000+', 'businesses'], ['+39%', 'leasing YoY']],
    zips: '30336, 30331, 30168, 30122, 30134/35',
    call: 'Owner-operators, regional industrial landlords, Fulton Industrial CID roster, PMs repositioning older big-boxes.',
    center: [33.735, -84.575],
    polys: [[[33.795,-84.625],[33.795,-84.535],[33.755,-84.505],[33.700,-84.515],[33.660,-84.555],[33.675,-84.635],[33.735,-84.660]]]
  },
  {
    rank: 2,
    name: 'Northeast / I-85 Corridor',
    hook: 'Biggest volume of aging flat-roof flex & distribution stock (Norcross–Doraville–Gwinnett). Sub-7% vacancy means constant re-tenanting — repaint and coating work rides every turnover.',
    stats: [['<7%', 'vacancy'], ['3.4M', 'sq ft Q1 absorption'], ['$9–12', '/SF NNN']],
    zips: '30093, 30071, 30096, 30340, 30341, 30360, 30084, 30024, 30518',
    call: 'Landlords of 1980s flex parks, manufacturer facility managers, retail owners on Buford Hwy / Jimmy Carter Blvd.',
    center: [33.955, -84.135],
    polys: [[[33.865,-84.325],[33.925,-84.305],[34.005,-84.255],[34.085,-84.125],[34.145,-84.000],[34.080,-83.935],[33.965,-83.985],[33.895,-84.100],[33.828,-84.200],[33.818,-84.285]]]
  },
  {
    rank: 3,
    name: 'Airport / South Atlanta',
    hook: 'Best value-buyer density: 10.6% vacancy and rents down 15% YoY mean landlords choose $3–6/SF coating over replacement. Plus one of the largest airport hotel clusters in the country.',
    stats: [['10.6%', 'vacancy'], ['$6.92', '/SF NNN'], ['+39%', 'leasing YoY']],
    zips: '30354, 30297, 30260, 30288, 30294, 30253, 30281',
    call: 'Value-add industrial owners, 3PL facility managers, airport-corridor hotel GMs & management companies.',
    center: [33.575, -84.320],
    polys: [[[33.685,-84.465],[33.685,-84.375],[33.645,-84.295],[33.565,-84.245],[33.475,-84.115],[33.415,-84.160],[33.440,-84.255],[33.520,-84.385],[33.605,-84.445]]]
  },
  {
    rank: 4,
    name: 'Snapfinger / Stone Mountain / I-285 East',
    hook: 'Oldest infill industrial stock in the metro and the least contractor competition. Snapfinger & Stone Mountain posting meaningful rent growth — owners reinvesting in older buildings.',
    stats: [['Oldest', 'stock in metro'], ['Low', 'competition'], ['Rent ↑', 'infill demand']],
    zips: '30035, 30038, 30058, 30083, 30087, 30032',
    call: 'Private landlords, institutional/church facility managers, repositioning GCs east of I-285.',
    center: [33.745, -84.165],
    polys: [[[33.822,-84.282],[33.832,-84.198],[33.822,-84.098],[33.762,-84.038],[33.678,-84.098],[33.660,-84.200],[33.720,-84.282]]]
  },
  {
    rank: 5,
    name: 'Cumberland / Perimeter / Buckhead',
    hook: 'Where the decision-makers sit: property management firms, REITs, hotel management companies. One PM relationship here = repaint & roof-restoration work across dozens of assets.',
    stats: [['Portfolio', 'deals'], ['Hotels', 'PIP repaints'], ['1980s', 'office stock']],
    zips: '30339, 30328, 30346, 30305, 30326, 30309',
    call: 'Commercial PM firms, asset managers, hotel management companies, regional GC headquarters.',
    center: [33.878, -84.405],
    polys: [
      [[33.905,-84.505],[33.915,-84.440],[33.872,-84.428],[33.848,-84.470],[33.868,-84.512]],
      [[33.952,-84.395],[33.952,-84.308],[33.898,-84.302],[33.888,-84.372],[33.918,-84.402]],
      [[33.882,-84.412],[33.872,-84.348],[33.808,-84.350],[33.758,-84.368],[33.758,-84.412],[33.832,-84.422]]
    ]
  }
]

/**
 * Markets inside the 100-mile radius but outside the metro.
 *
 * These are day-trip jobs rather than drive-across-town jobs, so they are drawn
 * and listed as a separate tier — worth a call when a crew is already out that
 * way, not worth the same weekly prospecting as the five metro zones.
 */
export const OUTER: OuterMarket[] = [
  {
    name: 'Dalton / Calhoun',
    industry: 'Carpet & flooring mills',
    hook: 'Mill and warehouse roofs measured in acres, not squares — the largest single roof areas anywhere in the radius, and the kind of owner who reroofs on a maintenance budget rather than a capital one.',
    call: 'Mill plant engineers, flooring-manufacturer facility managers, warehouse landlords along I-75.',
    center: [34.770, -84.970],
    r: 14000
  },
  {
    name: 'Chattanooga, TN',
    industry: 'Distribution & older manufacturing',
    hook: 'The one metro-scale market in the radius that is not Atlanta. Older industrial river-front stock plus newer distribution off I-75 — far enough out to price as a project, close enough to run without lodging.',
    call: 'Industrial landlords, plant maintenance managers, regional PM firms covering both TN and North GA.',
    center: [35.045, -85.309],
    r: 17000
  },
  {
    name: 'Rome / Cartersville',
    industry: 'Manufacturing & food processing',
    hook: 'Metal-roof manufacturing plants where a coating is the only realistic answer — tear-off means shutting a production line down.',
    call: 'Plant engineers, industrial park owners, local GCs.',
    center: [34.257, -85.165],
    r: 15000
  },
  {
    name: 'Gainesville / NE Georgia',
    industry: 'Poultry processing',
    hook: 'Processing plants and cold storage: large metal roofs, washdown environments, and owners who understand recoating cycles because they already budget for them.',
    call: 'Poultry-plant maintenance managers, cold-storage operators, ag-industrial landlords.',
    center: [34.298, -83.824],
    r: 14000
  },
  {
    name: 'Athens / NE corridor',
    industry: 'University, healthcare, light industrial',
    hook: 'Institutional owners with standing maintenance budgets — the kind of buyer who runs a bid every year rather than only when a roof fails.',
    call: 'University & hospital facilities departments, apartment/PM firms, light-industrial landlords.',
    center: [33.958, -83.376],
    r: 13000
  },
  {
    name: 'Macon / I-75 South',
    industry: 'Distribution & logistics',
    hook: 'The southern distribution hinge. Big-box warehouse roofs plus an older downtown commercial stock, and materially fewer commercial coating contractors than the metro.',
    call: '3PL facility managers, warehouse REIT asset managers, downtown building owners.',
    center: [32.841, -83.632],
    r: 16000
  },
  {
    name: 'LaGrange / Columbus',
    industry: 'Automotive supply chain',
    hook: 'Kia and its supplier network built a corridor of metal-roofed plants along I-85 south — a single supplier relationship can carry several buildings.',
    call: 'Tier-1/2 supplier plant managers, industrial park owners, Columbus-area PM firms.',
    center: [32.750, -85.010],
    r: 17000
  },
  {
    name: 'Anniston / East Alabama',
    industry: 'Industrial & defense-adjacent',
    hook: 'Thin contractor coverage on the Alabama side of the line — worth a call when a crew is already west on I-20.',
    call: 'Plant maintenance managers, municipal and county facilities departments.',
    center: [33.660, -85.832],
    r: 14000
  }
]

export const HONORABLE: Mention[] = [
  { name: 'I-75 NW (Marietta / Kennesaw)', hook: 'Heavy new construction — new-build painting via GCs; older Franklin Gateway pockets are coating candidates.', center: [33.985, -84.590], r: 7000 },
  { name: 'Westside / Chattahoochee corridor', hook: 'Adaptive-reuse warehouse conversions — premium painting & specialty coating scopes through GCs.', center: [33.805, -84.450], r: 4500 },
  { name: 'GA-400 North (Alpharetta / Roswell)', hook: 'Supply-constrained, premium rents — smaller volume, better margins on quality maintenance.', center: [34.055, -84.290], r: 6500 }
]
