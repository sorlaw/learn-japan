import { useState } from "react";
import * as Speech from "expo-speech";

export type JishoResult = {
    slug: string;
    is_common: boolean;
    japanese: { word?: string; reading?: string }[];
    senses: { english_definitions: string[] }[];
    jlpt: string[];
};

export function useSearchViewModel() {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<JishoResult[]>([]);
    const [loading, setLoading] = useState(false);

    const searchJisho = async () => {
        if (!query.trim()) return;

        setLoading(true);
        try {
            const response = await fetch(`https://jisho.org/api/v1/search/words?keyword=${encodeURIComponent(query)}`);
            const data = await response.json();
            if (data.meta.status === 200) {
                setResults(data.data);
            }
        } catch (error) {
            console.error("Search error:", error);
        } finally {
            setLoading(false);
        }
    };

    const playAudio = (text?: string) => {
        if (text) Speech.speak(text, { language: 'ja' });
    };

    return {
        query,
        setQuery,
        results,
        loading,
        searchJisho,
        playAudio,
    };
}
