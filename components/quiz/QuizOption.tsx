import React from "react";
import { TouchableOpacity, Text } from "react-native";
import clsx from "clsx";

interface QuizOptionProps {
    label: string;
    isSelected: boolean;
    isCorrect: boolean | null;
    isActuallyCorrect: boolean;
    onPress: () => void;
    disabled: boolean;
}

export default function QuizOption({ 
    label, 
    isSelected, 
    isCorrect, 
    isActuallyCorrect, 
    onPress, 
    disabled 
}: QuizOptionProps) {
    
    let bgClass = "bg-white";
    let textClass = "text-gray-700";

    if (disabled) { // disabled implies an answer has been given (selectedOptionId is set)
        if (isSelected && isCorrect) {
            bgClass = "bg-green-500";
            textClass = "text-white";
        } else if (isSelected && !isCorrect) {
            bgClass = "bg-red-500";
            textClass = "text-white";
        } else if (isActuallyCorrect && !isCorrect) {
            bgClass = "bg-green-100 border-2 border-green-500";
            textClass = "text-green-700";
        } else {
            bgClass = "opacity-50 bg-gray-100";
        }
    }

    return (
        <TouchableOpacity
            activeOpacity={0.9}
            onPress={onPress}
            disabled={disabled}
            className={clsx(
                "w-full p-4 rounded-xl items-center justify-center shadow-sm border border-gray-100 mb-4",
                bgClass
            )}
        >
            <Text className={clsx("text-lg font-bold text-center", textClass)}>
                {label}
            </Text>
        </TouchableOpacity>
    );
}
