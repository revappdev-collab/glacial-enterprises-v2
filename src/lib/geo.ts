export type LatLng = { lat: number; lng: number };

/** Oxnard fallback if GPS is denied or unavailable. */
export const DEFAULT_USER: LatLng = { lat: 34.1975, lng: -119.1771 };

export function haversineMiles(a: LatLng, b: LatLng) {
  const toRad = (n: number) => (n * Math.PI) / 180;
  const R = 3958.8;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(s)));
}

export function watchUserLocation(onFix: (point: LatLng, fromGps: boolean) => void) {
  if (typeof navigator === "undefined" || !navigator.geolocation) {
    onFix(DEFAULT_USER, false);
    return () => undefined;
  }

  const id = navigator.geolocation.watchPosition(
    (pos) => onFix({ lat: pos.coords.latitude, lng: pos.coords.longitude }, true),
    () => onFix(DEFAULT_USER, false),
    { enableHighAccuracy: true, timeout: 8000, maximumAge: 15000 },
  );

  navigator.geolocation.getCurrentPosition(
    (pos) => onFix({ lat: pos.coords.latitude, lng: pos.coords.longitude }, true),
    () => onFix(DEFAULT_USER, false),
    { enableHighAccuracy: true, timeout: 8000 },
  );

  return () => navigator.geolocation.clearWatch(id);
}

export async function fetchDrivingRoute(from: LatLng, to: LatLng): Promise<LatLng[]> {
  const url = `https://router.project-osrm.org/route/v1/driving/${from.lng},${from.lat};${to.lng},${to.lat}?overview=full&geometries=geojson`;
  const res = await fetch(url);
  if (!res.ok) return [from, to];
  const data = (await res.json()) as {
    routes?: { geometry?: { coordinates?: [number, number][] } }[];
  };
  const coords = data.routes?.[0]?.geometry?.coordinates;
  if (!coords?.length) return [from, to];
  return coords.map(([lng, lat]) => ({ lat, lng }));
}
