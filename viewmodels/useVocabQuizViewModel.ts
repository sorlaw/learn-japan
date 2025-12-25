import { useState, useEffect } from "react";
import * as Speech from "expo-speech";
import { useStore } from "../store/useStore";
import { Term } from "../types";

export function useVocabQuizViewModel() {
    const { masteredTerms } = useStore();

    // Quiz State
    const [currentTerm, setCurrentTerm] = useState<Term | null>(null);
    const [options, setOptions] = useState<Term[]>([]);
    const [score, setScore] = useState(0);
    const [streak, setStreak] = useState(0);
    const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
    const [questionsAnswered, setQuestionsAnswered] = useState(0);
    const [isFinished, setIsFinished] = useState(false);
    const [usedIds, setUsedIds] = useState<string[]>([]);

    // Initial check
    useEffect(() => {
        if (masteredTerms.length < 4) {
            return; // Show empty state
        }
        generateQuestion();
    }, []);

    const generateQuestion = () => {
        setSelectedOptionId(null);
        setIsCorrect(null);

        let candidates = masteredTerms.filter(t => !usedIds.includes(t.id));

        // If we ran out of unique words (e.g. user mastered 5 words but quiz is 20 q long)
        // Reset usedIds but keep the current/last one to avoid immediate repeat if possible
        if (candidates.length === 0) {
            // If total words < 2, we can't avoid repeat.
            // If total words >= 2, we can avoid the last one.
            if (masteredTerms.length > 1 && currentTerm) {
                candidates = masteredTerms.filter(t => t.id !== currentTerm.id);
                // We are effectively resetting the cycle
                setUsedIds([currentTerm.id]);
            } else {
                candidates = masteredTerms;
                setUsedIds([]);
            }
        }

        // Pick random
        const correct = candidates[Math.floor(Math.random() * candidates.length)];
        setCurrentTerm(correct);
        setUsedIds(prev => [...prev, correct.id]);

        const distractors: Term[] = [];
        // Distractors can be ANY mastered term except correct one
        const pool = masteredTerms.filter(t => t.id !== correct.id);

        while (distractors.length < 3) {
            if (pool.length === 0) break;
            const randIndex = Math.floor(Math.random() * pool.length);
            distractors.push(pool[randIndex]);
            pool.splice(randIndex, 1);
        }

        const allOptions = [correct, ...distractors].sort(() => Math.random() - 0.5);
        setOptions(allOptions);
    };

    const handleOptionPress = (option: Term) => {
        if (selectedOptionId) return;

        setSelectedOptionId(option.id);
        const correct = option.id === currentTerm?.id;
        setIsCorrect(correct);

        if (correct) {
            setScore(s => s + 10);
            setStreak(s => s + 1);
            if (currentTerm) Speech.speak(currentTerm.kana, { language: 'ja' });
        } else {
            setStreak(0);
            if (currentTerm) Speech.speak(currentTerm.kana, { language: 'ja' });
        }

        const nextCount = questionsAnswered + 1;
        setQuestionsAnswered(nextCount);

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
    };
}
