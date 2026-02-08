import { useTheme } from '@/contexts/ThemeContext'
import { Tasbih } from '@/types'
import React from 'react'
import { Platform, Pressable, Text, View } from 'react-native'

interface TasbihCardProps {
	tasbih: Tasbih
	onPress: () => void
}

export default function TasbihCard({ tasbih, onPress }: TasbihCardProps) {
	const { colors } = useTheme()
	const progress = (tasbih.currentCount / tasbih.targetCount) * 100

	return (
		<Pressable
			onPress={onPress}
			style={({ pressed }) => ({
				backgroundColor: colors.card,
				borderRadius: 16,
				padding: 24,
				marginBottom: 16,
				opacity: pressed && Platform.OS === 'ios' ? 0.9 : 1,
				...Platform.select({
					ios: {
						shadowColor: '#000',
						shadowOffset: { width: 0, height: 2 },
						shadowOpacity: 0.1,
						shadowRadius: 8,
					},
					android: {
						elevation: 4,
					},
				}),
			})}
		>
			<View
				style={{
					flexDirection: 'row',
					alignItems: 'center',
					justifyContent: 'space-between',
					marginBottom: 16,
				}}
			>
				<Text style={{ fontSize: 20, fontWeight: 'bold', color: colors.text }}>
					{tasbih.title}
				</Text>
				<View
					style={{
						backgroundColor: colors.primaryLight + '50',
						paddingHorizontal: 12,
						paddingVertical: 4,
						borderRadius: 20,
					}}
				>
					<Text
						style={{ color: colors.primary, fontWeight: '600', fontSize: 14 }}
					>
						{tasbih.targetCount}
					</Text>
				</View>
			</View>

			<View style={{ marginBottom: 12 }}>
				<View
					style={{
						flexDirection: 'row',
						alignItems: 'baseline',
						marginBottom: 8,
					}}
				>
					<Text
						style={{ fontSize: 36, fontWeight: 'bold', color: colors.text }}
					>
						{tasbih.currentCount}
					</Text>
					<Text
						style={{ fontSize: 18, color: colors.textSecondary, marginLeft: 8 }}
					>
						/ {tasbih.targetCount}
					</Text>
				</View>
			</View>

			<View
				style={{
					height: 8,
					backgroundColor: colors.border,
					borderRadius: 4,
					overflow: 'hidden',
				}}
			>
				<View
					style={{
						height: '100%',
						backgroundColor: colors.primary,
						borderRadius: 4,
						width: `${Math.min(progress, 100)}%`,
					}}
				/>
			</View>
		</Pressable>
	)
}
