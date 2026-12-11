import adapter from '@sveltejs/adapter-static';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		paths: { relative: false },
		adapter: adapter({
			pages: 'build',
		}),
	}
};

export default config;
