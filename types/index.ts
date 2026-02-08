export interface Tasbih {
	id: string
	title: string
	currentCount: number
	targetCount: number
	color: string
	createdAt: Date
	lastUpdated: Date
}

export interface Settings {
	hapticFeedback: boolean
	soundEnabled: boolean
	darkMode: boolean
	autoReset: boolean
	confirmReset: boolean
}

export type ThemeType = 'light' | 'dark'
