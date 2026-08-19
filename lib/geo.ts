/** Great-circle distance in statute miles. */
export function milesBetween(a: [number, number], b: [number, number]): number {
  const R = 3958.8
  const toRad = (d: number) => (d * Math.PI) / 180
  const dLat = toRad(b[0] - a[0])
  const dLng = toRad(b[1] - a[1])
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a[0])) * Math.cos(toRad(b[0])) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}

/** "62 mi" — distances are computed, never hand-typed, so they cannot drift. */
export const milesLabel = (from: [number, number], to: [number, number]) =>
  `${Math.round(milesBetween(from, to))} mi`
