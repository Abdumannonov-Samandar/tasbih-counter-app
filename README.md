# 🕌 Tasbih Counter App

A modern, pixel-perfect digital tasbih (prayer counter) application built with React Native, Expo, and TypeScript.

## ✨ Features

- **Beautiful UI/UX**: Pixel-perfect design matching the reference images with smooth animations and haptic feedback
- **Multiple Counters**: Manage unlimited tasbih counters with custom names and targets
- **Circular Progress**: Visual progress tracking with an elegant circular design
- **Dark Mode Ready**: Full dark mode support (UI prepared, system integration ready)
- **Haptic Feedback**: Physical feedback on every interaction
- **Settings**: Customizable app behavior and preferences
- **Cross-Platform**: Works identically on iOS and Android

## 🛠 Tech Stack

- **React Native 0.81.5** with **Expo ~54.0**
- **TypeScript** for type safety
- **Expo Router** for file-based navigation
- **NativeWind v4** (Tailwind CSS for React Native)
- **Lucide React Native** for icons
- **React Native SVG** for circular progress
- **Expo Haptics** for vibration feedback

## 📁 Project Structure

```
tasbih-counter-app/
├── app/
│   ├── _layout.tsx          # Root layout with navigation
│   ├── index.tsx            # Splash/Welcome screen
│   ├── home.tsx             # Main screen with tasbih list
│   ├── counter.tsx          # Individual counter screen
│   ├── settings.tsx         # Settings screen
│   └── global.css           # Global styles
├── components/
│   ├── Button.tsx           # Reusable button component
│   ├── TasbihCard.tsx       # Tasbih card for list view
│   ├── CircularProgress.tsx # Circular progress indicator
│   ├── SettingsItem.tsx     # Settings row component
│   └── Header.tsx           # Reusable header component
├── constants/
│   ├── colors.ts            # Color palette (light/dark)
│   └── spacing.ts           # Spacing and sizing constants
├── types/
│   └── index.ts             # TypeScript interfaces
├── app.config.ts            # Expo configuration
├── tailwind.config.js       # Tailwind configuration
├── tsconfig.json            # TypeScript configuration
└── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn
- Expo CLI (will be installed with dependencies)
- Expo Go app on your phone (for testing) or iOS Simulator/Android Emulator

### Installation

1. **Navigate to the project directory:**

   ```bash
   cd tasbih-counter-app
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

   Or with yarn:

   ```bash
   yarn install
   ```

3. **Install react-native-svg (if not already installed):**

   ```bash
   npx expo install react-native-svg
   ```

4. **Start the development server:**

   ```bash
   npm start
   ```

   Or:

   ```bash
   npx expo start
   ```

5. **Run on your device:**
   - **iOS**: Press `i` in the terminal or scan QR code with Camera app
   - **Android**: Press `a` in the terminal or scan QR code with Expo Go app
   - **Web**: Press `w` in the terminal

### Build for Production

**iOS:**

```bash
eas build --platform ios
```

**Android:**

```bash
eas build --platform android
```

## 📱 Screens

### 1. Splash Screen (`index.tsx`)

- Welcome screen with app logo
- Auto-navigates to home after 2 seconds
- Manual "Get Started" button

### 2. Home Screen (`home.tsx`)

- Displays all tasbih counters in a scrollable list
- Each card shows:
  - Tasbih title
  - Current count / Target count
  - Visual progress bar
- Floating action button (+) to add new tasbih
- Navigation to settings

### 3. Counter Screen (`counter.tsx`)

- Large circular progress indicator (280px)
- Current count displayed prominently (72px font)
- Target count reference
- Large tap button to increment count
- Reset button with confirmation dialog
- Completion indicator when target is reached
- Haptic feedback on every tap

### 4. Settings Screen (`settings.tsx`)

- **General Settings**:
  - Haptic Feedback toggle
  - Sound Effects toggle
  - Dark Mode toggle
- **Counter Settings**:
  - Auto Reset toggle
  - Confirm Reset toggle
- **About Section**:
  - App info (Version 1.0.0)
  - Rate, Share, Contact options

## 🎨 Design System

### Colors

- **Primary**: Orange #F97316
- **Primary Light**: #FED7AA
- **Primary Dark**: #EA580C
- **Light Theme**: White backgrounds (#FFFFFF), dark text (#1F2937)
- **Dark Theme**: Dark backgrounds (#111827), light text (#F9FAFB)

### Typography

- **Display**: 60-72px (counter display)
- **Headings**: Bold, 24-36px
- **Body**: Regular/Semibold, 14-18px
- **Captions**: Regular, 12-14px

### Spacing

- Consistent 8px grid system
- Card padding: 24px
- Screen padding: 24px
- Element gaps: 8-16px

### Shadows

- **iOS**: shadowRadius 4-12px, shadowOpacity 0.1-0.3
- **Android**: elevation 2-8

### Border Radius

- Small: 12px
- Medium: 16px
- Large: 24px
- Button: 24px (full rounded)

## 🎯 Features Breakdown

### Counter Logic

- Increment count with large tap button
- Visual feedback: circular progress updates in real-time
- Haptic feedback on every tap
- Success notification when target reached
- Reset with confirmation dialog

### Add New Counter

1. Tap floating "+" button
2. Modal appears with form
3. Enter title (e.g., "SubhanAllah")
4. Set target count (default: 33)
5. Tap "Add" to create

### Settings Management

- All settings stored in component state
- Real-time toggle switches
- Platform-specific switch colors
- Prepared for AsyncStorage persistence

## 🔧 Configuration Files

### `tailwind.config.js`

- Extended orange color palette
- Content paths for all source folders
- NativeWind preset

### `app.config.ts`

- App metadata (name, version, slug)
- iOS bundle identifier
- Android package name
- Splash screen configuration
- Icon settings

### `tsconfig.json`

- Path aliasing enabled (@/components, @/constants, @/types)
- Strict type checking
- Expo-compatible settings

## ⚙️ Environment Setup

**Required packages** (already in package.json):

- expo ~54.0.31
- expo-router ~6.0.21
- expo-haptics ~15.0.8
- lucide-react-native ^0.563.0
- react-native-svg ^15.11.0
- nativewind ^4.2.1
- tailwindcss ^3.4.17

## 🐛 Troubleshooting

**Clear Metro cache:**

```bash
npx expo start -c
```

**Reset project:**

```bash
rm -rf node_modules
npm install
```

**iOS Simulator not loading:**

```bash
npx expo start --ios
```

**Android Emulator not loading:**

```bash
npx expo start --android
```

## 📋 TODO (Future Enhancements)

- [ ] Persist counters with AsyncStorage
- [ ] Add sound effects
- [ ] Implement actual dark mode system integration
- [ ] Add counter deletion/editing
- [ ] Add counter history/statistics
- [ ] Add custom color themes per counter
- [ ] Add backup/restore functionality
- [ ] Add widgets support

## 📄 License

This project is for demonstration purposes.

## 👨‍💻 Developer

Built with ❤️ as a pixel-perfect React Native implementation following the reference design images.

---

**Version**: 1.0.0  
**Last Updated**: February 8, 2026

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
