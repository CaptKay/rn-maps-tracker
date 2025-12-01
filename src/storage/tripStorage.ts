// src/storage/tripStorage.ts
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Trip } from "../types/trip";

const TRIPS_KEY = "@rnMapsTracker/trips";

export async function loadTrips(): Promise<Trip[] | null> {
  try {
    const raw = await AsyncStorage.getItem(TRIPS_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as Trip[];
    // Basic sanity check
    if (!Array.isArray(parsed)) return null;
    return parsed;
  } catch (error) {
    console.warn("Failed to load trips from storage", error);
    return null;
  }
}

export async function saveTrips(trips: Trip[]): Promise<void> {
  try {
    const raw = JSON.stringify(trips);
    await AsyncStorage.setItem(TRIPS_KEY, raw);
  } catch (error) {
    console.warn("Failed to save trips to storage", error);
  }
}

export async function clearTrips(): Promise<void> {
  try {
    await AsyncStorage.removeItem(TRIPS_KEY);
  } catch (error) {
    console.warn("Failed to clear trips from storage", error);
  }
}
