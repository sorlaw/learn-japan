export type Term = {
    id: string;
    kanji: string;
    kana: string;
    romaji: string;
    meaning: string;
    level: string;
};

export type Kana = {
    id: string;
    char: string;
    romaji: string;
    type: 'hiragana' | 'katakana';
};

export type Phrase = {
    id: string;
    japanese: string;
    romaji: string;
    english: string;
    category: 'greetings' | 'basics' | 'travel' | 'shopping' | 'eating';
};
