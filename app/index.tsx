import { View, Text, ScrollView } from "react-native";
import { useRouter, Redirect } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { BookOpen, Gamepad2, Search, Quote, Sparkles } from "lucide-react-native";
import BentoCard from "../components/BentoCard";
import { useHomeViewModel } from "../viewmodels/useHomeViewModel";

export default function Home() {
    const router = useRouter();
    const { userName, streak, isMounted, isHydrated, getGreeting } = useHomeViewModel();

    // Prevent hydration mismatch or flash
    if (!isMounted || !isHydrated) return null;

    if (!userName) {
        return <Redirect href="/welcome" />;
    }

    return (
        <SafeAreaView className="flex-1 bg-gray-50" edges={['top']}>
            <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 40 }}>
                {/* Header Section */}
                <View className="mb-8 mt-2">
                    <Text className="text-gray-500 font-medium text-lg">{getGreeting()} 👋</Text>
                    <Text className="text-4xl font-extrabold text-gray-800 mt-1">
                        {userName}
                    </Text>
                    <View className="flex-row items-center mt-2">
                        <Sparkles size={16} color="#FBBC05" />
                        <Text className="text-amber-500 font-bold ml-1">Daily Streak: {streak}</Text>
                    </View>
                </View>

                {/* Bento Grid layout */}
                <View className="flex-row flex-wrap gap-4">
                    {/* Hero: Vocabulary */}
                    <View className="w-full">
                        <BentoCard
                            title="Vocabulary"
                            subtitle="Core words & N5 list"
                            icon={<BookOpen size={28} color="#BE185D" />}
                            onPress={() => router.push("/vocabulary")}
                            colorClass="bg-red-100"
                            className="bg-red-100 border-2 border-white"
                            variant="large"
                        />
                    </View>

                    {/* Left Col: Hiragana */}
                    <View className="flex-1 gap-4">
                        <BentoCard
                            title="Hiragana"
                            icon={<Text className="text-2xl font-bold text-indigo-600">あ</Text>}
                            onPress={() => router.push("/hiragana")}
                            colorClass="bg-indigo-100"
                            className="h-44 bg-indigo-100 border-2 border-white"
                        />
                    </View>

                    {/* Right Col: Katakana */}
                    <View className="flex-1 gap-4">
                        <BentoCard
                            title="Katakana"
                            icon={<Text className="text-2xl font-bold text-teal-600">ア</Text>}
                            onPress={() => router.push("/katakana")}
                            colorClass="bg-teal-100"
                            className="h-44 bg-teal-100 border-2 border-white"
                        />
                    </View>

                    {/* Full Width: Quiz and Reviews */}
                    <View className="w-full flex-row gap-4">
                        <BentoCard
                            title="Kana Quiz"
                            subtitle="Test Kana"
                            icon={<Gamepad2 size={24} color="#D97706" />}
                            onPress={() => router.push("/quiz")}
                            colorClass="bg-amber-100"
                            className="flex-1 h-32 bg-amber-100 border-2 border-white"
                            variant="medium"
                        />
                        <BentoCard
                            title="Vocab Quiz"
                            subtitle="Review Words"
                            icon={<BookOpen size={24} color="#059669" />}
                            onPress={() => router.push("/vocab-quiz")}
                            colorClass="bg-emerald-100"
                            className="flex-1 h-32 bg-emerald-100 border-2 border-white"
                            variant="medium"
                        />
                    </View>

                    {/* Bottom Row: Phrases & Search */}
                    <View className="flex-1">
                        <BentoCard
                            title="Phrases"
                            subtitle="Travel & More"
                            icon={<Quote size={20} color="#E11D48" />} // Rose
                            onPress={() => router.push("/phrases")}
                            colorClass="bg-rose-100"
                            variant="small"
                            className="h-32 bg-rose-100 border-2 border-white"
                        />
                    </View>
                    <View className="flex-1">
                        <BentoCard
                            title="Dictionary"
                            subtitle="Jisho Search"
                            icon={<Search size={20} color="#0EA5E9" />} // Sky
                            onPress={() => router.push("/search")}
                            colorClass="bg-sky-100"
                            variant="small"
                            className="h-32 bg-sky-100 border-2 border-white"
                        />
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
