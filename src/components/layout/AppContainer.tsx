import React, {ReactNode} from 'react';
import {View, StyleSheet} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme/ThemeContext';


interface AppContainerProps {
    children: ReactNode;
}

export function AppContainer({children}: AppContainerProps) {
    const insets = useSafeAreaInsets();
    const {theme} = useTheme();

    return (
        <View style={[styles.container, 
            {
                paddingTop: insets.top,
                paddingBottom: insets.bottom,
                paddingLeft: insets.left,
                paddingRight: insets.right,
                backgroundColor: theme.colors.background
            }
        ]}>
            {children}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    }
})