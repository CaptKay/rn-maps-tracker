import AsyncStorage from "@react-native-async-storage/async-storage";


const HAS_SEEN_ONBOARDING_KEY = "onboarding:hasSeen";

export async function getHasSeenOnboarding(): Promise<boolean> {
    try {
        const value = await AsyncStorage.getItem(HAS_SEEN_ONBOARDING_KEY)

        if (value === null) {
            return false;
        }
        return value === "true";
    } catch (error) {
        console.warn("Error reading onboarding flag", error);
        return false;
    }


}

export async function setHasSeenOnBoarding(): Promise<void> {
    try {
        await AsyncStorage.setItem(HAS_SEEN_ONBOARDING_KEY, "true")
    } catch (error) {
        console.warn("Error saving onboarding flag", error);
    }
}