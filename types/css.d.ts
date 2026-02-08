// CSS Module declarations
declare module '*.css' {
	const content: { [className: string]: string }
	export default content
}

// Allow importing CSS files in React Native with NativeWind
declare module '*.css'
