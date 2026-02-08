import { useTheme } from '@/contexts/ThemeContext'
import { ChevronRight, LucideIcon } from 'lucide-react-native'
import React from 'react'
import { Platform, Pressable, Text, View } from 'react-native'

interface SettingsItemProps {
	icon: LucideIcon
	title: string
	subtitle?: string
	onPress?: () => void
	rightElement?: React.ReactNode
	showChevron?: boolean
}

export default function SettingsItem({
	icon: Icon,
	title,
	subtitle,
	onPress,
	rightElement,
	showChevron = true,
}: SettingsItemProps) {
	const { colors } = useTheme()

	return (
		<Pressable
			onPress={onPress}
			disabled={!onPress}
			style={({ pressed }) => ({
				flexDirection: 'row',
				alignItems: 'center',
				backgroundColor: colors.card,
				paddingHorizontal: 24,
				paddingVertical: 16,
				marginBottom: 8,
				borderRadius: 16,
				opacity: pressed && Platform.OS === 'ios' && onPress ? 0.9 : 1,
				...Platform.select({
					ios: {
						shadowColor: '#000',
						shadowOffset: { width: 0, height: 1 },
						shadowOpacity: 0.05,
						shadowRadius: 4,
					},
					android: {
						elevation: 2,
					},
				}),
			})}
		>
			<View
				style={{
					backgroundColor: colors.primaryLight + '40',
					padding: 12,
					borderRadius: 12,
					marginRight: 16,
				}}
			>
				<Icon size={24} color={colors.primary} />
			</View>

			<View style={{ flex: 1 }}>
				<Text
					style={{
						fontSize: 16,
						fontWeight: '600',
						color: colors.text,
						marginBottom: 4,
					}}
				>
					{title}
				</Text>
				{subtitle && (
					<Text style={{ fontSize: 14, color: colors.textSecondary }}>
						{subtitle}
					</Text>
				)}
			</View>

			{rightElement && <View style={{ marginLeft: 12 }}>{rightElement}</View>}

			{showChevron && onPress && !rightElement && (
				<ChevronRight size={20} color={colors.textSecondary} />
			)}
		</Pressable>
	)
}
