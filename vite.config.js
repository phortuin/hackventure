import { defineConfig } from 'vite'

export default defineConfig({
	// Compile JSX for Preact
	oxc: { jsx: { runtime: 'automatic', importSource: 'preact' } },
	publicDir: 'src/assets',
	build: { outDir: 'static' },
	// The styles use unparenthesised division, like `28/16em`
	css: { preprocessorOptions: { less: { math: 'always' } } },
})
