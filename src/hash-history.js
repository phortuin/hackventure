// Keeps the current scene in the hash, for hosts that can only serve one page.
// Used by `npm run build:preview`; the normal build has real urls.
const toHash = url => '#' + (url.slice(1) || 'start')

export default {
	getCurrentLocation() {
		const name = location.hash.slice(1)
		return { pathname: name === 'start' ? '/' : `/${name}` }
	},
	push(url) {
		location.hash = toHash(url)
	},
	replace(url) {
		location.replace(toHash(url))
	},
	listen(callback) {
		const onChange = () => callback(this.getCurrentLocation())
		addEventListener('hashchange', onChange)
		return () => removeEventListener('hashchange', onChange)
	},
}
