import React from "react";
import { View, Text, TouchableOpacity, ScrollView, Modal } from "react-native";
import { Volume2, X } from "lucide-react-native";
import { useKanaViewModel } from "../viewmodels/useKanaViewModel";

interface KanaGridProps {
    type: 'hiragana' | 'katakana';
    title: string;
}

export default function KanaGrid({ type, title }: KanaGridProps) {
    const {
        selectedKana,
        filteredList,
        playAudio,
        handlePress,
        dismissModal,
    } = useKanaViewModel({ type });

    return (
        <View className="flex-1 bg-gray-50">
            <ScrollView contentContainerStyle={{ padding: 20 }}>
                <Text className="text-2xl font-bold text-gray-800 mb-6 mt-4">{title}</Text>

                <View className="flex-row flex-wrap justify-between">
                    {filteredList.map((item) => (
                        <TouchableOpacity
                            key={item.id}
                            activeOpacity={0.7}
                            onPress={() => handlePress(item)}
                            className="w-[30%] aspect-square mb-4 rounded-2xl items-center justify-center shadow-sm bg-white"
                        >
                            <Text className="text-3xl font-bold text-gray-700">{item.char}</Text>
                            <Text className="text-sm text-gray-400 mt-1">{item.romaji}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>

            {/* Detail Modal */}
            <Modal
                visible={!!selectedKana}
                transparent
                animationType="fade"
                onRequestClose={dismissModal}
            >
                <View className="flex-1 bg-black/50 items-center justify-center p-6">
                    <View className="bg-white w-full max-w-sm rounded-[32px] p-8 items-center shadow-2xl">
                        <TouchableOpacity
                            onPress={dismissModal}
                            className="absolute top-6 right-6 p-2"
                        >
                            <X color="#9CA3AF" size={24} />
                        </TouchableOpacity>

                        <Text className="text-gray-400 text-lg mb-2 capitalize font-medium">
                            {selectedKana?.type}
                        </Text>

                        <Text className="text-8xl font-bold text-gray-800 mb-6">
                            {selectedKana?.char}
                        </Text>

                        <Text className="text-3xl font-medium text-cherry-pink mb-10">
                            {selectedKana?.romaji}
                        </Text>

                        <TouchableOpacity
                            onPress={() => selectedKana && playAudio(selectedKana.char)}
                            className="bg-gray-100 p-6 rounded-full active:bg-gray-200"
                        >
                            <Volume2 size={40} color="#374151" />
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );
}
