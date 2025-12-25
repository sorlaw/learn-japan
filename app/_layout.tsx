import "../global.css";
import { Stack } from "expo-router";
import { View } from "react-native";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
    return (
        <>
            <StatusBar style="dark" />
            <Stack
                screenOptions={{
                    headerStyle: { backgroundColor: '#F9FAFB' },
                    headerShadowVisible: false,
                    headerTintColor: '#374151',
                    headerTitleStyle: { fontWeight: '600' },
                    contentStyle: { backgroundColor: '#F9FAFB' },
                }}
            >
                <Stack.Screen name="index" options={{ title: "Home", headerShown: false }} />
                <Stack.Screen name="welcome" options={{ headerShown: false }} />
                <Stack.Screen name="vocabulary" options={{ title: "Vocabulary" }} />
                <Stack.Screen name="hiragana" options={{ title: "Hiragana" }} />
                <Stack.Screen name="katakana" options={{ title: "Katakana" }} />
                <Stack.Screen name="quiz" options={{ title: "Kana Quiz", headerShown: true }} />
                <Stack.Screen name="vocab-quiz" options={{ title: "Vocab Quiz", headerShown: true }} />
                <Stack.Screen name="search" options={{ title: "Dictionary", headerShown: true }} />
                <Stack.Screen name="phrases" options={{ title: "Phrasebook", headerShown: true }} />
            </Stack>
        </>
    );
}
