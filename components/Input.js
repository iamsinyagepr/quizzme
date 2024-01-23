import { TextInput } from "react-native";
import Div from "./Div";
import P from "./Text";

export default function Input({ value, onChange, placeholder, label, theme, ...props }) {
    return (
        <Div>
            
            <TextInput
                value={value}
                onChangeText={onChange}
                placeholderTextColor={theme.placeholder}
                placeholder={placeholder}
                cursorColor={theme.active}
                
                style={{
                    backgroundColor: theme.card,
                    borderRadius: 15,
                    color: theme.inputColor,
                    paddingHorizontal: 25,
                    paddingVertical: 15,
                    marginVertical: 5, 
                    marginBottom: label ? 10 : 5,
                    minHeight: 50,
                    fontSize: 16,
                    outline: "none",
                }}
                { ...props }
            />
            {!!label && (
                <P 
                    fontSize={12}
                    color={theme.text}
                    position="absolute"
                    left={15}
                    top={0}
                    pointerEvents="none"
                >{label}</P>
            )}
        </Div>
    )
}