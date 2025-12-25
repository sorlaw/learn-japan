import AsyncStorage from '@react-native-async-storage/async-storage';

const STREAK_KEY = 'japanese_learning_streak';
const LAST_VISIT_KEY = 'japanese_learning_last_visit';

export const getStreak = async (): Promise<number> => {
    try {
        const streak = await AsyncStorage.getItem(STREAK_KEY);
        return streak ? parseInt(streak, 10) : 0;
    } catch (error) {
        console.error('Error getting streak:', error);
        return 0;
    }
};

export const updateStreak = async (): Promise<number> => {
    try {
        const today = new Date().toISOString().split('T')[0];
        const lastVisit = await AsyncStorage.getItem(LAST_VISIT_KEY);
        let currentStreak = await getStreak();

        if (lastVisit === today) {
            return currentStreak;
        }

        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayString = yesterday.toISOString().split('T')[0];

        if (lastVisit === yesterdayString) {
            currentStreak += 1;
        } else {
            currentStreak = 1; // Reset or start new
        }

        await AsyncStorage.setItem(STREAK_KEY, currentStreak.toString());
        await AsyncStorage.setItem(LAST_VISIT_KEY, today);

        return currentStreak;
    } catch (error) {
        console.error('Error updating streak:', error);
        return 0;
    }
};
