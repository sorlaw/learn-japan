import { useState } from 'react';
import { Kana, kanaList } from '../data/japaneseData';
import * as Speech from 'expo-speech';

export interface UseKanaViewModelProps {
    type: 'hiragana' | 'katakana';
}

export function useKanaViewModel({ type }: UseKanaViewModelProps) {
    const [selectedKana, setSelectedKana] = useState<Kana | null>(null);

    const filteredList = kanaList.filter((item) => item.type === type);

    const playAudio = (text: string) => {
        Speech.speak(text, { language: 'ja' });
    };

    const handlePress = (item: Kana) => {
        setSelectedKana(item);
        playAudio(item.char);
    };

    const dismissModal = () => {
        setSelectedKana(null);
    };

    return {
        selectedKana,
        filteredList,
        playAudio,
        handlePress,
        dismissModal,
    };
}
