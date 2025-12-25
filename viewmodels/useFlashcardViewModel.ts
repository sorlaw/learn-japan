import { useState, useEffect } from "react";
import { useSharedValue, useAnimatedStyle, withSpring, interpolate } from "react-native-reanimated";
import * as Speech from "expo-speech";
import { Term } from "../types";

export interface UseFlashcardViewModelProps {
    term: Term;
}

export function useFlashcardViewModel({ term }: UseFlashcardViewModelProps) {
    const rotate = useSharedValue(0);
    const [isFlipped, setIsFlipped] = useState(false);

    useEffect(() => {
        rotate.value = 0;
        setIsFlipped(false);
    }, [term]);

    const handleFlip = () => {
        if (isFlipped) {
            rotate.value = withSpring(0);
            setIsFlipped(false);
        } else {
            rotate.value = withSpring(180);
            setIsFlipped(true);
        }
    };

    const playAudio = (e: any) => {
        e.stopPropagation();
        Speech.speak(term.kana, { language: "ja" });
    };

    const frontAnimatedStyle = useAnimatedStyle(() => {
        const rotateValue = interpolate(rotate.value, [0, 180], [0, 180]);
        return {
            transform: [{ rotateY: `${rotateValue}deg` }],
            backfaceVisibility: 'hidden',
        };
    });

    const backAnimatedStyle = useAnimatedStyle(() => {
        const rotateValue = interpolate(rotate.value, [0, 180], [180, 360]);
        return {
            transform: [{ rotateY: `${rotateValue}deg` }],
            backfaceVisibility: 'hidden',
        };
    });

    return {
        isFlipped,
        handleFlip,
        playAudio,
        frontAnimatedStyle,
        backAnimatedStyle,
    };
}
