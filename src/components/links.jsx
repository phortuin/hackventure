// `links` is one { href, text } or a list of them
export default function Links({ links = [] }) {
	return [].concat(links).map(({ href, text }) => <p><a href={ href }>{ text }</a></p>)
}
