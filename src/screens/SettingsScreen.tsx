// src/screens/SettingsScreen.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Switch,
  Pressable,
  TextInput,
  Alert,
} from "react-native";
import { useTheme } from "../theme/ThemeContext";
import {
  usePreferences,
  HistoryFilter,
} from "../context/PreferencesContext";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ProfileFormValues,
  profileSchema,
} from "../lib/validation/profileSchame";
import { PrimaryButton } from "../components/ui/PrimaryButton";
import { useAuth } from "../context/AuthContext";
import { useTrips } from "../context/TripContext";

export function SettingsScreen() {
  const { theme, mode, setMode } = useTheme();
  const {
    preferences,
    setDefaultHistoryFilter,
    setShowAnimatedSplashOnLaunch,
  } = usePreferences();
  const { user, logout } = useAuth();
  const { clearAllTrips } = useTrips();

  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  const filters: { value: HistoryFilter; label: string }[] = [
    { value: "today", label: "Today" },
    { value: "week", label: "This week" },
    { value: "all", label: "All" },
  ];

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: "",
      email: "",
      distanceGoalKm: "",
    },
  });

  const onSubmit = async (data: ProfileFormValues) => {
    setSaveMessage(null);

    // Simulate a network call
    await new Promise((resolve) => setTimeout(resolve, 800));

    console.log("Profile saved:", data);
    setSaveMessage("Profile saved successfully.");
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.colors.background },
      ]}
    >
      {/* Profile section (new form) */}
      <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
        Profile
      </Text>

      {/* Full name */}
      <View style={styles.fieldGroup}>
        <Text style={[styles.label, { color: theme.colors.text }]}>
          Full name
        </Text>
        <Controller
          control={control}
          name="fullName"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={[
                styles.input,
                {
                  borderColor: errors.fullName ? "#ef4444" : "#555555",
                  color: theme.colors.text,
                },
              ]}
              placeholder="e.g. Kingsley Kanu"
              placeholderTextColor="#9ca3af"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
            />
          )}
        />
        {errors.fullName && (
          <Text style={[styles.errorText, { color: "#ef4444" }]}>
            {errors.fullName.message}
          </Text>
        )}
      </View>

      {/* Email */}
      <View style={styles.fieldGroup}>
        <Text style={[styles.label, { color: theme.colors.text }]}>
          Email
        </Text>
        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={[
                styles.input,
                {
                  borderColor: errors.email ? "#ef4444" : "#555555",
                  color: theme.colors.text,
                },
              ]}
              placeholder="you@example.com"
              placeholderTextColor="#9ca3af"
              keyboardType="email-address"
              autoCapitalize="none"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
            />
          )}
        />
        {errors.email && (
          <Text style={[styles.errorText, { color: "#ef4444" }]}>
            {errors.email.message}
          </Text>
        )}
      </View>

      {/* Distance goal */}
      <View style={styles.fieldGroup}>
        <Text style={[styles.label, { color: theme.colors.text }]}>
          Daily distance goal (km)
        </Text>
        <Controller
          control={control}
          name="distanceGoalKm"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={[
                styles.input,
                {
                  borderColor: errors.distanceGoalKm
                    ? "#ef4444"
                    : "#555555",
                  color: theme.colors.text,
                },
              ]}
              placeholder="Optional e.g. 5"
              placeholderTextColor="#9ca3af"
              keyboardType="numeric"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value ?? ""}
            />
          )}
        />
        {errors.distanceGoalKm && (
          <Text style={[styles.errorText, { color: "#ef4444" }]}>
            {errors.distanceGoalKm.message}
          </Text>
        )}
      </View>

      <View style={styles.saveButtonWrapper}>
        <PrimaryButton
          label={isSubmitting ? "Saving..." : "Save profile"}
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting}
        />
        {saveMessage && (
          <Text
            style={[styles.saveMessage, { color: theme.colors.text }]}
          >
            {saveMessage}
          </Text>
        )}
      </View>

      {/* Account section */}
      <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
        Account
      </Text>

      <View style={styles.fieldGroup}>
        <Text style={[styles.label, { color: theme.colors.text }]}>
          Signed in as
        </Text>
        <Text style={{ color: theme.colors.text, marginBottom: 8 }}>
          {user?.email ?? "Unknown user"}
        </Text>

        <PrimaryButton label="Sign out" onPress={logout} />
      </View>

      {/* Appearance section */}
      <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
        Appearance
      </Text>

      <View style={styles.row}>
        <Text style={[styles.label, { color: theme.colors.text }]}>
          Dark mode
        </Text>
        <Switch
          value={mode === "dark"}
          onValueChange={(value) => setMode(value ? "dark" : "light")}
        />
      </View>

      {/* History section */}
      <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
        History
      </Text>

      <Text style={[styles.label, { color: theme.colors.text }]}>
        Default filter
      </Text>

      <View className="" style={styles.filterRow}>
        {filters.map((f) => {
          const isActive =
            preferences.defaultHistoryFilter === f.value;

          return (
            <Pressable
              key={f.value}
              onPress={() => setDefaultHistoryFilter(f.value)}
              style={[
                styles.filterChip,
                {
                  borderColor: theme.colors.primary,
                  backgroundColor: isActive
                    ? theme.colors.primary
                    : "transparent",
                },
              ]}
            >
              <Text
                style={{
                  color: isActive
                    ? theme.colors.buttonText
                    : theme.colors.text,
                }}
              >
                {f.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Startup section */}
      <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
        Startup
      </Text>

      <View style={styles.row}>
        <Text style={[styles.label, { color: theme.colors.text }]}>
          Show animated splash on launch
        </Text>
        <Switch
          value={preferences.showAnimatedSplashOnLaunch}
          onValueChange={setShowAnimatedSplashOnLaunch}
        />
      </View>

      {/* Data section – clear all trips */}
      <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
        Data
      </Text>

      <View style={styles.fieldGroup}>
        <PrimaryButton
          label="Clear all trips (local)"
          onPress={() =>
            Alert.alert(
              "Clear trips",
              "This will delete all locally saved trips on this device. Continue?",
              [
                { text: "Cancel", style: "cancel" },
                {
                  text: "Clear",
                  style: "destructive",
                  onPress: clearAllTrips,
                },
              ]
            )
          }
        />
        <Text
          style={[
            styles.saveMessage,
            { color: theme.colors.text, marginTop: 4 },
          ]}
        >
          This only affects local data on this device.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginTop: 24,
    marginBottom: 8,
  },
  fieldGroup: {
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
  },
  errorText: {
    marginTop: 4,
    fontSize: 12,
  },
  saveButtonWrapper: {
    marginTop: 8,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 8,
  },
  filterRow: {
    flexDirection: "row",
    columnGap: 8,
    marginTop: 8,
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
  },
  saveMessage: {
    marginTop: 8,
    fontSize: 12,
  },
});
