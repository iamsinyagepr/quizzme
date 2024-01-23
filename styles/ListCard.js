import styled from "styled-components/native"

export const CardWrapper = styled.View`
    margin: 10px 15px;
    padding: 5px;
    background-color: ${props => props.backgroundColor || props?.theme?.card};
    border-width: ${props => props.selected ? 2 : 0}px;
    border-color: ${props => props?.theme?.active};
    border-radius: 20px; 
`

export const CardIcon = styled.View`
    height: 40px;
    border-radius: 10px;
    justify-content: center;
    align-items: center;
    margin: 15px;
`