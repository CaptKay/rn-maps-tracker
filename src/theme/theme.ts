// src/theme/theme.ts
import { COLORS } from "../constants/colors";

export type ThemeMode = "light" | "dark";

export interface AppTheme {
  mode: ThemeMode;
  colors: {
    background: string;
    text: string;
    primary: string;
    card: string;
    buttonText: string;
  };
}

export const lightTheme: AppTheme = {
  mode: "light",
  colors: {
    background: COLORS.lightBackground,
    text: COLORS.lightText,
    primary: COLORS.primary,
    card: COLORS.cardLight,
    buttonText: '#FFFFFF',
  },
};

export const darkTheme: AppTheme = {
  mode: "dark",
  colors: {
    background: COLORS.darkBackground,
    text: COLORS.darkText,
    primary: COLORS.primary,
    card: COLORS.cardDark,
    buttonText: '#FFFFFF',
  },
};
