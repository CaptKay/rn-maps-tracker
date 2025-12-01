import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import MapScreen from "../screens/MapScreen";
import { SettingsScreen } from "../screens/SettingsScreen";
import { ROUTES } from "../constants/routes";
import HistoryScreen from "../screens/HistoryScreen";
import { useTheme } from "../theme/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import { TripDetailsScreen } from "../screens/TripDetailsScreen";

export type RootStackParamList = {
  [ROUTES.MAP]: undefined;
  [ROUTES.SETTINGS]: undefined;
  [ROUTES.HISTORY]: { filter?: "today" | "week" | "all" } | undefined;
  [ROUTES.TRIP_DETAILS]: { tripId: string };
  MainTabs: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<RootStackParamList>();

function MainTabs() {
  const { theme } = useTheme();
  const unreadCount = 3;

  return (
    <Tab.Navigator
      initialRouteName={ROUTES.MAP}
      screenOptions={({ route }) => ({
        headerStyle: {
          backgroundColor: theme.colors.background,
        },
        headerTintColor: theme.colors.text,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.text,
        tabBarStyle: {
          backgroundColor: theme.colors.card,
          borderTopWidth: 0,
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === ROUTES.MAP) {
            iconName = focused ? "navigate" : "navigate-outline";
          } else if (route.name === ROUTES.HISTORY) {
            iconName = focused ? "list" : "list-outline";
          } else if (route.name === ROUTES.SETTINGS) {
            iconName = focused ? "settings" : "settings-outline";
          } else {
            iconName = "ellipse"; // fallback
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name={ROUTES.MAP}
        component={MapScreen}
        options={{ title: "Maps Tracker", tabBarLabel: "Live Map" }}
      />
      <Tab.Screen
        name={ROUTES.SETTINGS}
        component={SettingsScreen}
        options={{ title: "Settings", tabBarLabel: "Prefs" }}
      />
      <Tab.Screen
        name={ROUTES.HISTORY}
        component={HistoryScreen}
        options={{
          title: "History",
          tabBarLabel: "Activity",
          tabBarBadge: unreadCount > 0 ? unreadCount : undefined,
        }}
      />
    </Tab.Navigator>
  );
}

export function RootNavigator() {
  const { theme } = useTheme();

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: theme.colors.background,
          },
          headerTintColor: theme.colors.text,
        }}
      >
        <Stack.Screen
          name="MainTabs"
          component={MainTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name={ROUTES.TRIP_DETAILS}
          component={TripDetailsScreen}
          options={{ title: "Trip details" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
