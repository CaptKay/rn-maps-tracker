// src/components/trips/NewTripForm.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  tripSchema,
  TripFormValues,
} from "../../lib/validation/tripSchema";
import { useTheme } from "../../theme/ThemeContext";
import { PrimaryButton } from "../ui/PrimaryButton";
import { useTrips } from "../../context/TripContext";

export function NewTripForm() {
  const { theme } = useTheme();
  const { addTrip } = useTrips();
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<TripFormValues>({
    resolver: zodResolver(tripSchema),
    defaultValues: {
      title: "",
      distanceKm: "",
      notes: "",
    },
  });

  const onSubmit = async (values: TripFormValues) => {
    setSaveMessage(null);

    // Convert distanceKm string to number or undefined
    let distanceNumber: number | undefined = undefined;
    if (values.distanceKm && values.distanceKm.trim() !== "") {
      const parsed = parseFloat(values.distanceKm);
      if (!isNaN(parsed)) {
        distanceNumber = parsed;
      }
    }

    const now = new Date();

    addTrip({
      title: values.title.trim(),
      startedAt: now.toISOString(),
      distanceKm: distanceNumber,
      notes: values.notes?.trim() || undefined,
    });

    reset();
    setSaveMessage("Trip added.");
    Keyboard.dismiss();
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View style={styles.container}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Add new trip
          </Text>

          {/* Title */}
          <View style={styles.fieldGroup}>
            <Text style={[styles.label, { color: theme.colors.text }]}>
              Title
            </Text>
            <Controller
              control={control}
              name="title"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[
                    styles.input,
                    {
                      borderColor: errors.title ? "#ef4444" : "#555555",
                      color: theme.colors.text,
                    },
                  ]}
                  placeholder="e.g. Morning run"
                  placeholderTextColor="#9ca3af"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  returnKeyType="next"
                />
              )}
            />
            {errors.title && (
              <Text style={[styles.errorText, { color: "#ef4444" }]}>
                {errors.title.message}
              </Text>
            )}
          </View>

          {/* Distance */}
          <View style={styles.fieldGroup}>
            <Text style={[styles.label, { color: theme.colors.text }]}>
              Distance (km)
            </Text>
            <Controller
              control={control}
              name="distanceKm"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[
                    styles.input,
                    {
                      borderColor: errors.distanceKm ? "#ef4444" : "#555555",
                      color: theme.colors.text,
                    },
                  ]}
                  placeholder="Optional e.g. 5.2"
                  placeholderTextColor="#9ca3af"
                  keyboardType="numeric"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value ?? ""}
                  returnKeyType="next"
                />
              )}
            />
            {errors.distanceKm && (
              <Text style={[styles.errorText, { color: "#ef4444" }]}>
                {errors.distanceKm.message}
              </Text>
            )}
          </View>

          {/* Notes */}
          <View style={styles.fieldGroup}>
            <Text style={[styles.label, { color: theme.colors.text }]}>
              Notes
            </Text>
            <Controller
              control={control}
              name="notes"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[
                    styles.input,
                    styles.notesInput,
                    {
                      borderColor: errors.notes ? "#ef4444" : "#555555",
                      color: theme.colors.text,
                    },
                  ]}
                  placeholder="Optional notes (max 200 characters)"
                  placeholderTextColor="#9ca3af"
                  multiline
                  numberOfLines={3}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value ?? ""}
                  returnKeyType="done"
                />
              )}
            />
            {errors.notes && (
              <Text style={[styles.errorText, { color: "#ef4444" }]}>
                {errors.notes.message}
              </Text>
            )}
          </View>

          <PrimaryButton
            label={isSubmitting ? "Saving..." : "Save trip"}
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
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 8,
  },
  fieldGroup: {
    marginBottom: 10,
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
  notesInput: {
    minHeight: 72,
    textAlignVertical: "top",
  },
  errorText: {
    marginTop: 4,
    fontSize: 12,
  },
  saveMessage: {
    marginTop: 8,
    fontSize: 12,
  },
});
