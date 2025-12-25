import { useState } from "react";
import { useRouter } from "expo-router";
import { useStore } from "../store/useStore";

export function useWelcomeViewModel() {
    const router = useRouter();
    const { setUserName } = useStore();
    const [name, setName] = useState("");

    const handleStart = () => {
        if (!name.trim()) return;
        setUserName(name.trim());
        router.replace("/");
    };

    return {
        name,
        setName,
        handleStart,
    };
}
