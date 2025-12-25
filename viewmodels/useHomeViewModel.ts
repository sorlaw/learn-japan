import { useState, useEffect } from "react";
import { useStore } from "../store/useStore";
import { updateStreak } from "../utils/streak";

export function useHomeViewModel() {
    const { userName, isHydrated } = useStore();
    const [streak, setStreak] = useState(0);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
        const loadStreak = async () => {
            const currentStreak = await updateStreak();
            setStreak(currentStreak);
        };
        loadStreak();
    }, []);

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour >= 5 && hour < 12) return "Ohayou";
        if (hour >= 12 && hour < 18) return "Konnichiwa";
        return "Konbanwa";
    };

    return {
        userName,
        streak,
        isMounted,
        isHydrated,
        getGreeting,
    };
}
