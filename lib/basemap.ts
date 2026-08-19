/**
 * A schematic basemap drawn from coordinates, with no tile server behind it.
 *
 * Tiles would mean an external request on every pan, an attribution to keep
 * right, and a map that breaks the day the tile key lapses. Nothing here needs
 * street-level detail — the zones are read against the interstates, so the
 * interstates are all that gets drawn. Coordinates are approximate centrelines,
 * enough to place a zone, not enough to navigate by.
 */

import type { LatLng } from './zones'

export const HIGHWAYS: Record<string, LatLng[]> = {
  'I-285': [[33.920,-84.365],[33.905,-84.280],[33.855,-84.235],[33.790,-84.225],[33.705,-84.245],[33.655,-84.310],[33.630,-84.395],[33.650,-84.470],[33.700,-84.505],[33.760,-84.520],[33.830,-84.505],[33.885,-84.465],[33.912,-84.420],[33.920,-84.365]],
  // Extended past the metro to the edge of the radius, so the outer markets sit
  // on a road rather than floating in white space.
  'I-85 N': [[33.770,-84.390],[33.820,-84.350],[33.865,-84.320],[33.900,-84.270],[33.935,-84.215],[33.985,-84.145],[34.045,-84.070],[34.115,-83.985],[34.170,-83.900],[34.290,-83.740],[34.420,-83.560]],
  'I-85 S': [[33.770,-84.390],[33.700,-84.425],[33.640,-84.460],[33.560,-84.540],[33.380,-84.800],[33.180,-85.030],[32.900,-85.180]],
  'I-75 N': [[33.770,-84.390],[33.820,-84.430],[33.880,-84.465],[33.940,-84.520],[34.000,-84.580],[34.080,-84.650],[34.170,-84.790],[34.290,-84.900],[34.510,-84.940],[34.770,-84.970],[35.045,-85.309]],
  'I-75 S': [[33.770,-84.390],[33.700,-84.395],[33.620,-84.370],[33.565,-84.345],[33.500,-84.280],[33.440,-84.180],[33.280,-84.050],[33.080,-83.870],[32.900,-83.700],[32.841,-83.632]],
  'I-20 W': [[33.755,-84.390],[33.755,-84.440],[33.755,-84.520],[33.745,-84.620],[33.755,-84.780],[33.700,-85.180],[33.660,-85.832]],
  'I-20 E': [[33.755,-84.390],[33.745,-84.320],[33.710,-84.230],[33.700,-84.100],[33.690,-83.990],[33.650,-83.700],[33.560,-83.380]],
  'GA-400': [[33.850,-84.365],[33.920,-84.360],[33.980,-84.340],[34.060,-84.300],[34.130,-84.250],[34.230,-84.150]],
  'I-985': [[34.000,-84.110],[34.100,-84.010],[34.230,-83.880],[34.298,-83.824]],
  'US-441': [[33.860,-83.700],[33.958,-83.376],[34.200,-83.300]]
}

/** Interstate shields: [label, lat, lng]. */
export const HIGHWAY_LABELS: [string, number, number][] = [
  ['I-285', 33.632, -84.395], ['I-285', 33.918, -84.400],
  ['I-85', 34.042, -84.075], ['I-85', 33.380, -84.800],
  ['I-75', 34.290, -84.900], ['I-75', 33.280, -84.050],
  ['I-20', 33.700, -85.180], ['I-20', 33.650, -83.700],
  ['GA-400', 34.130, -84.250]
]

/** Reference towns. The metro ones orient you; the outer ones bound the radius. */
export const CITY_LABELS: [string, number, number][] = [
  ['Downtown Atlanta', 33.770, -84.390],
  ['Marietta', 33.953, -84.550],
  ['Alpharetta', 34.075, -84.294],
  ['Lawrenceville', 33.956, -84.013],
  ['McDonough', 33.447, -84.147],
  ['Douglasville', 33.752, -84.747],
  ['Decatur', 33.792, -84.288],
  ['Norcross', 33.941, -84.211],
  ['Newnan', 33.381, -84.800],
  ['Cartersville', 34.165, -84.800],
  ['Carrollton', 33.580, -85.077],
  ['Griffin', 33.247, -84.264],
  ['Milledgeville', 33.080, -83.232],
  ['Auburn, AL', 32.606, -85.481]
]

export const AIRPORT: [string, number, number] = ['✈ Hartsfield-Jackson', 33.640, -84.427]
