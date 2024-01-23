// import { useTheme } from "@react-navigation/native";
import * as webBrowser from "expo-web-browser";
import { useEffect, useState } from "react";
import { Dimensions, ScrollView, Text, TouchableOpacity, View } from "react-native";
import styled from "styled-components/native";
import Div from "./components/Div";
import PickerWrapper from "./components/PickerWrapper";
import Page from "./components/Screen";
import P from "./components/Text";

import { Feather } from "@expo/vector-icons";
import { CardIcon, CardWrapper } from "./styles/ListCard";

export function ListCard({ title, onPress, fontSize, backgroundColor, selected, marked, onBookMark, theme }) {

    return <TouchableOpacity onPress={onPress} onLongPress={onBookMark}>
        <CardWrapper selected={selected} theme={theme} backgroundColor={backgroundColor}> 
            <Div flexDirection="row" theme={theme} alignItems="center">
                <CardIcon theme={theme}>
                    <Feather name={marked ? "save" : "chevron-right"} color={backgroundColor ? "#FFF" : theme.text} size={25} />
                </CardIcon>
                <P numberOfLines={5} theme={theme} width={theme.width - 100} fontSize={fontSize || 15} color={backgroundColor ? "#FFF" : theme.text}>
                    {title}
                </P>
            </Div>
        </CardWrapper>
    </TouchableOpacity>
}

export function StudyGuides({ theme }) {

    const data = require("./files/guides.json")
    const [grade, setSelected] = useState(data[0].grade)
  
    return (
        <>
            <View style={{ flex: 1, backgroundColor: theme.background }}>
                <FilterWrapper theme={theme}>
                    <FilterCard theme={theme}>
                        <PickerWrapper 
                            data={data?.map(c => ({ label: c.grade, value: c.grade })) || []}
                            value={grade}
                            onValueChange={(e) => {
                                setSelected(e)
                            }}
                            navButtons
                            placeholder={"Choose Dates"}
                            theme={theme}
                        />
                    </FilterCard>
                </FilterWrapper>
                <Page theme={theme}>
                    <ScrollView>
                        {data?.find(x => x.grade === grade)?.guides?.map((paper, i) => paper.link && ( 
                            <ListCard 
                                key={paper.title + "-" + i}
                                onPress={async () => {
                                    if(paper.link) {
                                        webBrowser.openBrowserAsync(paper.link)
                                    }
                                }}
                                title={paper.title}
                                theme={theme}
                            />
                        ))}
                    </ScrollView> 
                </Page>
            </View>
        </>
    )
}

export default function Resources() {

    const theme = {
        dark: false,
        background: "#EFEFF3",
        card: "#FFFFFF",
        shadowColor: "#EFEFF3",
        primary: "#2147EF",
        white: "#FFF",
        black: "#000",
        text: "#000",
        active: "#2147EF",
        placeholder: "#808080",
        inputBackground: "#FFF",
        inputColor: "#000",
        width: Dimensions.get("window").width,
        height: Dimensions.get("window").height,
    }

    const data = require("./files/papers.json")
    const [state, setState] = useState("papers")

    const [selected, setSelected] = useState("")
    const [moduleSelected, setModuleSelected] = useState("")

    useEffect(() => {

        setSelected(data[0]?.title)
        setModuleSelected(data[0]?.modules[0]?.title)

    }, [data])
    

    const Guides = <StudyGuides theme={theme} />

    const Papers = (
        <View style={{ flex: 1, backgroundColor: theme.background }}>
            <FilterWrapper theme={theme}>
                <FilterCard theme={theme}>
                    <PickerWrapper 
                        data={data?.map(c => ({ label: c.title, value: c.title })) || []}
                        value={selected}
                        onValueChange={(e) => {
                            setSelected(e)
                            setModuleSelected(data?.find(x => x.title === e)?.modules[0]?.title)
                        }}
                        navButtons
                        placeholder={"Choose Dates"}
                        theme={theme}
                    />
                </FilterCard>
                <FilterCard theme={theme}>
                    <PickerWrapper 
                        data={data?.find(x => x.title === selected)?.modules?.map(c => ({ label: c.title, value: c.title })) || []}
                        value={moduleSelected}
                        onValueChange={setModuleSelected}
                        navButtons
                        placeholder={"Choose Modules"}
                        theme={theme}
                    />
                </FilterCard>
            </FilterWrapper>
            <Page theme={theme}>
                <ScrollView>
                    <P center theme={theme} margin={10} color="grey">{moduleSelected}{"\n"}{selected}</P>
                    {data?.find(x => x.title === selected)?.
                        modules?.find(x => x.title === moduleSelected)?.
                        papers.map((paper, i) => paper.link && ( 
                            <ListCard 
                                key={paper.label + "-" + i}
                                title={paper.label}
                                theme={theme}
                                onPress={async () => {
                                    if(paper.link) {
                                        webBrowser.openBrowserAsync(paper.link)
                                    }
                                }}
                            />
                    ))}
                </ScrollView> 
            </Page>
        </View>
    )

    return (
        <View style={{ flex: 1 }}>
            {state === "guides" ? Guides : Papers}
            <View style={{ display: 'flex', flexDirection: "row", alignItems: 'center', justifyContent: 'space-evenly' }}>

                <TouchableOpacity style={{ paddingVertical: 15 }} onPress={() => setState("papers")}>
                    <Text style={{ color: state === "papers" ? theme.primary : theme.text, fontWeight: "bold", fontSize: 17 }}>Question Papers</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={{ paddingVertical: 15 }} onPress={() => setState("guides")}>
                    <Text style={{ color: state === "guides" ? theme.primary : theme.text, fontWeight: "bold", fontSize: 17 }}>Study Guides</Text>
                </TouchableOpacity>

            </View>
        </View>
    )
}

const FilterWrapper = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    margin: 10px;
    gap: 10;
`

const FilterCard = styled.View`
    flex: 1;
    border-radius: 15px;
    overflow: hidden;
    padding-left: 10px;
    background-color: ${(props) => props.theme?.card};
`