import { ConfigContext, ExpoConfig } from 'expo/config'

export default ({ config }: ConfigContext): ExpoConfig => ({
	...config,
	name: 'Tasbih Counter',
	slug: 'tasbih-counter-app',
	version: '1.0.0',
	orientation: 'portrait',
	scheme: 'tasbih',
	userInterfaceStyle: 'automatic',
	splash: {
		backgroundColor: '#F97316',
		resizeMode: 'contain',
	},
	assetBundlePatterns: ['**/*'],
	ios: {
		supportsTablet: true,
		bundleIdentifier: 'com.tasbih.counter',
	},
	android: {
		adaptiveIcon: {
			backgroundColor: '#F97316',
		},
		package: 'com.tasbih.counter',
	},
	web: {
		bundler: 'metro',
		output: 'static',
	},
	plugins: ['expo-router'],
	experiments: {
		typedRoutes: true,
	},
})
