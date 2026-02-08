import { useRouter } from 'expo-router'
import { CheckCircle } from 'lucide-react-native'
import React, { useEffect } from 'react'
import { Platform, Pressable, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import './global.css'

export default function Index() {
	const router = useRouter()

	useEffect(() => {
		// Auto-navigate to home after a brief delay (splash effect)
		const timer = setTimeout(() => {
			router.replace('/home')
		}, 5000)

		return () => clearTimeout(timer)
	}, [])

	return (
		<SafeAreaView className='flex-1 items-center justify-center bg-orange-500'>
			<View className='items-center px-8'>
				{/* App Icon */}
				<View
					className='bg-white rounded-full p-8 mb-8'
					style={Platform.select({
						ios: {
							shadowColor: '#000',
							shadowOffset: { width: 0, height: 8 },
							shadowOpacity: 0.3,
							shadowRadius: 16,
						},
						android: {
							elevation: 12,
						},
					})}
				>
					<CheckCircle
						size={80}
						className='dark:text-white text-black'
						strokeWidth={2.5}
					/>
				</View>

				{/* App Title */}
				<Text className='text-5xl font-bold text-white mb-4 text-center'>
					Tasbih Counter
				</Text>

				<Text className='text-xl text-orange-100 text-center mb-12'>
					Your Digital Prayer Counter
				</Text>

				{/* Manual Navigation Button (if auto-nav doesn't trigger) */}
				<Pressable
					onPress={() => router.replace('/home')}
					className='bg-white px-8 py-4 rounded-2xl'
					style={({ pressed }) => ({
						opacity: pressed && Platform.OS === 'ios' ? 0.8 : 1,
					})}
				>
					<Text className='text-orange-500 font-bold text-lg'>Get Started</Text>
				</Pressable>
			</View>
		</SafeAreaView>
	)
}
