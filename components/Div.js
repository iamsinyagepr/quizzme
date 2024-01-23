import { View } from "react-native";

export default function Div({ children, ...styles }) {
    return (
        <View style={{ ...styles }}>
            {children}
        </View>
    )
}