import SettingsItem from '@/components/SettingsItem'
import { useTheme } from '@/contexts/ThemeContext'
import { useRouter } from 'expo-router'
import {
	ArrowLeft,
	Bell,
	Info,
	Mail,
	Monitor,
	Moon,
	RotateCcw,
	Share2,
	Star,
	Sun,
	Vibrate,
	Volume2,
} from 'lucide-react-native'
import React, { useState } from 'react'
import {
	Platform,
	Pressable,
	ScrollView,
	Switch,
	Text,
	View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function SettingsScreen() {
	const router = useRouter()
	const { colors, theme, themeMode, setThemeMode } = useTheme()

	const [settings, setSettings] = useState({
		hapticFeedback: true,
		soundEnabled: false,
		autoReset: false,
		confirmReset: true,
	})

	const toggleSetting = (key: keyof typeof settings) => {
		setSettings(prev => ({ ...prev, [key]: !prev[key] }))
	}

	const cycleThemeMode = () => {
		if (themeMode === 'light') {
			setThemeMode('dark')
		} else if (themeMode === 'dark') {
			setThemeMode('system')
		} else {
			setThemeMode('light')
		}
	}

	const getThemeIcon = () => {
		if (themeMode === 'light') return Sun
		if (themeMode === 'dark') return Moon
		return Monitor
	}

	const getThemeLabel = () => {
		if (themeMode === 'light') return 'Light Mode'
		if (themeMode === 'dark') return 'Dark Mode'
		return 'System Default'
	}

	const getThemeSubtitle = () => {
		return `Tap to cycle • Currently ${theme === 'dark' ? 'dark' : 'light'}`
	}

	const ThemeIcon = getThemeIcon()

	return (
		<SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
			{/* Header */}
			<View className='flex-row items-center px-6 py-4 mb-4'>
				<Pressable
					onPress={() => router.back()}
					style={{
						backgroundColor: colors.card,
						padding: 12,
						borderRadius: 12,
						marginRight: 16,
						...Platform.select({
							ios: {
								shadowColor: '#000',
								shadowOffset: { width: 0, height: 2 },
								shadowOpacity: 0.1,
								shadowRadius: 4,
							},
							android: {
								elevation: 3,
							},
						}),
					}}
				>
					<ArrowLeft size={24} className='dark:text-white text-black' />
				</Pressable>

				<Text style={{ fontSize: 30, fontWeight: 'bold', color: colors.text }}>
					Settings
				</Text>
			</View>

			<ScrollView
				style={{ flex: 1, paddingHorizontal: 24 }}
				showsVerticalScrollIndicator={false}
				contentContainerStyle={{ paddingBottom: 32 }}
			>
				{/* Appearance Section */}
				<Text
					style={{
						fontSize: 12,
						fontWeight: '600',
						color: colors.textSecondary,
						textTransform: 'uppercase',
						marginBottom: 12,
						paddingHorizontal: 8,
					}}
				>
					Appearance
				</Text>

				<SettingsItem
					icon={ThemeIcon}
					title={getThemeLabel()}
					subtitle={getThemeSubtitle()}
					onPress={cycleThemeMode}
					showChevron={false}
				/>

				{/* General Section */}
				<Text
					style={{
						fontSize: 12,
						fontWeight: '600',
						color: colors.textSecondary,
						textTransform: 'uppercase',
						marginTop: 32,
						marginBottom: 12,
						paddingHorizontal: 8,
					}}
				>
					General
				</Text>

				<SettingsItem
					icon={Vibrate}
					title='Haptic Feedback'
					subtitle='Vibration on tap'
					showChevron={false}
					rightElement={
						<Switch
							value={settings.hapticFeedback}
							onValueChange={() => toggleSetting('hapticFeedback')}
							trackColor={{ false: colors.border, true: colors.primaryLight }}
							thumbColor={settings.hapticFeedback ? colors.primary : '#FFFFFF'}
							ios_backgroundColor={colors.border}
						/>
					}
				/>

				<SettingsItem
					icon={Volume2}
					title='Sound Effects'
					subtitle='Play sounds on actions'
					showChevron={false}
					rightElement={
						<Switch
							value={settings.soundEnabled}
							onValueChange={() => toggleSetting('soundEnabled')}
							trackColor={{ false: colors.border, true: colors.primaryLight }}
							thumbColor={settings.soundEnabled ? colors.primary : '#FFFFFF'}
							ios_backgroundColor={colors.border}
						/>
					}
				/>

				{/* Counter Settings */}
				<Text
					style={{
						fontSize: 12,
						fontWeight: '600',
						color: colors.textSecondary,
						textTransform: 'uppercase',
						marginTop: 32,
						marginBottom: 12,
						paddingHorizontal: 8,
					}}
				>
					Counter
				</Text>

				<SettingsItem
					icon={RotateCcw}
					title='Auto Reset'
					subtitle='Reset after reaching target'
					showChevron={false}
					rightElement={
						<Switch
							value={settings.autoReset}
							onValueChange={() => toggleSetting('autoReset')}
							trackColor={{ false: colors.border, true: colors.primaryLight }}
							thumbColor={settings.autoReset ? colors.primary : '#FFFFFF'}
							ios_backgroundColor={colors.border}
						/>
					}
				/>

				<SettingsItem
					icon={Bell}
					title='Confirm Reset'
					subtitle='Ask before resetting'
					showChevron={false}
					rightElement={
						<Switch
							value={settings.confirmReset}
							onValueChange={() => toggleSetting('confirmReset')}
							trackColor={{ false: colors.border, true: colors.primaryLight }}
							thumbColor={settings.confirmReset ? colors.primary : '#FFFFFF'}
							ios_backgroundColor={colors.border}
						/>
					}
				/>

				{/* About Section */}
				<Text
					style={{
						fontSize: 12,
						fontWeight: '600',
						color: colors.textSecondary,
						textTransform: 'uppercase',
						marginTop: 32,
						marginBottom: 12,
						paddingHorizontal: 8,
					}}
				>
					About
				</Text>

				<SettingsItem
					icon={Info}
					title='About App'
					subtitle='Version 1.0.0'
					onPress={() => {}}
				/>

				<SettingsItem
					icon={Star}
					title='Rate Us'
					subtitle='Show some love'
					onPress={() => {}}
				/>

				<SettingsItem
					icon={Share2}
					title='Share App'
					subtitle='Tell your friends'
					onPress={() => {}}
				/>

				<SettingsItem
					icon={Mail}
					title='Contact Us'
					subtitle='Get in touch'
					onPress={() => {}}
				/>
			</ScrollView>
		</SafeAreaView>
	)
}
