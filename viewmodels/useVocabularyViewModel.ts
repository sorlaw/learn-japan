import { useState, useEffect } from "react";
import { toRomaji } from "wanakana";
import { useStore } from "../store/useStore";
import { vocabularyList } from "../data/japaneseData";
import { Term } from "../types";

export function useVocabularyViewModel() {
    const { masteredTerms, markAsRemembered, resetProgress } = useStore();

    const [terms, setTerms] = useState<Term[]>([]);
    const [loading, setLoading] = useState(true);
    const [offset, setOffset] = useState(0);

    // Initial Fetch
    useEffect(() => {
        const fetchVocabulary = async () => {
            try {
                // Fetch random-ish N5 words. 
                // We use pagination to get variety. Jisho has many pages for N5.
                // Random page between 1 and 20.
                const randomPage = Math.floor(Math.random() * 20) + 1;
                console.log(`Fetching Jisho page: ${randomPage}`);

                const response = await fetch(`https://jisho.org/api/v1/search/words?keyword=%23jlpt-n5&page=${randomPage}`);
                const data = await response.json();

                if (data.meta.status === 200 && data.data.length > 0) {
                    const mappedTerms: Term[] = data.data.map((item: any) => {
                        const jp = item.japanese[0];
                        const reading = jp.reading || jp.word;
                        return {
                            id: item.slug,
                            kanji: jp.word || item.slug,
                            kana: reading,
                            romaji: toRomaji(reading),
                            meaning: item.senses[0]?.english_definitions[0] || "Unknown",
                            level: 'N5'
                        };
                    });

                    // Shuffle the results locally for extra randomness
                    const shuffledTerms = mappedTerms.sort(() => Math.random() - 0.5);
                    setTerms(shuffledTerms);
                } else {
                    // Fallback to static data
                    setTerms(vocabularyList);
                }
            } catch (err) {
                console.log("Failed to fetch vocab, using static fallback", err);
                setTerms(vocabularyList);
            } finally {
                setLoading(false);
            }
        };

        fetchVocabulary();
    }, []);

    // Filter out mastered words
    const learningList = terms.filter(item => !masteredTerms.some(t => t.id === item.id));

    // Derived active term based on offset
    const activeTerm = learningList.length > 0 ? learningList[offset % learningList.length] : null;

    const onRememberClick = () => {
        if (activeTerm) {
            markAsRemembered(activeTerm);
            // Wrap offset logic handled by re-render of learningList length
            setOffset(o => o % (Math.max(learningList.length - 1, 1)));
        }
    };

    const onForgotClick = () => {
        // Skip
        setOffset(o => o + 1);
    };

    return {
        terms,
        loading,
        learningList,
        activeTerm,
        onRememberClick,
        onForgotClick,
        resetProgress,
        masteredTerms, // Exported for progress calculation if needed elsewhere, though available via useStore directly too
    };
}
