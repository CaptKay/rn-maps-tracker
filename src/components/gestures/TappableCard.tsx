// src/components/gestures/TappableCard.tsx
import React, { ReactNode } from "react";
import { Pressable, StyleSheet, ViewStyle, View } from "react-native";
import { useTheme } from "../../theme/ThemeContext";

interface TappableCardProps {
  children: ReactNode;
  onTap?: () => void;
  style?: ViewStyle;
}

export function TappableCard({ children, onTap, style }: TappableCardProps) {
  const { theme } = useTheme();

  return (
    <Pressable
      onPress={onTap}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: theme.colors.card,
          opacity: pressed ? 0.8 : 1,
        },
        style,
      ]}
    >
      <View>{children}</View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 16,
    marginVertical: 8,
  },
});
