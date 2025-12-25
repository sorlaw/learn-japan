/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],

    theme: {
        extend: {
            colors: {
                'cherry-pink': '#FFB7C5',
            }
        },
    },
    presets: [require("nativewind/preset")],
    plugins: [],
}
