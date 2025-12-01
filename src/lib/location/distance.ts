// src/lib/location/distance.ts
import type { LatLng } from "../../types/location";

const EARTH_RADIUS_M = 6371e3; // meters

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

/**
 * Compute the total distance (in km) of a path of points.
 */
export function computePathDistanceKm(points: LatLng[]): number {
  if (points.length < 2) return 0;

  let totalMeters = 0;

  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];

    const φ1 = toRad(a.latitude);
    const φ2 = toRad(b.latitude);
    const Δφ = toRad(b.latitude - a.latitude);
    const Δλ = toRad(b.longitude - a.longitude);

    const hav =
      Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
      Math.cos(φ1) *
        Math.cos(φ2) *
        Math.sin(Δλ / 2) *
        Math.sin(Δλ / 2);

    const c = 2 * Math.atan2(Math.sqrt(hav), Math.sqrt(1 - hav));
    const d = EARTH_RADIUS_M * c;

    totalMeters += d;
  }

  return totalMeters / 1000; // km
}
