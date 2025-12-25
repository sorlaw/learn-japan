import React from "react";
import { View, Text } from "react-native";

interface QuizHeaderProps {
    score: number;
    streak: number;
}

export default function QuizHeader({ score, streak }: QuizHeaderProps) {
    return (
        <View className="w-full flex-row justify-between mb-8">
            <View>
                <Text className="text-gray-400 text-sm font-medium">SCORE</Text>
                <Text className="text-2xl font-bold text-gray-800">{score}</Text>
            </View>
            <View className="items-end">
                <Text className="text-gray-400 text-sm font-medium">STREAK</Text>
                <Text className="text-2xl font-bold text-cherry-pink">🔥 {streak}</Text>
            </View>
        </View>
    );
}
