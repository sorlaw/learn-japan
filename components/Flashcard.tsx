import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import Animated from "react-native-reanimated";
import { Term } from "../types";
import { Volume2, Check, X, RefreshCw } from "lucide-react-native";
import { useFlashcardViewModel } from "../viewmodels/useFlashcardViewModel";

interface FlashcardProps {
    term: Term;
    onRemember: () => void;
    onForgot: () => void;
}

export default function Flashcard({ term, onRemember, onForgot }: FlashcardProps) {
    const {
        isFlipped,
        handleFlip,
        playAudio,
        frontAnimatedStyle,
        backAnimatedStyle,
    } = useFlashcardViewModel({ term });

    return (
        <View className="flex-1 items-center justify-center w-full">
            <View className="w-80 h-96">
                {/* Front Card */}
                <Animated.View
                    className="absolute w-full h-full bg-white rounded-3xl shadow-lg items-center justify-center border-2 border-gray-100"
                    style={[frontAnimatedStyle, { zIndex: isFlipped ? 0 : 1 }]}
                >
                    <TouchableOpacity
                        activeOpacity={1}
                        onPress={handleFlip}
                        className="w-full h-full items-center justify-center"
                    >
                        <Text className="text-7xl font-bold text-gray-800 mb-4">{term.kanji}</Text>
                        {/* Some Kanji don't have distinct Kana in display usually, but fine here */}
                        <Text className="text-xl text-gray-400">Tap to reveal</Text>
                    </TouchableOpacity>
                </Animated.View>

                {/* Back Card */}
                <Animated.View
                    className="absolute w-full h-full bg-white rounded-3xl shadow-lg items-center justify-center border-2 border-gray-100"
                    style={[backAnimatedStyle, { zIndex: isFlipped ? 1 : 0 }]}
                >
                    <TouchableOpacity
                        activeOpacity={1}
                        onPress={handleFlip}
                        className="w-full h-full items-center justify-center"
                    >
                        <Text className="text-3xl font-bold text-gray-400 mb-2">{term.kana}</Text>
                        <Text className="text-4xl font-bold text-cherry-pink mb-4 text-center px-4">{term.meaning}</Text>
                        <Text className="text-xl text-gray-600 mb-8">{term.romaji}</Text>

                        <TouchableOpacity
                            onPress={playAudio}
                            className="p-4 bg-gray-50 rounded-full shadow-sm active:scale-95"
                        >
                            <Volume2 size={32} color="#FFB7C5" />
                        </TouchableOpacity>
                    </TouchableOpacity>
                </Animated.View>
            </View>

            {/* Controls */}
            <View className="flex-row mt-12 w-80 justify-between">
                <TouchableOpacity
                    onPress={onForgot}
                    className="bg-amber-50 w-36 h-16 rounded-2xl items-center justify-center shadow-sm flex-row border border-amber-100"
                >
                    <RefreshCw color="#D97706" size={20} />
                    <Text className="text-amber-600 font-bold ml-2 text-base">Study Again</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={onRemember}
                    className="bg-green-50 w-36 h-16 rounded-2xl items-center justify-center shadow-sm flex-row border border-green-100"
                >
                    <Check color="#22C55E" size={24} />
                    <Text className="text-green-500 font-bold ml-2 text-lg">Mastered</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
