# 🚀 Quick Setup Guide

## Step 1: Install Dependencies

Run this command in your terminal:

```bash
npm install
```

If you don't have `lucide-react-native` yet, install it:

```bash
npm install lucide-react-native
```

Make sure `react-native-svg` is installed (required for circular progress):

```bash
npx expo install react-native-svg
```

## Step 2: Start the App

```bash
npm start
```

or

```bash
npx expo start
```

## Step 3: Run on Device/Simulator

### iOS (Mac only)

Press `i` in the terminal

### Android

Press `a` in the terminal

### Physical Device

Scan the QR code with:

- iOS: Camera app
- Android: Expo Go app

## 📱 What You'll See

1. **Splash Screen** - Orange welcome screen with logo
2. **Home Screen** - List of tasbih counters
3. **Counter Screen** - Large circular counter with tap button
4. **Settings Screen** - App preferences and about info

## 🎯 Key Features to Test

- ✅ Tap counters to increment
- ✅ Add new counters with the + button
- ✅ Reset counters (with confirmation)
- ✅ Navigate to settings
- ✅ Feel haptic feedback on taps

## ⚠️ Troubleshooting

**Metro bundler issues?**

```bash
npx expo start -c
```

**Packages not installing?**

```bash
npm install --force
```

**App not loading?**

- Check that you're on the same WiFi network (phone & computer)
- Try restarting Expo Go app
- Clear cache: `npx expo start -c`

## 📋 Package Checklist

Make sure these are in your `package.json`:

- ✅ react-native-svg
- ✅ lucide-react-native
- ✅ nativewind
- ✅ expo-haptics
- ✅ expo-router
- ✅ react-native-safe-area-context

All dependencies are already configured in the project!

## 🎨 UI Components

The app includes 5 reusable components:

1. `Button` - Primary/secondary/ghost variants
2. `TasbihCard` - Counter list item with progress
3. `CircularProgress` - SVG-based circular progress
4. `SettingsItem` - Settings row with icons
5. `Header` - Page header component

## 📖 Next Steps

After the app is running:

1. Try adding a new counter
2. Tap to increment counts
3. Reset a counter
4. Check the settings page
5. Customize the counters!

---

**Need help?** Check the full [README.md](./README.md) for detailed documentation.
