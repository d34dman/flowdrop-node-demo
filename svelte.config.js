import adapter from '@sveltejs/adapter-node';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Consult https://svelte.dev/docs/kit/integrations
	// for more information about preprocessors
	preprocess: vitePreprocess(),

	// Enable Svelte 5 runes mode
	compilerOptions: {
		runes: true
	},

	kit: {
		// Using adapter-node for Node.js server deployment
		// The built app will be in the build/ directory
		adapter: adapter({
			// Output directory for the built server
			out: 'build',
			// Precompress files with gzip and brotli
			precompress: false,
			// Environment variable configuration
			envPrefix: ''
		}),

		// CSRF protection configuration
		csrf: {
			trustedOrigins: []
		}
	}
};

export default config;
