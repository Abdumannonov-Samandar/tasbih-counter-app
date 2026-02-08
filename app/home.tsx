import TasbihCard from '@/components/TasbihCard'
import { useTheme } from '@/contexts/ThemeContext'
import { Tasbih } from '@/types'
import { useRouter } from 'expo-router'
import { Plus, Settings, X } from 'lucide-react-native'
import React, { useState } from 'react'
import {
	Alert,
	Modal,
	Platform,
	Pressable,
	ScrollView,
	Text,
	TextInput,
	View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function HomeScreen() {
	const router = useRouter()
	const { colors, theme } = useTheme()
	const [modalVisible, setModalVisible] = useState(false)
	const [newTitle, setNewTitle] = useState('')
	const [newTarget, setNewTarget] = useState('33')

	const [tasbihs, setTasbihs] = useState<Tasbih[]>([
		{
			id: '1',
			title: 'SubhanAllah',
			currentCount: 15,
			targetCount: 33,
			color: '#F97316',
			createdAt: new Date(),
			lastUpdated: new Date(),
		},
		{
			id: '2',
			title: 'Alhamdulillah',
			currentCount: 25,
			targetCount: 33,
			color: '#F97316',
			createdAt: new Date(),
			lastUpdated: new Date(),
		},
		{
			id: '3',
			title: 'Allahu Akbar',
			currentCount: 8,
			targetCount: 33,
			color: '#F97316',
			createdAt: new Date(),
			lastUpdated: new Date(),
		},
		{
			id: '4',
			title: 'La ilaha illallah',
			currentCount: 50,
			targetCount: 100,
			color: '#F97316',
			createdAt: new Date(),
			lastUpdated: new Date(),
		},
	])

	const handleAddTasbih = () => {
		if (!newTitle.trim()) {
			Alert.alert('Error', 'Please enter a title')
			return
		}

		const target = parseInt(newTarget)
		if (isNaN(target) || target <= 0) {
			Alert.alert('Error', 'Please enter a valid target count')
			return
		}

		const newTasbih: Tasbih = {
			id: Date.now().toString(),
			title: newTitle.trim(),
			currentCount: 0,
			targetCount: target,
			color: '#F97316',
			createdAt: new Date(),
			lastUpdated: new Date(),
		}

		setTasbihs(prev => [...prev, newTasbih])
		setNewTitle('')
		setNewTarget('33')
		setModalVisible(false)
	}

	const handleCardPress = (tasbih: Tasbih) => {
		router.push({
			pathname: '/counter',
			params: {
				id: tasbih.id,
				title: tasbih.title,
				target: tasbih.targetCount.toString(),
			},
		})
	}

	return (
		<SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
			{/* Header */}
			<View className='flex-row items-center justify-between px-6 py-4'>
				<View>
					<Text
						style={{ fontSize: 30, fontWeight: 'bold', color: colors.text }}
					>
						Tasbih
					</Text>
					<Text
						style={{ fontSize: 16, color: colors.textSecondary, marginTop: 4 }}
					>
						{tasbihs.length} counters
					</Text>
				</View>

				<Pressable
					onPress={() => router.push('/settings')}
					style={[
						{
							backgroundColor: colors.card,
							padding: 12,
							borderRadius: 12,
						},
						Platform.select({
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
					]}
				>
					<Settings size={24} className='dark:text-white text-black' />
				</Pressable>
			</View>

			{/* Tasbih List */}
			<ScrollView
				className='flex-1 px-6'
				showsVerticalScrollIndicator={false}
				contentContainerStyle={{ paddingBottom: 100 }}
			>
				{tasbihs.map(tasbih => (
					<TasbihCard
						key={tasbih.id}
						tasbih={tasbih}
						onPress={() => handleCardPress(tasbih)}
					/>
				))}
			</ScrollView>

			{/* Add Button */}
			<View className='absolute bottom-8 right-6'>
				<Pressable
					onPress={() => setModalVisible(true)}
					className='bg-orange-500 active:bg-orange-600 w-16 h-16 rounded-full items-center justify-center'
					style={({ pressed }) => ({
						opacity: pressed && Platform.OS === 'ios' ? 0.9 : 1,
						...Platform.select({
							ios: {
								shadowColor: '#F97316',
								shadowOffset: { width: 0, height: 4 },
								shadowOpacity: 0.4,
								shadowRadius: 12,
							},
							android: {
								elevation: 8,
							},
						}),
					})}
				>
					<Plus size={32} className='dark:text-white text-black' />
				</Pressable>
			</View>

			{/* Add Tasbih Modal */}
			<Modal
				visible={modalVisible}
				transparent
				animationType='fade'
				onRequestClose={() => setModalVisible(false)}
			>
				<View className='flex-1 bg-black/50 items-center justify-center px-6'>
					<View className='bg-white dark:bg-gray-800 rounded-3xl p-6 w-full max-w-md'>
						<View className='flex-row items-center justify-between mb-6'>
							<Text className='text-2xl font-bold text-gray-900 dark:text-white'>
								New Tasbih
							</Text>
							<Pressable onPress={() => setModalVisible(false)}>
								<X size={24} color='#6B7280' />
							</Pressable>
						</View>

						<View className='mb-4'>
							<Text className='text-base font-semibold text-gray-700 dark:text-gray-300 mb-2'>
								Title
							</Text>
							<TextInput
								value={newTitle}
								onChangeText={setNewTitle}
								placeholder='e.g., SubhanAllah'
								placeholderTextColor='#9CA3AF'
								className='bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white px-4 py-3 rounded-xl text-base'
							/>
						</View>

						<View className='mb-6'>
							<Text className='text-base font-semibold text-gray-700 dark:text-gray-300 mb-2'>
								Target Count
							</Text>
							<TextInput
								value={newTarget}
								onChangeText={setNewTarget}
								placeholder='33'
								placeholderTextColor='#9CA3AF'
								keyboardType='number-pad'
								className='bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white px-4 py-3 rounded-xl text-base'
							/>
						</View>

						<View className='flex-row gap-3'>
							<Pressable
								onPress={() => setModalVisible(false)}
								className='flex-1 bg-gray-200 dark:bg-gray-700 py-4 rounded-xl items-center'
							>
								<Text className='text-gray-900 dark:text-white font-semibold text-base'>
									Cancel
								</Text>
							</Pressable>

							<Pressable
								onPress={handleAddTasbih}
								className='flex-1 bg-orange-500 py-4 rounded-xl items-center'
							>
								<Text className='text-white font-semibold text-base'>Add</Text>
							</Pressable>
						</View>
					</View>
				</View>
			</Modal>
		</SafeAreaView>
	)
}
