import { Dimensions } from "react-native";
import styled from "styled-components/native";

const { width } = Dimensions.get("window")

export const Wrapper = styled.View`
    flex-direction: row;
    justify-content: space-between;
    padding: 10px 0;
    margin: 5px 10px;
    ${_ => ({
        backgroundColor: _.background,
        borderRadius: 50,
    })};
`

export const NavButton = styled.TouchableOpacity`
    width: ${(width - 20)/5}px;
    justify-content: center;
    align-items: center;
`
export const CenterButton = styled.TouchableOpacity`
    position: absolute;
    bottom: 20px;
    align-self: center;
    padding: 20px;
    border-radius: 50px;
    justify-content: center;
    align-items: center;
    ${_ => ({
        backgroundColor: _.background
    })};
`