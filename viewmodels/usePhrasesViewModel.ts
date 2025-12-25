import { phraseList, Phrase } from "../data/japaneseData";
import * as Speech from "expo-speech";

export function usePhrasesViewModel() {
    // Group phrases by category
    const groupedPhrases = phraseList.reduce((acc, phrase) => {
        const category = phrase.category.charAt(0).toUpperCase() + phrase.category.slice(1);
        if (!acc[category]) {
            acc[category] = [];
        }
        acc[category].push(phrase);
        return acc;
    }, {} as Record<string, Phrase[]>);

    const sections = Object.keys(groupedPhrases).map(category => ({
        title: category,
        data: groupedPhrases[category],
    }));

    const playAudio = (text: string) => {
        Speech.speak(text, { language: 'ja' });
    };

    return {
        sections,
        playAudio,
    };
}
