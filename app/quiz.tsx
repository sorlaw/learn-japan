import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import QuizHeader from "../components/quiz/QuizHeader";
import { useKanaQuizViewModel } from "../viewmodels/useKanaQuizViewModel";

export default function QuizScreen() {
    const router = useRouter();
    const {
        currentKana,
        options,
        score,
        streak,
        selectedOption,
        isCorrect,
        questionsAnswered,
        isFinished,
        handleOptionPress,
        restartQuiz,
    } = useKanaQuizViewModel();

    if (isFinished) {
        return (
            <View className="flex-1 bg-gray-50 items-center justify-center p-8">
                <View className="bg-white p-8 rounded-3xl w-full items-center shadow-sm">
                    <Text className="text-3xl font-bold text-gray-800 mb-2">Quiz Complete!</Text>
                    <Text className="text-gray-500 text-lg mb-8">Great job practicing.</Text>

                    <View className="items-center mb-8">
                        <Text className="text-gray-400 font-medium tracking-widest text-sm">TOTAL SCORE</Text>
                        <Text className="text-6xl font-black text-cherry-pink">{score}</Text>
                    </View>

                    <TouchableOpacity
                        onPress={restartQuiz}
                        className="bg-cherry-pink w-full py-4 rounded-2xl items-center shadow-sm mb-4"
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

    if (!currentKana) return null;

    return (
        <View className="flex-1 bg-gray-50 p-6 pt-12 items-center">
            <QuizHeader score={score} streak={streak} />

            <View className="w-full mb-4">
                <Text className="text-center text-gray-400 font-medium">Question {questionsAnswered + 1} / 20</Text>
            </View>

            {/* Question Card */}
            <View className="bg-white w-full aspect-square rounded-[32px] items-center justify-center shadow-sm mb-12 relative">
                <Text className="text-gray-400 text-lg absolute top-6 capitalize font-medium">
                    {currentKana.type}
                </Text>
                <Text className="text-9xl font-bold text-gray-800">
                    {currentKana.char}
                </Text>
            </View>

            {/* Options */}
            <View className="w-full gap-y-4 flex-row flex-wrap justify-between">
                {options.map((option) => (
                    <TouchableOpacity
                        key={option.id}
                        // Reuse the container styles but manually apply internal logic because
                        // the Kana Quiz uses a slightly different grid layout (2x2) compared to Vocab Quiz (List)
                        // We could adapt QuizOption to support variant="grid" but for now let's just make it work
                        // actually wait, let's keep the grid layout for Kana Quiz
                        activeOpacity={0.9}
                        onPress={() => handleOptionPress(option)}
                        disabled={!!selectedOption}
                        className={`w-[48%] py-6 rounded-2xl items-center justify-center shadow-sm mb-0 ${selectedOption
                            ? (selectedOption === option.romaji && isCorrect ? "bg-green-500"
                                : (selectedOption === option.romaji && !isCorrect ? "bg-red-500"
                                    : (option.id === currentKana.id && !isCorrect ? "bg-green-100 border-2 border-green-500" : "opacity-50 bg-gray-100")))
                            : "bg-white"
                            }`}
                    >
                        <Text className={`text-2xl font-bold ${selectedOption && (selectedOption === option.romaji || (option.id === currentKana.id && !isCorrect))
                            ? (selectedOption === option.romaji && !isCorrect ? "text-white" : (option.id === currentKana.id ? "text-green-700" : "text-white"))
                            : "text-gray-700"
                            }`}>
                            {option.romaji}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <TouchableOpacity onPress={() => router.back()} className="mt-8 mb-4">
                <Text className="text-gray-400 font-medium">Exit Quiz</Text>
            </TouchableOpacity>
        </View>
    );
}
