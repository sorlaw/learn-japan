import React from "react";
import { View, Text, TouchableOpacity, SectionList } from "react-native";
import { Volume2 } from "lucide-react-native";
import { useRouter } from "expo-router";
import { usePhrasesViewModel } from "../viewmodels/usePhrasesViewModel";

export default function PhrasesScreen() {
    const router = useRouter();
    const { sections, playAudio } = usePhrasesViewModel();

    return (
        <View className="flex-1 bg-gray-50">
            <SectionList
                sections={sections}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ padding: 24, paddingBottom: 40 }}
                renderSectionHeader={({ section: { title } }) => (
                    <Text className="text-xl font-bold text-gray-800 mb-4 mt-2">{title}</Text>
                )}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        activeOpacity={0.7}
                        onPress={() => playAudio(item.japanese)}
                        className="bg-white p-5 rounded-2xl mb-4 shadow-sm flex-row justify-between items-center"
                    >
                        <View className="flex-1 mr-4">
                            <Text className="text-lg font-bold text-gray-800 mb-1">{item.japanese}</Text>
                            <Text className="text-cherry-pink text-sm mb-1 font-medium">{item.romaji}</Text>
                            <Text className="text-gray-500">{item.english}</Text>
                        </View>
                        <View className="bg-gray-50 p-3 rounded-full">
                            <Volume2 size={24} color="#FFB7C5" />
                        </View>
                    </TouchableOpacity>
                )}
                stickySectionHeadersEnabled={false}
                ListFooterComponent={
                    <TouchableOpacity onPress={() => router.back()} className="mt-8 items-center">
                        <Text className="text-gray-400">Go Back</Text>
                    </TouchableOpacity>
                }
            />
        </View>
    );
}
