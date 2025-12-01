// src/context/PreferencesContext.tsx
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type HistoryFilter = "today" | "week" | "all";

type PreferencesState = {
  defaultHistoryFilter: HistoryFilter;
  showAnimatedSplashOnLaunch: boolean;
};

type PreferencesContextValue = {
  preferences: PreferencesState;
  setDefaultHistoryFilter: (filter: HistoryFilter) => void;
  setShowAnimatedSplashOnLaunch: (show: boolean) => void;
};

const PreferencesContext = createContext<PreferencesContextValue | undefined>(
  undefined
);

const DEFAULT_STATE: PreferencesState = {
  defaultHistoryFilter: "all",
  showAnimatedSplashOnLaunch: true,
};

const STORAGE_KEYS = {
  defaultHistoryFilter: "prefs:defaultHistoryFilter",
  showAnimatedSplashOnLaunch: "prefs:showAnimatedSplashOnLaunch",
};

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<PreferencesState>(DEFAULT_STATE);

  // Load saved prefs once on mount
  useEffect(() => {
    let isMounted = true;

    async function loadPreferences() {
      try {
        const [storedFilter, storedSplashFlag] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.defaultHistoryFilter),
          AsyncStorage.getItem(STORAGE_KEYS.showAnimatedSplashOnLaunch),
        ]);

        if (!isMounted) return;

        setPreferences((prev) => {
          let next: PreferencesState = { ...prev };

          if (
            storedFilter === "today" ||
            storedFilter === "week" ||
            storedFilter === "all"
          ) {
            next.defaultHistoryFilter = storedFilter;
          }

          if (storedSplashFlag === "true") {
            next.showAnimatedSplashOnLaunch = true;
          } else if (storedSplashFlag === "false") {
            next.showAnimatedSplashOnLaunch = false;
          }

          return next;
        });
      } catch (error) {
        console.warn("Error loading preferences", error);
      }
    }

    loadPreferences();

    return () => {
      isMounted = false;
    };
  }, []);

  const setDefaultHistoryFilter = (filter: HistoryFilter) => {
    setPreferences((prev) => ({ ...prev, defaultHistoryFilter: filter }));
    AsyncStorage.setItem(STORAGE_KEYS.defaultHistoryFilter, filter).catch(
      (error) => {
        console.warn("Error saving default history filter", error);
      }
    );
  };

  const setShowAnimatedSplashOnLaunch = (show: boolean) => {
    setPreferences((prev) => ({ ...prev, showAnimatedSplashOnLaunch: show }));
    AsyncStorage.setItem(
      STORAGE_KEYS.showAnimatedSplashOnLaunch,
      show ? "true" : "false"
    ).catch((error) => {
      console.warn("Error saving splash preference", error);
    });
  };

  return (
    <PreferencesContext.Provider
      value={{
        preferences,
        setDefaultHistoryFilter,
        setShowAnimatedSplashOnLaunch,
      }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error(
      "usePreferences must be used within a PreferencesProvider"
    );
  }
  return ctx;
}
