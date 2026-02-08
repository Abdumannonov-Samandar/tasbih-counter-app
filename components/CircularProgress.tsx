import React from 'react'
import { Text, View } from 'react-native'
import Svg, { Circle } from 'react-native-svg'

interface CircularProgressProps {
	size: number
	strokeWidth: number
	progress: number
	currentCount: number
	targetCount: number
}

export default function CircularProgress({
	size,
	strokeWidth,
	progress,
	currentCount,
	targetCount,
}: CircularProgressProps) {
	const radius = (size - strokeWidth) / 2
	const circumference = radius * 2 * Math.PI
	const strokeDashoffset = circumference - (progress / 100) * circumference
	const center = size / 2

	return (
		<View className='items-center justify-center'>
			<Svg
				width={size}
				height={size}
				style={{ transform: [{ rotate: '-90deg' }] }}
			>
				{/* Background circle */}
				<Circle
					cx={center}
					cy={center}
					r={radius}
					stroke='#E5E7EB'
					strokeWidth={strokeWidth}
					fill='none'
				/>
				{/* Progress circle */}
				<Circle
					cx={center}
					cy={center}
					r={radius}
					stroke='#F97316'
					strokeWidth={strokeWidth}
					fill='none'
					strokeDasharray={circumference}
					strokeDashoffset={strokeDashoffset}
					strokeLinecap='round'
				/>
			</Svg>
			<View className='absolute items-center justify-center'>
				<Text className='text-7xl font-bold text-gray-900 dark:text-white mb-2'>
					{currentCount}
				</Text>
				<Text className='text-xl text-gray-500 dark:text-gray-400'>
					/ {targetCount}
				</Text>
			</View>
		</View>
	)
}
