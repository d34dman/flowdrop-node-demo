/**
 * Runtime Configuration
 * Allows configuration to be set at runtime (e.g., via Docker environment variables)
 * This takes precedence over build-time Vite environment variables
 */

/**
 * Runtime configuration interface
 */
interface RuntimeConfig {
	apiBaseUrl?: string;
	[key: string]: unknown;
}

/**
 * Get runtime configuration from window object (if available)
 * This is injected by the Docker entrypoint script when PUBLIC_API_BASE_URL is set
 */
export function getRuntimeConfig(): RuntimeConfig {
	if (typeof window !== "undefined" && (window as any).__FLOWDROP_CONFIG__) {
		return (window as any).__FLOWDROP_CONFIG__;
	}
	return {};
}

/**
 * Get API base URL with runtime config taking precedence
 * Priority order:
 * 1. Runtime config (from Docker environment)
 * 2. VITE_API_BASE_URL (build-time)
 * 3. VITE_DRUPAL_API_URL (build-time, legacy)
 * 4. Fallback to relative path
 */
export function getApiBaseUrl(): string {
	const runtimeConfig = getRuntimeConfig();
	
	if (runtimeConfig.apiBaseUrl) {
		return runtimeConfig.apiBaseUrl;
	}
	
	return (
		import.meta.env.VITE_API_BASE_URL ||
		import.meta.env.VITE_DRUPAL_API_URL ||
		"/api/flowdrop"
	);
}

