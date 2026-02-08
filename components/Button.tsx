import { LucideIcon } from 'lucide-react-native'
import React from 'react'
import { Platform, Pressable, Text, View } from 'react-native'

interface ButtonProps {
	onPress: () => void
	title?: string
	icon?: LucideIcon
	variant?: 'primary' | 'secondary' | 'ghost'
	size?: 'sm' | 'md' | 'lg'
	disabled?: boolean
	className?: string
}

export default function Button({
	onPress,
	title,
	icon: Icon,
	variant = 'primary',
	size = 'md',
	disabled = false,
	className = '',
}: ButtonProps) {
	const getVariantStyles = () => {
		switch (variant) {
			case 'primary':
				return 'bg-orange-500 active:bg-orange-600'
			case 'secondary':
				return 'bg-gray-200 dark:bg-gray-700 active:bg-gray-300 dark:active:bg-gray-600'
			case 'ghost':
				return 'bg-transparent active:bg-gray-100 dark:active:bg-gray-800'
			default:
				return 'bg-orange-500 active:bg-orange-600'
		}
	}

	const getSizeStyles = () => {
		switch (size) {
			case 'sm':
				return 'px-4 py-2 rounded-lg'
			case 'md':
				return 'px-6 py-3 rounded-xl'
			case 'lg':
				return 'px-8 py-4 rounded-2xl'
			default:
				return 'px-6 py-3 rounded-xl'
		}
	}

	const getTextStyles = () => {
		switch (variant) {
			case 'primary':
				return 'text-white font-semibold'
			case 'secondary':
				return 'text-gray-900 dark:text-gray-100 font-semibold'
			case 'ghost':
				return 'text-gray-700 dark:text-gray-300 font-medium'
			default:
				return 'text-white font-semibold'
		}
	}

	const getTextSize = () => {
		switch (size) {
			case 'sm':
				return 'text-sm'
			case 'md':
				return 'text-base'
			case 'lg':
				return 'text-lg'
			default:
				return 'text-base'
		}
	}

	return (
		<Pressable
			onPress={onPress}
			disabled={disabled}
			className={`flex-row items-center justify-center ${getSizeStyles()} ${getVariantStyles()} ${
				disabled ? 'opacity-50' : ''
			} ${className}`}
			style={({ pressed }) => ({
				opacity: pressed && Platform.OS === 'ios' ? 0.8 : 1,
			})}
		>
			{Icon && (
				<View className='mr-2'>
					<Icon
						size={size === 'sm' ? 16 : size === 'lg' ? 24 : 20}
						color={variant === 'primary' ? '#FFFFFF' : undefined}
					/>
				</View>
			)}
			{title && (
				<Text className={`${getTextStyles()} ${getTextSize()}`}>{title}</Text>
			)}
		</Pressable>
	)
}
