import { Text } from "react-native";

export default function P({ children, title, sml, center, numberOfLines, theme, ...styles }) {
    return <Text
        style={{
            fontSize: title ? 25 : sml ? 13 : 15,
            color: theme.text,
            textAlign: center ? "center" : "left",
            ...styles
        }}
        numberOfLines={numberOfLines}
    >{children}</Text>
}