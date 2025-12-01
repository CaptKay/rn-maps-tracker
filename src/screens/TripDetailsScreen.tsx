// src/screens/TripDetailsScreen.tsx
import React, { useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import MapView, { Marker, Polyline, Region } from "react-native-maps";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/RootNavigator";
import { useTheme } from "../theme/ThemeContext";
import { useTrips } from "../context/TripContext";
import { ROUTES } from "../constants/routes";

type Props = NativeStackScreenProps<RootStackParamList, typeof ROUTES.TRIP_DETAILS>;

export function TripDetailsScreen({ route }: Props) {
  const { theme } = useTheme();
  const { trips } = useTrips();
  const { tripId } = route.params;

  const trip = useMemo(
    () => trips.find((t) => t.id === tripId),
    [trips, tripId]
  );

  if (!trip) {
    return (
      <View
        style={[
          styles.center,
          { backgroundColor: theme.colors.background },
        ]}
      >
        <Text style={{ color: theme.colors.text }}>
          Trip not found.
        </Text>
      </View>
    );
  }

  const hasRoute = trip.routePoints && trip.routePoints.length > 1;

  const initialRegion: Region | undefined = hasRoute
    ? {
        latitude: trip.routePoints![0].latitude,
        longitude: trip.routePoints![0].longitude,
        latitudeDelta: 0.02,
        longitudeDelta: 0.02,
      }
    : trip.startLat != null && trip.startLng != null
    ? {
        latitude: trip.startLat,
        longitude: trip.startLng,
        latitudeDelta: 0.02,
        longitudeDelta: 0.02,
      }
    : undefined;

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.colors.background },
      ]}
    >
      {/* Top summary */}
      <View style={styles.summary}>
        <Text style={[styles.title, { color: theme.colors.text }]}>
          {trip.title}
        </Text>

        <Text style={{ color: theme.colors.text, fontSize: 13 }}>
          Started:{" "}
          {new Date(trip.startedAt).toLocaleString(undefined, {
            day: "2-digit",
            month: "short",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </Text>

        {trip.endedAt && (
          <Text style={{ color: theme.colors.text, fontSize: 13 }}>
            Ended:{" "}
            {new Date(trip.endedAt).toLocaleString(undefined, {
              day: "2-digit",
              month: "short",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </Text>
        )}

        {trip.distanceKm != null && (
          <Text
            style={{
              color: theme.colors.text,
              fontSize: 14,
              marginTop: 4,
            }}
          >
            Distance: {trip.distanceKm.toFixed(1)} km
          </Text>
        )}

        {trip.notes && (
          <Text
            style={{
              color: theme.colors.text,
              fontSize: 13,
              marginTop: 8,
            }}
          >
            {trip.notes}
          </Text>
        )}
      </View>

      {/* Map preview */}
      <View style={styles.mapWrapper}>
        {initialRegion ? (
          <MapView
            style={styles.map}
            initialRegion={initialRegion}
          >
            {/* Route polyline if available */}
            {hasRoute && (
              <Polyline
                coordinates={trip.routePoints!}
                strokeColor="#22c55e"
                strokeWidth={4}
              />
            )}

            {/* Start marker */}
            {initialRegion && (
              <Marker
                coordinate={{
                  latitude: initialRegion.latitude,
                  longitude: initialRegion.longitude,
                }}
                title="Start"
              />
            )}
          </MapView>
        ) : (
          <View style={[styles.center, styles.mapPlaceholder]}>
            <Text style={{ color: theme.colors.text, fontSize: 13 }}>
              No route data available for this trip.
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
  },
  summary: {
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 4,
  },
  mapWrapper: {
    flex: 1,
    borderRadius: 12,
    overflow: "hidden",
    marginTop: 8,
  },
  map: {
    flex: 1,
  },
  mapPlaceholder: {
    flex: 1,
    borderRadius: 12,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
