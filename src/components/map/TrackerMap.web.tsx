// src/components/map/TrackerMap.web.tsx
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "../../theme/ThemeContext";

export function TrackerMap() {
    const { theme } = useTheme();

    return (
        <View
            style={[
                styles.container,
                { backgroundColor: theme.colors.card },
            ]}
        >
            <Text style={[styles.text, { color: theme.colors.text }]}>
                Maps are currently not supported on web.
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 12,
        padding: 20,
    },
    text: {
        fontSize: 16,
        textAlign: "center",
    },
});
