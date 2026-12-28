import { defineConfig } from 'vite'

const description = 'A short story game played through a fake computer. Read a mail, sign in to a made-up inbox, type commands in a terminal, pick up the phone and choose who to believe. Hyperlink adventure, interactive fiction, three acts, four endings.'

// Puts the script and styles inside index.html, so the game is a single file
const singleFile = {
	name: 'single-file',
	enforce: 'post',
	generateBundle(options, bundle) {
		const files = Object.values(bundle)
		const html = bundle['index.html']
		const js = files.find(({ type }) => type === 'chunk')
		const css = files.find(({ fileName }) => fileName.endsWith('.css'))
		html.source = html.source
			.replace(/\s*<script type="module".*?<\/script>/, '')
			.replace(/\s*<link rel="stylesheet".*?>/, () => `\n\t<style>${css.source}</style>`)
			.replace('</title>', () => `</title>\n\t<meta name="claude:search" content="${description}">`)
			.replace('</body>', () => `<script type="module">${js.code.replaceAll('</script', '<\\/script')}</script>\n</body>`)
		delete bundle[js.fileName]
		delete bundle[css.fileName]
	},
}

export default defineConfig(({ mode }) => ({
	// Compile JSX for Preact
	oxc: { jsx: { runtime: 'automatic', importSource: 'preact' } },
	plugins: mode === 'preview' ? [singleFile] : [],
	publicDir: mode === 'preview' ? false : 'src/assets',
	build: { outDir: mode === 'preview' ? 'static-preview' : 'static' },
	// The styles use unparenthesised division, like `28/16em`
	css: { preprocessorOptions: { less: { math: 'always' } } },
}))
