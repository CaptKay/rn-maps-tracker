// src/screens/MapScreen.tsx
import React, { useState, useRef, useEffect } from "react";
import {
  View,
  StyleSheet,
  Text,
  Platform,
  Alert,
} from "react-native";
import * as Location from "expo-location";
import { AppContainer } from "../components/layout/AppContainer";
import { useTheme } from "../theme/ThemeContext";
import { TrackerMap } from "../components/map/TrackerMap";
import { PrimaryButton } from "../components/ui/PrimaryButton";
import { LatLng } from "../types/location";
import { useTrips } from "../context/TripContext";
import { computePathDistanceKm } from "../lib/location/distance";

export default function MapScreen() {
  const { theme } = useTheme();
  const { addTrip } = useTrips();

  const [userLocation, setUserLocation] = useState<LatLng | null>(null);
  const [locError, setLocError] = useState<string | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [isTracking, setIsTracking] = useState(false);
  const [trackingPath, setTrackingPath] = useState<LatLng[]>([]);
  const [currentTrackStartedAt, setCurrentTrackStartedAt] = useState<
    string | null
  >(null);

  const watchRef = useRef<Location.LocationSubscription | null>(null);

  // ---------- One-shot "Locate me" ----------
  const handleLocateMe = async () => {
    if (Platform.OS === "web") {
      Alert.alert(
        "Not supported on web",
        "Location is only supported on a device/emulator for now."
      );
      return;
    }

    setIsLocating(true);
    setLocError(null);

    try {
      const { status } =
        await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        setLocError("Location permission was denied.");
        return;
      }

      const current = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const coords: LatLng = {
        latitude: current.coords.latitude,
        longitude: current.coords.longitude,
      };

      setUserLocation(coords);
    } catch (error: any) {
      console.warn("Error getting location", error);
      setLocError(
        error?.message ?? "Could not get your location. Try again."
      );
    } finally {
      setIsLocating(false);
    }
  };

  // ---------- Start continuous tracking ----------
  const handleStartTracking = async () => {
    if (Platform.OS === "web") {
      Alert.alert(
        "Not supported on web",
        "Tracking is only supported on a device/emulator for now."
      );
      return;
    }

    if (isTracking) return;

    setLocError(null);
    setTrackingPath([]);

    try {
      const { status } =
        await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        setLocError("Location permission was denied.");
        return;
      }

      // Mark the start time of this tracking session
      const startedAtIso = new Date().toISOString();
      setCurrentTrackStartedAt(startedAtIso);

      const subscription = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.Balanced,
          timeInterval: 3000, // ms between updates (approx)
          distanceInterval: 10, // meters between updates (approx)
        },
        (position) => {
          const point: LatLng = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          };

          // Update current location for the blue marker
          setUserLocation(point);

          // Append to in-memory path (used for polyline + trip saving)
          setTrackingPath((prev) => [...prev, point]);
        }
      );

      watchRef.current = subscription;
      setIsTracking(true);
    } catch (error: any) {
      console.warn("Error starting tracking", error);
      setLocError(
        error?.message ?? "Could not start tracking. Try again."
      );
    }
  };

  //Dev simulator Helper
  const handleSimulateMovement = () => {
    if (!isTracking) {
      Alert.alert(
        "Tracking not active",
        "Tap 'Start tracking' first, then simulate movement."
      );
      return;
    }

    // Use current location or fallback (Amsterdam-ish)
    const base: LatLng =
      userLocation ?? {
        latitude: 52.3676,
        longitude: 4.9041,
      };

    const deltaLat = (Math.random() - 0.5) * 0.001; // small random move
    const deltaLng = (Math.random() - 0.5) * 0.001;

    const next: LatLng = {
      latitude: base.latitude + deltaLat,
      longitude: base.longitude + deltaLng,
    };

    setUserLocation(next);
    setTrackingPath((prev) => [...prev, next]);
  };


  // ---------- Stop tracking & save Trip ----------
  const handleStopTracking = () => {
    if (watchRef.current) {
      watchRef.current.remove();
      watchRef.current = null;
    }
    setIsTracking(false);

    // Only save if we actually have a path and a start time
    if (trackingPath.length > 1 && currentTrackStartedAt) {
      const distanceKm = computePathDistanceKm(trackingPath);
      const startPoint = trackingPath[0];
      const endPoint = trackingPath[trackingPath.length - 1];

      addTrip({
        title: "Tracked trip",
        startedAt: currentTrackStartedAt,
        endedAt: new Date().toISOString(),
        distanceKm,
        startLat: startPoint.latitude,
        startLng: startPoint.longitude,
        notes: `Auto-saved from tracking (~${distanceKm.toFixed(
          1
        )} km)`,
        routePoints: trackingPath,
      });

      Alert.alert(
        "Trip saved",
        `Saved tracked trip (~${distanceKm.toFixed(1)} km) to history.`
      );
    }

    setCurrentTrackStartedAt(null);
    setTrackingPath([]);
  };

  // ---------- Cleanup on unmount ----------
  useEffect(() => {
    return () => {
      if (watchRef.current) {
        watchRef.current.remove();
        watchRef.current = null;
      }
    };
  }, []);

  return (
    <AppContainer>
      <View
        style={[
          styles.content,
          { backgroundColor: theme.colors.background },
        ]}
      >
        <View style={styles.headerRow}>
          <Text style={[styles.title, { color: theme.colors.text }]}>
            Map
          </Text>

          <PrimaryButton
            label={isLocating ? "Locating..." : "Locate me"}
            onPress={handleLocateMe}
            disabled={isLocating}
            style={styles.locateButton}
          />
        </View> 

        <View style={styles.trackingRow}>
          <PrimaryButton
            label={isTracking ? "Stop tracking" : "Start tracking"}
            onPress={isTracking ? handleStopTracking : handleStartTracking}
            style={styles.trackingButton}
          />
        </View>

        <View style={styles.trackingRow}>
          <PrimaryButton
            label="Simulate movement"
            onPress={handleSimulateMovement}
            style={styles.trackingButton}
          />
        </View>


        {locError && (
          <Text style={[styles.errorText, { color: "#ef4444" }]}>
            {locError}
          </Text>
        )}

        <View style={styles.mapWrapper}>
          <TrackerMap
            userLocation={userLocation}
            trackingPath={trackingPath}
          />
        </View>
      </View>
    </AppContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 16,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    flex: 1,
  },
  locateButton: {
    marginLeft: 8,
  },
  trackingRow: {
    marginTop: 4,
    marginBottom: 4,
  },
  trackingButton: {
    alignSelf: "flex-start",
  },
  mapWrapper: {
    flex: 1,
    borderRadius: 12,
    overflow: "hidden",
    marginTop: 8,
  },
  errorText: {
    fontSize: 12,
    marginTop: 4,
  },
});
