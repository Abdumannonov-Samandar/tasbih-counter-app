import { ThemeProvider } from '@/contexts/ThemeContext'
import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import './global.css'

export default function RootLayout() {
	return (
		<ThemeProvider>
			<StatusBar style='auto' />
			<Stack
				screenOptions={{
					headerShown: false,
					animation: 'slide_from_right',
				}}
			>
				<Stack.Screen name='index' />
				<Stack.Screen name='home' />
				<Stack.Screen name='counter' />
				<Stack.Screen name='settings' />
			</Stack>
		</ThemeProvider>
	)
}
