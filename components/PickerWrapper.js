import { Feather } from "@expo/vector-icons";
import { useState } from "react";
import { Modal, Pressable, ScrollView, TouchableOpacity } from "react-native";
import { Card } from "./Card";
import Div from "./Div";
import Page from "./Screen";
import P from "./Text";

export default function PickerWrapper({ label, value: active, placeholder, onValueChange, data, theme }) {

    const [show, setShow] = useState(false)

    const list = (
        <Div theme={theme} height={ theme.width > 599? theme.height - 100 : theme.height * 0.93}>
            <ScrollView>
                <Card width={theme.width * 0.92} paddingVertical={10} backgroundColor={theme.width > 599 ? "transparent" : theme.card} borderRadius={0} theme={theme}>
                    <Page activity theme={theme}>
                        {data.map(({ label, value }, i) => (
                            <TouchableOpacity onPress={() => {
                                setShow(false)
                                onValueChange(value)
                            }} key={value + "-" + i}>
                                <P numberOfLines={1} theme={theme} padding={15} fontSize={16} width={theme.width * 0.92} 
                                >
                                    {label}
                                </P>
                            </TouchableOpacity>
                        ))}
                    </Page>
                </Card>
            </ScrollView>
        </Div>
    ) 

    return (
        <>
           <Pressable style={{ flex: 1 }} onPress={() =>  setShow(true)}>
                <Card flexDirection="row" theme={theme} justifyContent="space-between" padding={17}>
                    <Div maxWidth={"80%"} theme={theme}>
                        <P theme={theme} numberOfLines={1} >{active || placeholder}</P>
                    </Div>
                    <Div theme={theme}>
                        <Feather name="filter" size={20} color={theme.text} />
                    </Div>
                </Card>
            </Pressable>
            <Modal visible={show} transparent animationType="fade">
                <Div flex={1} theme={theme} backgroundColor="#00000070" justifyContent="center" alignItems="center">
                    {list}
                </Div>
            </Modal>
        </>
    )
}