// src/screens/HistoryScreen.tsx
import React, { useMemo } from "react";
import { View, Text, StyleSheet, FlatList, Pressable } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/RootNavigator";
import { AppContainer } from "../components/layout/AppContainer";
import { useTheme } from "../theme/ThemeContext";
import { PrimaryButton } from "../components/ui/PrimaryButton";
import { ROUTES } from "../constants/routes";
import { usePreferences } from "../context/PreferencesContext";
import { useTrips } from "../context/TripContext";
import { NewTripForm } from "../components/trips/NewTripForm";
import { Trip } from "../types/trip";

type Props = NativeStackScreenProps<RootStackParamList, "History">;

export default function HistoryScreen({ route, navigation }: Props) {
  const { theme } = useTheme();
  const { preferences } = usePreferences();
  const { trips } = useTrips();

  const filter = route.params?.filter ?? preferences.defaultHistoryFilter;

  // Simple date-based grouping:
  const filteredTrips = useMemo(() => {
    if (filter === "all") return trips;

    const now = new Date();
    const oneDayMs = 24 * 60 * 60 * 1000;
    const sevenDaysMs = 7 * oneDayMs;

    return trips.filter((trip) => {
      const started = new Date(trip.startedAt);
      const diff = now.getTime() - started.getTime();

      if (filter === "today") {
        return diff < oneDayMs;
      }

      if (filter === "week") {
        return diff < sevenDaysMs;
      }

      return true;
    });
  }, [filter, trips]);

  return (
    <AppContainer>
      <FlatList
        data={filteredTrips}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[
          styles.listContent,
          filteredTrips.length === 0 && styles.listEmptyContent,
        ]}
        ListHeaderComponent={
          <View>
            <Text style={[styles.title, { color: theme.colors.text }]}>
              History ({filter})
            </Text>

            {/* New trip form (already has KeyboardAvoidingView inside) */}
            <NewTripForm />

            {filteredTrips.length === 0 && (
              <Text
                style={[styles.emptyText, { color: theme.colors.text }]}
              >
                No trips yet. Add a trip above or start tracking to see
                your history here.
              </Text>
            )}
          </View>
        }

        renderItem={({ item }) => (
          <Pressable
            onPress={() =>
              navigation.navigate(ROUTES.TRIP_DETAILS, { tripId: item.id })
            }
          >
            <View
              style={[
                styles.card,
                { backgroundColor: theme.colors.card },
              ]}
            >
              <Text
                style={[styles.cardTitle, { color: theme.colors.text }]}
              >
                {item.title}
              </Text>
              <Text style={{ color: theme.colors.text, fontSize: 12 }}>
                Started:{" "}
                {new Date(item.startedAt).toLocaleString(undefined, {
                  day: "2-digit",
                  month: "short",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </Text>
              {item.distanceKm != null && (
                <Text style={{ color: theme.colors.text, marginTop: 4 }}>
                  {item.distanceKm.toFixed(1)} km
                </Text>
              )}
              {item.notes && (
                <Text
                  style={{
                    color: theme.colors.text,
                    fontSize: 12,
                    marginTop: 4,
                  }}
                >
                  {item.notes}
                </Text>
              )}
            </View>
          </Pressable>
        )}


        ListFooterComponent={
          <View style={styles.footer}>
            <View style={styles.buttonRow}>
              <PrimaryButton
                label="Today"
                onPress={() => navigation.setParams({ filter: "today" })}
                style={styles.button}
              />
              <PrimaryButton
                label="This week"
                onPress={() => navigation.setParams({ filter: "week" })}
                style={styles.button}
              />
              <PrimaryButton
                label="All"
                onPress={() => navigation.setParams({ filter: "all" })}
                style={styles.button}
              />
            </View>

            <PrimaryButton
              label="Back to Map"
              onPress={() => navigation.navigate(ROUTES.MAP)}
              style={{ marginTop: 16 }}
            />
          </View>
        }
      />
    </AppContainer>
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 24,
  },
  listEmptyContent: {
    flexGrow: 1,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 16,
  },
  listContainer: {
    paddingBottom: 16,
  },
  card: {
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  footer: {
    marginTop: 16,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
  },
  button: {
    flex: 1,
    marginRight: 8,
  },
  emptyText: {
    marginBottom: 16,
    fontSize: 14,
  },
});
