/**
 * API Configuration
 * Centralized configuration for all API endpoints
 */

export interface ApiConfig {
	baseUrl: string;
	endpoints: {
		workflows: {
			list: string;
			get: string;
			create: string;
			update: string;
			delete: string;
			execute: string;
			executionState: string;
		};
		executions: {
			active: string;
		};
		nodes: {
			list: string;
		};
	};
}

/**
 * Get the default API base URL with runtime config support
 * This function should be used instead of hardcoded values to support
 * runtime configuration from Docker environment variables
 */
function getDefaultApiBaseUrl(): string {
	// Check for runtime configuration (injected by hooks.server.ts)
	if (typeof window !== "undefined" && (window as any).__FLOWDROP_CONFIG__?.apiBaseUrl) {
		return (window as any).__FLOWDROP_CONFIG__.apiBaseUrl;
	}
	
	// Fall back to build-time configuration
	return import.meta.env.VITE_API_BASE_URL || "/api/flowdrop";
}

/**
 * Default API configuration
 * Can be overridden by environment variables or runtime config
 * Note: This is evaluated at module load time, so for runtime config
 * use getDefaultApiConfig() instead
 */
export const defaultApiConfig: ApiConfig = {
	baseUrl: import.meta.env.VITE_API_BASE_URL || "/api/flowdrop",
	endpoints: {
		workflows: {
			list: "/workflows",
			get: "/workflows/{id}",
			create: "/workflows",
			update: "/workflows/{id}",
			delete: "/workflows/{id}",
			execute: "/workflows/{id}/execute",
			executionState: "/workflows/{id}/executions/{execution_id}/state"
		},
		executions: {
			active: "/executions/active"
		},
		nodes: {
			list: "/nodes"
		}
	}
};

/**
 * Get default API configuration with runtime support
 * This function reads the current API base URL (including runtime config)
 * and returns a properly configured ApiConfig object
 */
export function getDefaultApiConfig(): ApiConfig {
	return {
		...defaultApiConfig,
		baseUrl: getDefaultApiBaseUrl()
	};
}

/**
 * Get full URL for an endpoint
 */
export function getEndpointUrl(
	config: ApiConfig,
	endpoint: string,
	params: Record<string, string> = {}
): string {
	let url = config.baseUrl + endpoint;

	// Replace path parameters
	for (const [key, value] of Object.entries(params)) {
		url = url.replace(`{${key}}`, value);
	}

	return url;
}
