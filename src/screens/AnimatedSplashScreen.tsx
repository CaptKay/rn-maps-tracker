import { useEffect, useRef } from "react";
import { useTheme } from "../theme/ThemeContext";
import { Animated, Image, StyleSheet, View } from "react-native";


type AnimatedSplashScreenProps = {
    onDone: () => void;
};


export function AnimatedSplashScreen({ onDone }: AnimatedSplashScreenProps) {
    const { theme } = useTheme();
    const opacity = useRef(new Animated.Value(0)).current;
    const scale = useRef(new Animated.Value(0.8)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(opacity, {
                toValue: 1,
                duration: 700,
                useNativeDriver: true
            }),
            Animated.spring(scale, {
                toValue: 1,
                friction: 0,
                useNativeDriver: true
            }),
        ]).start(() => {
            setTimeout(() => {
                Animated.timing(opacity, {
                    toValue: 0,
                    duration: 700,
                    useNativeDriver: true
                }).start(() => {
                    onDone();
                })
            }, 700)
        })
    }, [opacity, scale, onDone])


    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background ?? "#050816" }]}>
            <Animated.View style={{ opacity, transform: [{ scale }] }}>
                <Image source={require("../../assets/map-tracker-splash.png")} style={styles.image} resizeMode="contain" />
            </Animated.View>
        </View>
    )


}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    image: {
        width: 220,
        height: 220,
    },
});