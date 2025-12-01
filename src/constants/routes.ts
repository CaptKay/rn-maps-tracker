export const ROUTES = {
    MAP: 'Map',
    SETTINGS: 'Settings',
    HISTORY: "History",
    TRIP_DETAILS: "TripDetails",
} as const

export type RouteName = (typeof ROUTES)[keyof typeof ROUTES]