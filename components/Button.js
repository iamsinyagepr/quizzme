import { TouchableOpacity } from "react-native";
import P from "./Text";

export default function Button({ children, icon, onPress, theme }) {

    return (
        <TouchableOpacity 
            onPress={onPress}
            style={{
                marginVertical: 7,
                justifyContent: "center",
                alignItems: 'center',
                flexDirection: "row",
                backgroundColor: theme?.black,
                borderRadius: 15,
                paddingVertical: 13
            }}
        >
            <P color={theme.white} fontSize={15} >{children}</P>
        </TouchableOpacity>
    )
}