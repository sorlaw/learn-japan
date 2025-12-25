import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import QuizHeader from "../components/quiz/QuizHeader";
import QuizOption from "../components/quiz/QuizOption";
import { useVocabQuizViewModel } from "../viewmodels/useVocabQuizViewModel";

export default function VocabQuizScreen() {
    const router = useRouter();
    const {
        masteredTerms,
        currentTerm,
        options,
        score,
        streak,
        selectedOptionId,
        isCorrect,
        questionsAnswered,
        isFinished,
        handleOptionPress,
        restartQuiz,
    } = useVocabQuizViewModel();

    if (masteredTerms.length < 4) {
        return (
            <View className="flex-1 bg-gray-50 items-center justify-center p-8">
                <Text className="text-2xl font-bold text-gray-800 text-center mb-4">
                    Not Enough Words
                </Text>
                <Text className="text-gray-500 text-center mb-8">
                    You need to master at least 4 words in the Vocabulary section to unlock this quiz!
                </Text>
                <TouchableOpacity
                    onPress={() => router.back()}
                    className="bg-cherry-pink px-8 py-4 rounded-2xl shadow-sm"
                >
                    <Text className="text-white font-bold text-lg">Go to Vocabulary</Text>
                </TouchableOpacity>
            </View>
        );
    }

    if (isFinished) {
        return (
            <View className="flex-1 bg-gray-50 items-center justify-center p-8">
                <View className="bg-white p-8 rounded-3xl w-full items-center shadow-sm">
                    <Text className="text-3xl font-bold text-gray-800 mb-2">Quiz Complete!</Text>
                    <Text className="text-gray-500 text-lg mb-8">Words reviewed successfully.</Text>

                    <View className="items-center mb-8">
                        <Text className="text-gray-400 font-medium tracking-widest text-sm">TOTAL SCORE</Text>
                        <Text className="text-6xl font-black text-emerald-500">{score}</Text>
                    </View>

                    <TouchableOpacity
                        onPress={restartQuiz}
                        className="bg-emerald-500 w-full py-4 rounded-2xl items-center shadow-sm mb-4"
                    >
                        <Text className="text-white font-bold text-lg">Try Again</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() => router.back()}
                        className="p-4"
                    >
                        <Text className="text-gray-400 font-medium">Back to Home</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    }

    if (!currentTerm) return null;

    return (
        <View className="flex-1 bg-gray-50 p-6 pt-12 items-center">
            <QuizHeader score={score} streak={streak} />

            <View className="w-full mb-4">
                <Text className="text-center text-gray-400 font-medium">Question {questionsAnswered + 1} / 20</Text>
            </View>

            {/* Question Card */}
            <View className="bg-white w-full h-48 rounded-[32px] items-center justify-center shadow-sm mb-8 p-4">
                <Text className="text-6xl font-bold text-gray-800 mb-2">
                    {currentTerm.kanji}
                </Text>
                <Text className="text-2xl text-cherry-pink font-bold mb-1">
                    {currentTerm.kana}
                </Text>
                <Text className="text-lg text-gray-400 font-medium">
                    {currentTerm.romaji}
                </Text>
            </View>

            {/* Options (Meanings) */}
            <View className="w-full">
                {options.map((option) => (
                    <QuizOption
                        key={option.id}
                        label={option.meaning}
                        isSelected={selectedOptionId === option.id}
                        isCorrect={isCorrect}
                        isActuallyCorrect={option.id === currentTerm.id}
                        onPress={() => handleOptionPress(option)}
                        disabled={!!selectedOptionId}
                    />
                ))}
            </View>

            <TouchableOpacity onPress={() => router.back()} className="mt-auto mb-6">
                <Text className="text-gray-400 font-medium">Exit Quiz</Text>
            </TouchableOpacity>
        </View>
    );
}
