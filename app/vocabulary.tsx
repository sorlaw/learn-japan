import React from "react";
import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import Flashcard from "../components/Flashcard";
import { RefreshCw } from "lucide-react-native";
import { useVocabularyViewModel } from "../viewmodels/useVocabularyViewModel";

export default function VocabularyScreen() {
    const router = useRouter();
    const {
        terms,
        loading,
        learningList,
        activeTerm,
        onRememberClick,
        onForgotClick,
        resetProgress,
    } = useVocabularyViewModel();

    if (loading) {
        return (
            <View className="flex-1 items-center justify-center bg-gray-50">
                <ActivityIndicator size="large" color="#FFB7C5" />
                <Text className="text-gray-400 mt-4">Loading N5 Vocabulary...</Text>
            </View>
        );
    }

    if (!activeTerm) {
        return (
            <View className="flex-1 items-center justify-center bg-gray-50 px-6">
                <Text className="text-3xl font-bold text-gray-800 mb-4">You're Amazing!</Text>
                <Text className="text-lg text-gray-500 text-center mb-8">
                    You've mastered this set of words!
                </Text>
                <TouchableOpacity
                    onPress={resetProgress}
                    className="flex-row items-center bg-gray-800 px-6 py-4 rounded-xl"
                >
                    <RefreshCw color="white" size={20} />
                    <Text className="text-white font-bold ml-2">Reset Progress</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => router.back()}
                    className="mt-4"
                >
                    <Text className="text-cherry-pink text-lg">Go Back</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View className="flex-1 bg-gray-50 p-6 pt-10">
            {/* Progress Bar */}
            <View className="flex-row items-center mb-6">
                <View className="flex-1 h-3 bg-gray-200 rounded-full mr-3 overflow-hidden">
                    <View
                        className="h-full bg-cherry-pink rounded-full"
                        style={{ width: `${(learningList.length > 0 ? (1 - learningList.length / terms.length) * 100 : 100)}%` }}
                    />
                </View>
                <Text className="text-gray-400 font-bold text-xs w-12 text-right">
                    {terms.length - learningList.length} / {terms.length}
                </Text>
            </View>

            <View className="flex-row justify-between items-center mb-8">
                <View>
                    <Text className="text-2xl font-bold text-gray-800">Vocabulary</Text>
                    <Text className="text-gray-400 text-sm">Tap card to see meaning</Text>
                </View>
                <View className="bg-white px-3 py-1 rounded-full border border-gray-100 shadow-sm">
                    <Text className="text-cherry-pink font-bold text-xs">
                        {activeTerm?.level || 'N5'}
                    </Text>
                </View>
            </View>

            <Flashcard
                term={activeTerm}
                onRemember={onRememberClick}
                onForgot={onForgotClick}
            />

            <View className="mt-auto">
                <Text className="text-center text-gray-300 text-xs">
                    Powered by Jisho.org
                </Text>
            </View>
        </View>
    );
}
