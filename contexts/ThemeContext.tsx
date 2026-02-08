import AsyncStorage from '@react-native-async-storage/async-storage'
import React, {
	createContext,
	ReactNode,
	useContext,
	useEffect,
	useState,
} from 'react'
import { useColorScheme } from 'react-native'

type ThemeMode = 'light' | 'dark' | 'system'

interface ThemeContextType {
	theme: 'light' | 'dark'
	themeMode: ThemeMode
	setThemeMode: (mode: ThemeMode) => void
	colors: typeof lightColors
}

const lightColors = {
	primary: '#F97316',
	primaryLight: '#FED7AA',
	primaryDark: '#EA580C',
	background: '#F9FAFB',
	card: '#FFFFFF',
	text: '#1F2937',
	textSecondary: '#6B7280',
	border: '#E5E7EB',
	success: '#10B981',
	successLight: '#D1FAE5',
	error: '#EF4444',
}

const darkColors = {
	primary: '#F97316',
	primaryLight: '#FB923C',
	primaryDark: '#EA580C',
	background: '#111827',
	card: '#1F2937',
	text: '#F9FAFB',
	textSecondary: '#9CA3AF',
	border: '#374151',
	success: '#10B981',
	successLight: '#064E3B',
	error: '#EF4444',
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

const THEME_STORAGE_KEY = '@tasbih_theme_mode'

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
	const systemColorScheme = useColorScheme()
	const [themeMode, setThemeModeState] = useState<ThemeMode>('system')
	const [isLoading, setIsLoading] = useState(true)

	// Load saved theme preference
	useEffect(() => {
		loadThemePreference()
	}, [])

	const loadThemePreference = async () => {
		try {
			const savedMode = await AsyncStorage.getItem(THEME_STORAGE_KEY)
			if (
				savedMode &&
				(savedMode === 'light' ||
					savedMode === 'dark' ||
					savedMode === 'system')
			) {
				setThemeModeState(savedMode as ThemeMode)
			}
		} catch (error) {
			console.error('Failed to load theme preference:', error)
		} finally {
			setIsLoading(false)
		}
	}

	const setThemeMode = async (mode: ThemeMode) => {
		try {
			await AsyncStorage.setItem(THEME_STORAGE_KEY, mode)
			setThemeModeState(mode)
		} catch (error) {
			console.error('Failed to save theme preference:', error)
		}
	}

	// Determine actual theme based on mode
	const getActualTheme = (): 'light' | 'dark' => {
		if (themeMode === 'system') {
			return systemColorScheme === 'dark' ? 'dark' : 'light'
		}
		return themeMode
	}

	const theme = getActualTheme()
	const colors = theme === 'dark' ? darkColors : lightColors

	if (isLoading) {
		return null // Or a loading screen
	}

	return (
		<ThemeContext.Provider value={{ theme, themeMode, setThemeMode, colors }}>
			{children}
		</ThemeContext.Provider>
	)
}

export const useTheme = () => {
	const context = useContext(ThemeContext)
	if (!context) {
		throw new Error('useTheme must be used within ThemeProvider')
	}
	return context
}
