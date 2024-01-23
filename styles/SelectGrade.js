import styled from "styled-components/native"

export const HeaderWrapper = styled.View`
     width: ${props => props.theme.width > 599 ? props.theme.width * 0.3 : props.theme.width - 25}px;
     margin: 10px;
     flex-direction: row; 
     justify-content: space-between;
`

export const LeftSide = styled.View`
    width: ${props => props.theme.width > 599 ? props.theme.width * 0.27 : props.theme.width - 200}px;
    border-radius: 15px;
    overflow: hidden; 
    flex-direction: row; 
    align-items: center;
    padding: 5px
`