import { LatLng } from "./location";

// src/types/trip.ts
export type Trip = {
  id: string;
  title: string;
  startedAt: string; // ISO string for now
  endedAt?: string;  // optional for ongoing trips
  distanceKm?: number;
  notes?: string;
  startLat?: number;
  startLng?: number;
  routePoints?: LatLng[];
};
