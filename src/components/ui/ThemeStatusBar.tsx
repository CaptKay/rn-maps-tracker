
import { StatusBar } from 'expo-status-bar'
import React from 'react'
import { useTheme } from '../../theme/ThemeContext'

const ThemeStatusBar = () => {

    const { mode } = useTheme();

    const style: "light" | "dark" = mode === "dark" ? "light" : "dark";


    return (
        <StatusBar style={style} />
    )
}

export default ThemeStatusBar