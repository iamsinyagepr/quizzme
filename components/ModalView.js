import { Modal, ScrollView, TouchableOpacity } from "react-native";
import { Card } from "./Card";
import Div from "./Div";
import P from "./Text";

export default function ModalView({ isOpen, onClose, theme, children }) {

    return (
        <>
            {isOpen && <Div  
                backgroundColor="#00000080"
                position="absolute"
                top={0}
                width={"100%"}
                height={"100%"}
            />}
            <Modal visible={isOpen} onRequestClose={() => onClose(false)} onDismiss={() => onClose(false)} animationType="slide" transparent supportedOrientations={["portrait"]}>
                <Div flex={1} justifyContent="center">
                    <Card margin={10} paddingVertical={30} borderRadius={20}>
                        <Div maxHeight={theme.height * 0.8}>
                            <ScrollView>
                                {children}
                            </ScrollView>
                        </Div>
                        <TouchableOpacity onPress={() => onClose(false)}>
                            <Div  marginTop={20} alignSelf="center" >
                                <P color="red">Close</P>
                            </Div>
                        </TouchableOpacity>
                    </Card>
                </Div>
            </Modal>
        </>
    )
}