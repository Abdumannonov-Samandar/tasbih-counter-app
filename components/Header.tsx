import { LucideIcon } from 'lucide-react-native'
import React from 'react'
import { Pressable, Text, View } from 'react-native'

interface HeaderProps {
	title: string
	subtitle?: string
	leftIcon?: LucideIcon
	rightIcon?: LucideIcon
	onLeftPress?: () => void
	onRightPress?: () => void
}

export default function Header({
	title,
	subtitle,
	leftIcon: LeftIcon,
	rightIcon: RightIcon,
	onLeftPress,
	onRightPress,
}: HeaderProps) {
	return (
		<View className='px-6 pt-4 pb-6'>
			<View className='flex-row items-center justify-between mb-2'>
				{LeftIcon && onLeftPress ? (
					<Pressable onPress={onLeftPress}>
						<LeftIcon size={24} color='#1F2937' className='dark:text-white' />
					</Pressable>
				) : (
					<View style={{ width: 24 }} />
				)}

				{RightIcon && onRightPress && (
					<Pressable onPress={onRightPress}>
						<RightIcon size={24} color='#1F2937' className='dark:text-white' />
					</Pressable>
				)}
			</View>

			<Text className='text-3xl font-bold text-gray-900 dark:text-white mb-1'>
				{title}
			</Text>

			{subtitle && (
				<Text className='text-base text-gray-500 dark:text-gray-400'>
					{subtitle}
				</Text>
			)}
		</View>
	)
}
