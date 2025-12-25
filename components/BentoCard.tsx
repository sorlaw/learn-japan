import React from "react";
import { Text, TouchableOpacity, GestureResponderEvent, View } from "react-native";
import clsx from "clsx";

interface BentoCardProps {
    title: string;
    subtitle?: string;
    icon?: React.ReactNode;
    onPress: (event: GestureResponderEvent) => void;
    className?: string; // For override sizing/colors
    colorClass?: string;
    variant?: "large" | "medium" | "small" | "wide";
}

export default function BentoCard({
    title,
    subtitle,
    icon,
    onPress,
    className,
    colorClass = "bg-white",
    variant = "medium"
}: BentoCardProps) {

    // Determine base size classes
    let sizeClass = "";
    switch (variant) {
        case "large": sizeClass = "col-span-2 h-64"; break;
        case "wide": sizeClass = "col-span-2 h-32 flex-row items-center"; break;
        case "medium": sizeClass = "flex-1 h-40"; break; // standard square-ish
        case "small": sizeClass = "flex-1 h-24 flex-row items-center"; break;
    }

    return (
        <TouchableOpacity
            activeOpacity={0.9}
            onPress={onPress}
            className={clsx(
                "rounded-3xl shadow-sm justify-between overflow-hidden",
                (variant === "small" || variant === "medium") ? "px-4 py-3" : "p-5",
                colorClass,
                sizeClass,
                className
            )}
        >
            <View className={clsx(variant === "wide" ? "mr-4" : ((variant === "small" || variant === "medium") ? "mr-3" : "mb-2"))}>
                {/* Icon Container */}
                <View className="bg-white/20 w-10 h-10 rounded-full items-center justify-center backdrop-blur-md">
                    {/* Scaled down icon container slightly for small/medium */}
                    {icon}
                </View>
            </View>

            <View className="flex-1 justify-center">
                <Text
                    className={clsx(
                        "font-bold text-gray-800",
                        variant === "large" ? "text-3xl" : "text-base"
                    )}
                    adjustsFontSizeToFit
                    numberOfLines={2}
                    minimumFontScale={0.8}
                >
                    {title}
                </Text>
                {subtitle && (
                    <Text
                        className="text-gray-600 text-xs font-medium opacity-80 mt-1"
                        numberOfLines={1}
                        adjustsFontSizeToFit
                    >
                        {subtitle}
                    </Text>
                )}
            </View>

            {/* Decorative circle for visual flair */}
            <View className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/10 rounded-full" />
        </TouchableOpacity>
    );
}
