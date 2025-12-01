// src/components/map/TrackerMap.tsx
import React, { useMemo, useRef, useEffect } from "react";
import { View, StyleSheet } from "react-native";
import MapView, { Marker, Region, Polyline } from "react-native-maps";
import { useTheme } from "../../theme/ThemeContext";
import { useTrips } from "../../context/TripContext";
import { Trip } from "../../types/trip";
import { LatLng } from "../../types/location";

type TrackerMapProps = {
  userLocation: LatLng | null;
  trackingPath: LatLng[];
};

const FALLBACK_REGION: Region = {
  latitude: 52.3676, // Amsterdam fallback
  longitude: 4.9041,
  latitudeDelta: 0.05,
  longitudeDelta: 0.05,
};

export function TrackerMap({ userLocation, trackingPath }: TrackerMapProps) {
  const { theme } = useTheme();
  const { trips } = useTrips();
  const mapRef = useRef<MapView | null>(null);

  const tripsWithCoords: Trip[] = useMemo(
    () => trips.filter((t) => t.startLat != null && t.startLng != null),
    [trips]
  );

  const initialRegion: Region = useMemo(() => {
    if (tripsWithCoords.length > 0) {
      const first = tripsWithCoords[0];
      return {
        latitude: first.startLat as number,
        longitude: first.startLng as number,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      };
    }
    return FALLBACK_REGION;
  }, [tripsWithCoords]);

  // When userLocation changes, animate the map to that position
  useEffect(() => {
    if (userLocation && mapRef.current) {
      mapRef.current.animateToRegion(
        {
          latitude: userLocation.latitude,
          longitude: userLocation.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        },
        500
      );
    }
  }, [userLocation]);

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.colors.background },
      ]}
    >
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={initialRegion}
      >
        {/* Trip markers (saved trips with coordinates) */}
        {tripsWithCoords.map((trip) => (
          <Marker
            key={trip.id}
            coordinate={{
              latitude: trip.startLat as number,
              longitude: trip.startLng as number,
            }}
            title={trip.title}
            description={
              trip.distanceKm != null
                ? `${trip.distanceKm.toFixed(1)} km`
                : trip.notes ?? undefined
            }
          />
        ))}

        {/* Live tracking polyline */}
        {trackingPath.length > 1 && (
          <Polyline
            coordinates={trackingPath}
            strokeColor="#2563eb" // Tailwind-ish blue-600
            strokeWidth={4}
          />
        )}

        {/* Current user location marker */}
        {userLocation && (
          <Marker
            coordinate={userLocation}
            title="You are here"
            pinColor="blue"
          />
        )}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: "hidden",
    borderRadius: 12,
  },
  map: {
    flex: 1,
  },
});
