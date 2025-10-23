import type { Handle } from '@sveltejs/kit';

/**
 * Server-side hook to add security headers, inject runtime config, and validate API requests
 */
export const handle: Handle = async ({ event, resolve }) => {
	const { url } = event;

	// Resolve the response with HTML transformation for runtime config injection
	const response = await resolve(event, {
		transformPageChunk: ({ html }) => {
			// Inject runtime configuration for client-side access
			// This allows Docker environment variables to override build-time configuration
			const runtimeConfig = getRuntimeConfigScript();
			if (runtimeConfig) {
				// Inject the script right after <head> tag
				return html.replace('<head>', `<head>${runtimeConfig}`);
			}
			return html;
		}
	});

	// Additional security headers for all responses
	response.headers.set('X-Content-Type-Options', 'nosniff');
	response.headers.set('X-Frame-Options', 'DENY');
	response.headers.set('X-XSS-Protection', '1; mode=block');
	response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');

	// API-specific security measures
	if (url.pathname.startsWith('/api/')) {
		// Ensure API routes are not cached by browsers
		response.headers.set('Cache-Control', 'no-cache, no-store, must-revalidate');
		response.headers.set('Pragma', 'no-cache');
		response.headers.set('Expires', '0');

		// Add API-specific security headers
		response.headers.set('X-API-Version', '1.0.0');

		// Log API requests for monitoring (in production, use proper logging)
		console.log(
			`API Request: ${event.request.method} ${url.pathname} - ${new Date().toISOString()}`
		);
	}

	return response;
};

/**
 * Generate runtime configuration script
 * Reads PUBLIC_API_BASE_URL from environment and injects it into the client
 */
function getRuntimeConfigScript(): string | null {
	const apiBaseUrl = process.env.PUBLIC_API_BASE_URL;
	
	if (!apiBaseUrl) {
		return null;
	}

	// Create inline script with runtime configuration
	// This will be picked up by src/lib/config/runtimeConfig.ts
	const configScript = `
		<script>
			window.__FLOWDROP_CONFIG__ = ${JSON.stringify({
				apiBaseUrl: apiBaseUrl
			})};
		</script>
	`;

	return configScript;
}
