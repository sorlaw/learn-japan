import React from "react";
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard } from "react-native";
import Animated, { FadeInDown, FadeInUp, FadeOut } from "react-native-reanimated";
import { ArrowRight } from "lucide-react-native";
import { useWelcomeViewModel } from "../viewmodels/useWelcomeViewModel";

export default function WelcomeScreen() {
    const { name, setName, handleStart } = useWelcomeViewModel();

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View className="flex-1 bg-gray-50">
                <KeyboardAvoidingView
                    behavior={Platform.OS === "ios" ? "padding" : "height"}
                    className="flex-1 items-center justify-center p-8"
                >
                    <Animated.View
                        entering={FadeInDown.delay(200).duration(1000).springify()}
                        className="items-center mb-12 relative"
                    >
                        {/* Decorative Watermark */}
                        <View className="absolute -top-20 -z-10 opacity-5">
                            <Text className="text-[120px] font-bold text-cherry-pink">日本</Text>
                        </View>

                        <View className="bg-red-50 p-4 rounded-full mb-4">
                            <Text className="text-4xl">🇯🇵</Text>
                        </View>

                        <Text className="text-5xl font-extrabold text-gray-800 text-center">
                            Learn Japan
                        </Text>
                        <Text className="text-gray-400 mt-2 font-medium">Master the language</Text>
                    </Animated.View>

                    <Animated.View
                        entering={FadeInDown.delay(500).duration(1000).springify()}
                        className="w-full"
                    >
                        <Text className="text-gray-400 font-medium mb-2 ml-1">What should we call you?</Text>
                        <TextInput
                            className="w-full bg-white p-5 rounded-2xl text-xl font-bold text-gray-800 shadow-sm border border-gray-100"
                            placeholder="Enter your name"
                            placeholderTextColor="#cbd5e1"
                            value={name}
                            onChangeText={setName}
                            autoCorrect={false}
                        />
                    </Animated.View>

                    {name.trim().length > 0 && (
                        <Animated.View
                            entering={FadeInUp.duration(600).springify()}
                            exiting={FadeOut.duration(300)}
                            className="w-full mt-6"
                        >
                            <TouchableOpacity
                                onPress={handleStart}
                                className="bg-rose-600 w-full py-5 rounded-2xl items-center shadow-lg flex-row justify-center gap-2"
                            >
                                <Text className="text-white font-bold text-lg">Start Journey</Text>
                                <ArrowRight size={20} color="white" />
                            </TouchableOpacity>
                        </Animated.View>
                    )}
                </KeyboardAvoidingView>
            </View>
        </TouchableWithoutFeedback>
    );
}
