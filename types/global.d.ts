// Global type declarations for React Native

declare global {
	// Web-specific globals for React Native Web
	function confirm(message?: string): boolean
	function alert(message?: string): void
	function prompt(message?: string, defaultValue?: string): string | null

	interface Window {
		confirm(message?: string): boolean
		alert(message?: string): void
		prompt(message?: string, defaultValue?: string): string | null
	}
}

export {}
