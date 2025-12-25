import { useState, useEffect } from "react";
import * as Speech from "expo-speech";
import { kanaList } from "../data/japaneseData";
import { Kana } from "../types";

export function useKanaQuizViewModel() {
    const [currentKana, setCurrentKana] = useState<Kana | null>(null);
    const [options, setOptions] = useState<Kana[]>([]);
    const [score, setScore] = useState(0);
    const [streak, setStreak] = useState(0);
    const [selectedOption, setSelectedOption] = useState<string | null>(null); // romaji
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
    const [questionsAnswered, setQuestionsAnswered] = useState(0);
    const [isFinished, setIsFinished] = useState(false);
    const [usedIds, setUsedIds] = useState<string[]>([]);

    const generateQuestion = () => {
        // Reset state
        setSelectedOption(null);
        setIsCorrect(null);

        // Pick random kana from unused
        const availableKana = kanaList.filter(k => !usedIds.includes(k.id));

        // Safety check (shouldn't happen with 20 limit and 90+ kana)
        if (availableKana.length === 0) {
            // Fallback: reset if we run out, or just pick from full list
            const randomIndex = Math.floor(Math.random() * kanaList.length);
            const correct = kanaList[randomIndex];
            setCurrentKana(correct);
            // Don't add to usedIds to avoid locking again immediately? 
            // Actually let's just assume we reset.
            setUsedIds([correct.id]);
        } else {
            const randomIndex = Math.floor(Math.random() * availableKana.length);
            const correct = availableKana[randomIndex];
            setCurrentKana(correct);
            setUsedIds(prev => [...prev, correct.id]);

            // Pick 3 distractors
            const distractors: Kana[] = [];
            while (distractors.length < 3) {
                const rand = kanaList[Math.floor(Math.random() * kanaList.length)];
                if (
                    rand.id !== correct.id &&
                    rand.romaji !== correct.romaji &&
                    !distractors.find(d => d.romaji === rand.romaji)
                ) {
                    distractors.push(rand);
                }
            }

            // Shuffle options
            const allOptions = [correct, ...distractors].sort(() => Math.random() - 0.5);
            setOptions(allOptions);
        }
    };

    useEffect(() => {
        generateQuestion();
    }, []);

    const handleOptionPress = (option: Kana) => {
        if (selectedOption) return; // Already answered

        setSelectedOption(option.romaji);
        const correct = option.id === currentKana?.id;
        setIsCorrect(correct);

        if (correct) {
            setScore(s => s + 10);
            setStreak(s => s + 1);
            if (currentKana) Speech.speak(currentKana.char, { language: 'ja' });
        } else {
            setStreak(0);
            if (currentKana) Speech.speak(currentKana.char, { language: 'ja' });
        }

        const nextCount = questionsAnswered + 1;
        setQuestionsAnswered(nextCount);

        // Next question after delay
        setTimeout(() => {
            if (nextCount >= 20) {
                setIsFinished(true);
            } else {
                generateQuestion();
            }
        }, 1500);
    };

    const restartQuiz = () => {
        setScore(0);
        setStreak(0);
        setQuestionsAnswered(0);
        setUsedIds([]);
        setIsFinished(false);
        generateQuestion();
    };

    return {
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
    };
}
