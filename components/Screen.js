import { useEffect, useState } from "react";
import { ActivityIndicator, Animated, View } from "react-native";

export default function Page({ children, loading: isloading, activity, loadNext, theme }) {

    const [loading, setLoading] = useState(true)
    const y = useState(new Animated.Value(100))[0]

    useEffect(() => {
        setTimeout(() => {
            setLoading(false)
        }, 500)
    }, [])

    useEffect(() => {

        if(!loading && !isloading) {
            Animated.timing(y, {
                toValue: 0,
                useNativeDriver: false,
                delay: 100,
                duration: 200
            }).start()
        }

    }, [loading, isloading])

    if(loading || isloading) {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: 'center' }}>
                <ActivityIndicator 
                    size="large"
                    color={theme.text}
                />
            </View>
        )
    }

    return (
        <Animated.View style={{ 
            flex: 1, 
            backgroundColor: "transparent", 
            opacity: y.interpolate({
                inputRange: [0, 100],
                outputRange: [1, 0.2]
            }),
            transform: [{ 
                translateY: y
            }] }} >
            {children}
        </Animated.View>
    )
}