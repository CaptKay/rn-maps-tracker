import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { ThemeProvider } from "./src/theme/ThemeContext";
import ThemeStatusBar from "./src/components/ui/ThemeStatusBar";

import { PreferencesProvider } from "./src/context/PreferencesContext";
import { AuthProvider } from "./src/context/AuthContext";
import { TripProvider } from "./src/context/TripContext";

import { AppShell } from "./src/lib/AppShell";



export default function App() {

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ThemeProvider>
          <PreferencesProvider>
            <AuthProvider>
              <TripProvider>
                <ThemeStatusBar />
                <AppShell />
              </TripProvider>
            </AuthProvider>
          </PreferencesProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
