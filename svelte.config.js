import adapter from '@sveltejs/adapter-static';

const rawBase = process.env.BASE_PATH ?? '';
const base = rawBase === '/' ? '' : rawBase.replace(/\/$/, '');

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		adapter: adapter({
			pages: 'build',
			assets: 'build',
			fallback: '404.html',
			precompress: false,
			strict: true
		}),
		paths: {
			base: process.argv.includes('dev') ? '' : base
		}
	}
};

export default config;
