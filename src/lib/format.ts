const kmFormat = new Intl.NumberFormat("cs-CZ", { maximumFractionDigits: 1 });

/** "200 m od tebe" under a kilometre, otherwise "3 km od tebe". */
export function formatDistance(distanceKm: number): string {
  if (distanceKm < 1) {
    return `${Math.round(distanceKm * 1000)} m od tebe`;
  }
  return `${kmFormat.format(distanceKm)} km od tebe`;
}

/** "1 shodu", "3 shody", "5 shod" (accusative, as in "odnášíš si …"). */
export function formatMatchCount(count: number): string {
  if (count === 1) return "1 shodu";
  if (count >= 2 && count <= 4) return `${count} shody`;
  return `${count} shod`;
}
