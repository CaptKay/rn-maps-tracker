# RN Maps Tracker (React Native + Expo)

A small learning project built with **React Native + Expo + TypeScript** to practice:

- Maps and location tracking
- Route drawing (polylines)
- Basic auth / onboarding
- Local persistence with AsyncStorage
- Forms with React Hook Form + Zod
- Theming (light/dark) and reusable UI components

This is **not** a production app. It’s a structured tutorial project to explore modern React Native patterns end-to-end.

---

## ✨ Features

**Maps & Tracking**

- Map screen with current user location
- Start / stop foreground location tracking (Expo Location)
- Route drawn as a polyline while tracking
- When you stop tracking, the session is saved as a **Trip**:
  - Start/end time
  - Approximate distance (km)
  - Starting coordinate for map markers
  - Full route points for trip details
- Dev-only “simulate movement” helper to test tracking without going outside

**Trips & History**

- `TripContext` to manage trips across the app
- History screen with:
  - List of all trips (manual + tracked)
  - Filters: **Today**, **This week**, **All**
  - Inline “New Trip” form (React Hook Form + Zod)
- Trip details screen:
  - Title, distance, start/end timestamps, notes
  - Mini map preview with route polyline (if available)

**Theming & Layout**

- Light/dark theme toggle (via `ThemeContext`)
- Centralized theme tokens (colors, background, card, button text)
- Shared layout wrapper (`AppContainer`) for consistent padding and safe areas
- Simple primary button component reused across screens

**Onboarding & Auth (Tutorial-Level)**

- Animated splash / onboarding screen
- “Show animated splash on launch” preference (stored in AsyncStorage)
- Fake auth context with:
  - Sign-in / Sign-out
  - Displays the logged-in email in Settings
- Profile form in Settings (full name, email, daily distance goal) with validation

**Persistence**

- Trips stored in **AsyncStorage** and restored on app launch
- Preferences (history filter, splash toggle) stored in AsyncStorage

---

## 🛠 Tech Stack

- **React Native** (Expo, TypeScript)
- **Expo** (app bootstrap, dev tools)
- **React Navigation**
  - Native stack navigation
  - Bottom tabs
- **react-native-maps** for map & route rendering
- **expo-location** for foreground location tracking
- **AsyncStorage** for local persistence
- **React Hook Form** + **Zod** for forms & validation
- Context API for:
  - Theme
  - Trips
  - Preferences
  - Auth (tutorial stub)

---

## 📁 Project Structure (simplified)

```text
src/
  components/
    layout/
      AppContainer.tsx
    map/
      TrackerMap.tsx
    trips/
      NewTripForm.tsx
    ui/
      PrimaryButton.tsx
  context/
    AuthContext.tsx
    PreferencesContext.tsx
    TripContext.tsx
  navigation/
    RootNavigator.tsx
  screens/
    MapScreen.tsx
    HistoryScreen.tsx
    SettingsScreen.tsx
    TripDetailsScreen.tsx
    OnboardingScreen.tsx
    LoginScreen.tsx
  theme/
    ThemeContext.tsx
    theme.ts
  lib/
    AppShell.tsx
    location/
      distance.ts
  storage/
    preferencesStorage.ts
    tripStorage.ts
  types/
    location.ts
    trip.ts
  constants/
    routes.ts
