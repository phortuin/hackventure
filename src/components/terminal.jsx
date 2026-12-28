import { Component } from 'preact'
import Notification from './notification'
import mash from '../mash'
import { isActThree } from '../content/files'
import { getEnding } from '../content/endings'
import { getGame } from '../game'

export default class Terminal extends Component {
	constructor(props) {
		super(props)
		this.state = {
			content: [],
			session: {}
		}
	}
	componentDidUpdate() {
		this.end.scrollIntoView({ block: 'nearest' })
	}
	handleFormSubmit(event) {
		event.preventDefault()
		const input = this.texty.value
		const path = getPath(this.state.session)
		const { output, session } = mash(input, this.state.session)
		this.setState(({ content }) => ({ content: [...content, { path, input, output }], session }))
		this.texty.value = ''
	}
	handleFormClick(event) {
		// Don't get in the way of links and of selecting text
		if (!event.target.closest('a') && !String(getSelection())) {
			this.texty.focus()
		}
	}
	render(props, { content, session }) {
		return (
			<form class="terminal" onSubmit={ this.handleFormSubmit.bind(this) } onClick={ this.handleFormClick.bind(this) }>
				<p>Last login: { isActThree(getGame()) ? 'Wed Jan 31 03:12 on ttys004' : 'Tue Jan 30 21:19 on ttys003' }</p>
				<p>Type <strong>help</strong> for a list of commands</p>
				<p>&nbsp;</p>
				<div role="log">
					{ content.map(item => (
						<pre>
							<p class="terminal__path">{ item.path }</p>
							<p class="terminal__command"><span>❯</span> { item.input }</p>
							<p class="terminal__output">{ item.output }</p>
						</pre>
					)) }
				</div>
				<p class="terminal__path">{ getPath(session) }</p>
				<p class="terminal__command">
					<span>❯</span>
					<input
						autofocus
						type="text"
						aria-label="Command"
						autocapitalize="none"
						autocomplete="off"
						autocorrect="off"
						spellcheck={ false }
						ref={ el => { this.texty = el } } />
				</p>
				<div class="terminal__message" role="status">{ message() }</div>
				<div ref={ el => { this.end = el } } />
			</form>
		)
	}
}

function getPath({ server }) {
	return server ? '/home/dicky' : '/Users/derp'
}

// Dicky's next message if the job is done, otherwise a way back to the instructions
function message() {
	const { answers, savedLogin, cleanup, filesRead } = getGame()
	if (getEnding(getGame())) {
		return <a href="/mail-2">You have new mail</a>
	}
	if (isActThree(getGame())) {
		const showDicky = filesRead.includes('derp_plan.txt') && !answers['chat-6']
		return [
			showDicky && <p><Notification href="/chat-6" /></p>,
			<p><a href="/phone-2">Call Darlene back</a></p>
		]
	}
	if (answers['chat-4']) {
		return cleanup ? <Notification href="/chat-5" /> : <BackToChat href="/chat-4" />
	}
	if (answers['chat-2']) {
		return savedLogin ? <Notification href="/chat-3" /> : <BackToChat href="/chat-2" />
	}
}

function BackToChat({ href }) {
	return <a href={ href }>← Back to Dicky’s chat</a>
}
