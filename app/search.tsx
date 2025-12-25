import React from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, ActivityIndicator } from "react-native";
import { Search, Volume2 } from "lucide-react-native";
import { useSearchViewModel } from "../viewmodels/useSearchViewModel";

export default function SearchScreen() {
    const {
        query,
        setQuery,
        results,
        loading,
        searchJisho,
        playAudio,
    } = useSearchViewModel();

    return (
        <View className="flex-1 bg-gray-50 p-6 pt-4">
            {/* Search Input */}
            <View className="flex-row items-center bg-white p-4 rounded-2xl shadow-sm mb-6">
                <Search size={20} color="#9CA3AF" />
                <TextInput
                    className="flex-1 ml-3 text-lg text-gray-800"
                    placeholder="Search English or Japanese..."
                    value={query}
                    onChangeText={setQuery}
                    onSubmitEditing={searchJisho}
                    returnKeyType="search"
                />
                <TouchableOpacity onPress={searchJisho}>
                    <Text className="text-cherry-pink font-bold ml-2">Go</Text>
                </TouchableOpacity>
            </View>

            {loading ? (
                <View className="flex-1 items-center justify-center">
                    <ActivityIndicator size="large" color="#FFB7C5" />
                    <Text className="text-gray-400 mt-4">Searching Jisho...</Text>
                </View>
            ) : (
                <FlatList
                    data={results}
                    keyExtractor={(item, index) => item.slug + index}
                    contentContainerStyle={{ paddingBottom: 20 }}
                    ListEmptyComponent={
                        <View className="items-center py-10">
                            <Text className="text-gray-400">No results found or start searching.</Text>
                        </View>
                    }
                    renderItem={({ item }) => {
                        const word = item.japanese[0]?.word;
                        const reading = item.japanese[0]?.reading;
                        const definitions = item.senses[0]?.english_definitions.join(", ");
                        const jlpt = item.jlpt.join(", ").replace(/jlpt-n/g, "N").toUpperCase();

                        return (
                            <View className="bg-white p-5 rounded-2xl mb-4 shadow-sm">
                                <View className="flex-row justify-between items-start mb-2">
                                    <View>
                                        <Text className="text-xs text-gray-500 mb-1">{reading}</Text>
                                        <Text className="text-2xl font-bold text-gray-800">{word || reading}</Text>
                                    </View>
                                    <View className="items-end">
                                        {item.is_common && (
                                            <View className="bg-green-100 px-2 py-1 rounded-md mb-1">
                                                <Text className="text-green-700 text-xs font-bold">Common</Text>
                                            </View>
                                        )}
                                        {jlpt && (
                                            <View className="bg-indigo-100 px-2 py-1 rounded-md">
                                                <Text className="text-indigo-700 text-xs font-bold">{jlpt}</Text>
                                            </View>
                                        )}
                                    </View>
                                </View>

                                <Text className="text-gray-600 mb-4">{definitions}</Text>

                                <View className="flex-row justify-end">
                                    <TouchableOpacity
                                        onPress={() => playAudio(reading || word)}
                                        className="bg-gray-100 p-3 rounded-full"
                                    >
                                        <Volume2 size={20} color="#4B5563" />
                                    </TouchableOpacity>
                                </View>
                            </View>
                        );
                    }}
                />
            )}
        </View>
    );
}
