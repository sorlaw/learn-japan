# Learn Japan 🇯🇵

A modern, interactive, and mobile-first application designed to help you master the Japanese language. Built with **React Native** (Expo), **TypeScript**, and **NativeWind**, it offers a seamless learning experience for Vocabulary, Hiragana, Katakana, and more.

## ✨ Features

- **🌸 Interactive Learning**:
  - **Hiragana & Katakana**: Complete charts with audio pronunciation.
  - **Vocabulary**: Curated lists (JLPT N5 focus) with flashcards.
  - **Phrasebook**: Essential travel phrases for quick reference.

- **🎮 Gamification**:
  - **Quizzes**: Test your knowledge of Kana and Vocabulary.
  - **Daily Streaks**: Stay motivated by checking in daily.
  - **Progress Tracking**: Visual indicators of your mastery.

- **🔍 Tools**:
  - **Dictionary**: Dictionary search.
  - **Text-to-Speech**: Hear proper pronunciation.

- **🎨 Modern UI/UX**:
  - **Bento Grid Layout**: Beautiful, intuitive dashboard.
  - **Animations**: Smooth transitions using Reanimated.
  - **Responsive Design**: Optimized for various screen sizes.

## 🛠️ Tech Stack

- **Framework**: [React Native](https://reactnative.dev/) with [Expo SDK 54](https://expo.dev/)
- **Routing**: [Expo Router](https://docs.expo.dev/router/introduction/) (File-based routing)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [NativeWind (Tailwind CSS)](https://www.nativewind.dev/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand) with persistence
- **Icons**: [Lucide React Native](https://lucide.dev/)

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- [npm](https://www.npmjs.com/) or [Bun](https://bun.sh/)

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/your-username/learn-japan.git
    cd learn-japan
    ```

2.  **Install dependencies**
    ```bash
    npm install
    # or
    bun install
    ```

3.  **Start the app**
    ```bash
    npx expo start
    ```

4.  **Run on Device/Emulator**
    -   Press `a` for Android Emulator.
    -   Press `i` for iOS Simulator.
    -   Scan the QR code with the **Expo Go** app on your physical device.

## 📂 Project Structure

```
├── app/                # Expo Router pages & navigation
│   ├── index.tsx       # Home screen (Bento Grid)
│   ├── welcome.tsx     # Onboarding screen
│   └── ...             # Feature screens (hiragana, katakana, quiz, etc.)
├── components/         # Reusable UI components (BentoCard, etc.)
├── store/              # Global state management (Zustand)
├── viewmodels/         # MVVM Logic (Business logic separation)
├── utils/              # Helper functions (streak, storage)
├── assets/             # Images, fonts, and icons
└── ...
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.
