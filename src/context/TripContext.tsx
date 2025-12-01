// src/context/TripContext.tsx
import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";
import { Trip } from "../types/trip";
import type { LatLng } from "../types/location";
import { loadTrips, saveTrips } from "../storage/tripStorage";

type AddTripInput = {
  title: string;
  startedAt: string;
  endedAt?: string;
  distanceKm?: number;
  notes?: string;
  startLat?: number;
  startLng?: number;
  routePoints?: LatLng[];
};


type TripContextValue = {
  trips: Trip[];
  addTrip: (input: AddTripInput) => void;
  removeTrip: (id: string) => void;
  clearAllTrips: () => void;
  isTripsLoading: boolean;
};

const TripContext = createContext<TripContextValue | undefined>(undefined);

export function TripProvider({ children }: { children: ReactNode }) {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [isTripsLoading, setIsTripsLoading] = useState(true);

    // 🔹 Load trips from storage on first mount
  useEffect(() => {
    let isMounted = true;

    (async () => {
      const storedTrips = await loadTrips();
      if (isMounted && storedTrips) {
        setTrips(storedTrips);
      }
      if (isMounted) {
        setIsTripsLoading(false);
      }
    })();

    return () => {
      isMounted = false;
    };
  }, []);

    // 🔹 Save trips whenever they change
  useEffect(() => {
    // Avoid saving the initial empty state while still loading
    if (isTripsLoading) return;
    saveTrips (trips);
  }, [trips, isTripsLoading]);


  const addTrip = (input: AddTripInput) => {
    const newTrip: Trip = {
      id: `trip-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
      ...input,
    };
    setTrips((prev) => [newTrip, ...prev]); // newest first
  };

  const removeTrip = (id: string) => {
    setTrips((prev) => prev.filter((t) => t.id !== id));
  };

    const clearAllTrips = () => {
    setTrips([]);
  };


  return (
    <TripContext.Provider value={{ trips, addTrip, removeTrip, clearAllTrips, isTripsLoading }}>
      {children}
    </TripContext.Provider>
  );
}

export function useTrips(): TripContextValue {
  const ctx = useContext(TripContext);
  if (!ctx) {
    throw new Error("useTrips must be used within a TripProvider");
  }
  return ctx;
}
