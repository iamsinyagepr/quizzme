import { View } from "react-native";

export const Card = ({ children, theme, ...styles }) => {
    return (
        <View style={{
            shadowColor: "#00000005",
            elevation: 0,
            backgroundColor: theme.card,
            borderRadius: 20,
            ...styles
        }} >
            {children}
        </View>
    )
}