import CircularProgress from '@/components/CircularProgress'
import * as Haptics from 'expo-haptics'
import { useLocalSearchParams, useRouter } from 'expo-router'
import {
	ArrowLeft,
	RotateCcw,
	Settings as SettingsIcon,
} from 'lucide-react-native'
import React, { useState } from 'react'
import { Alert, Platform, Pressable, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function CounterScreen() {
	const router = useRouter()
	const params = useLocalSearchParams()

	const [title] = useState((params.title as string) || 'Tasbih Counter')
	const [targetCount] = useState(parseInt(params.target as string) || 33)
	const [currentCount, setCurrentCount] = useState(0)

	const progress = (currentCount / targetCount) * 100

	const handleIncrement = () => {
		if (Platform.OS !== 'web') {
			Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)
		}

		if (currentCount < targetCount) {
			setCurrentCount(prev => prev + 1)
		} else {
			setCurrentCount(targetCount)
			if (Platform.OS !== 'web') {
				Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
			}
		}
	}

	const handleReset = () => {
		Alert.alert(
			'Reset Counter',
			'Are you sure you want to reset the counter to 0?',
			[
				{ text: 'Cancel', style: 'cancel' },
				{
					text: 'Reset',
					style: 'destructive',
					onPress: () => {
						setCurrentCount(0)
						if (Platform.OS !== 'web') {
							Haptics.notificationAsync(
								Haptics.NotificationFeedbackType.Success,
							)
						}
					},
				},
			],
		)
	}

	return (
		<SafeAreaView className='flex-1 bg-gray-50 dark:bg-gray-900'>
			{/* Header */}
			<View className='flex-row items-center justify-between px-6 py-4'>
				<Pressable
					onPress={() => router.back()}
					className='bg-white dark:bg-gray-800 p-3 rounded-xl'
					style={Platform.select({
						ios: {
							shadowColor: '#000',
							shadowOffset: { width: 0, height: 2 },
							shadowOpacity: 0.1,
							shadowRadius: 4,
						},
						android: {
							elevation: 3,
						},
					})}
				>
					<ArrowLeft size={24} className='dark:text-white text-black' />
				</Pressable>

				<Text className='text-xl font-bold text-gray-900 dark:text-white'>
					{title}
				</Text>

				<Pressable
					onPress={() => {}}
					className='bg-white dark:bg-gray-800 p-3 rounded-xl'
					style={Platform.select({
						ios: {
							shadowColor: '#000',
							shadowOffset: { width: 0, height: 2 },
							shadowOpacity: 0.1,
							shadowRadius: 4,
						},
						android: {
							elevation: 3,
						},
					})}
				>
					<SettingsIcon size={24} className='dark:text-white text-black' />
				</Pressable>
			</View>

			{/* Counter Display */}
			<View className='flex-1 items-center justify-center px-6'>
				<CircularProgress
					size={280}
					strokeWidth={16}
					progress={progress}
					currentCount={currentCount}
					targetCount={targetCount}
				/>

				{currentCount >= targetCount && (
					<View className='mt-8 bg-green-100 dark:bg-green-900/30 px-6 py-3 rounded-full'>
						<Text className='text-green-700 dark:text-green-400 font-semibold text-lg'>
							✓ Completed!
						</Text>
					</View>
				)}
			</View>

			{/* Bottom Controls */}
			<View className='px-6 pb-8'>
				{/* Reset Button */}
				<Pressable
					onPress={handleReset}
					className='bg-white dark:bg-gray-800 rounded-2xl py-4 mb-4 flex-row items-center justify-center'
					style={Platform.select({
						ios: {
							shadowColor: '#000',
							shadowOffset: { width: 0, height: 2 },
							shadowOpacity: 0.1,
							shadowRadius: 8,
						},
						android: {
							elevation: 4,
						},
					})}
				>
					<RotateCcw size={20} className='dark:text-white text-black' />
					<Text className='text-orange-500 font-semibold text-base ml-2'>
						Reset Counter
					</Text>
				</Pressable>

				{/* Increment Button */}
				<Pressable
					onPress={handleIncrement}
					className='bg-orange-500 active:bg-orange-600 rounded-3xl py-6 items-center justify-center'
					style={({ pressed }) => ({
						opacity: pressed && Platform.OS === 'ios' ? 0.9 : 1,
						...Platform.select({
							ios: {
								shadowColor: '#F97316',
								shadowOffset: { width: 0, height: 4 },
								shadowOpacity: 0.3,
								shadowRadius: 12,
							},
							android: {
								elevation: 8,
							},
						}),
					})}
				>
					<Text className='text-white font-bold text-2xl'>
						{currentCount >= targetCount ? 'Completed' : 'Tap to Count'}
					</Text>
				</Pressable>
			</View>
		</SafeAreaView>
	)
}
