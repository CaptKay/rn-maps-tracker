import { Image, StyleSheet, Text, View } from "react-native"
import { AppContainer } from "../components/layout/AppContainer"
import { PrimaryButton } from "../components/ui/PrimaryButton"
import { useTheme } from "../theme/ThemeContext"


type OnBoardingScreenProps = {
    onDone: () => void
}

export function OnboardingScreen({ onDone }: OnBoardingScreenProps) {

    const { theme } = useTheme()



    return (
        <AppContainer>
            <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
                <View style={styles.topSection}>
                    <View style={styles.imageWrapper}>
                        <Image source={require("../../assets/map-tracker-splash.png")} style={styles.image} resizeMode="contain" />
                    </View>
                    <Text style={[styles.title, { color: theme.colors.text }]}>
                        Track your movements easily
                    </Text>

                    <Text style={[styles.subtitle, { color: theme.colors.text }]}>
                        Map your routes, see your history, and stay in control of your daily movements — all in one place.
                    </Text>
                </View>
                <View style={styles.bottomSection}>
                    <Text style={[styles.helperText, { color: theme.colors.text }]}>
                        You can switch themes and view tracking history anytime from the tabs below once you get started.
                    </Text>

                    <PrimaryButton label="Get started" onPress={onDone} />

                    <Text style={[styles.noteText, { color: theme.colors.text }]}>
                        We&apos;ll ask for location permission later only when you start tracking.
                    </Text>
                </View>
            </View>
        </AppContainer>
    )
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 32,
        paddingBottom: 24,
        justifyContent: "space-between",
    },
    topSection: {
        flex: 1,
        justifyContent: "center",
    },
    imageWrapper: {
        alignItems: "center",
        marginBottom: 24,
    },
    image: {
        width: 120,
        height: 120,
    },
    title: {
        fontSize: 24,
        fontWeight: "800",
        textAlign: "center",
        marginBottom: 12,
    },
    subtitle: {
        fontSize: 16,
        textAlign: "center",
        lineHeight: 22,
    },
    bottomSection: {
        marginTop: 16,
    },
    helperText: {
        fontSize: 14,
        textAlign: "center",
        marginBottom: 16,
    },
    noteText: {
        fontSize: 12,
        textAlign: "center",
        marginTop: 12,
        opacity: 0.8,
    },
});