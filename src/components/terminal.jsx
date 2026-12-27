import { Component } from 'preact'
import allFiles from '../content/files'

const currentAct = 1 // @todo move to the game state when there is an act 2
const files = allFiles.filter(({ act }) => act <= currentAct)

export default class Terminal extends Component {
	constructor(props) {
		super(props)
		this.state = {
			content: []
		}
	}
	handleFormSubmit(event) {
		event.preventDefault()
		const newContent = this.state.content
		const input = this.texty.value
		const [word, arg] = input.trim().split(/\s+/)
		let output = []
		if (word) {
			output = [`-mash: ${word}: command not found`]
		}
		if (word === 'help') {
			output = [
			    'Mash v0.9.9r392',
			    'Some useful mash commands are:',
			    '',
				'  ls          list files',
				'  help        show this help text',
				'  cat [file]  show text file contents'
			]
		}
		const file = files.find(({ name }) => name === arg)
		if (word === 'ls') {
			output = [files.map(({ name }) => name).join('     ')]
			if (arg) {
				output = [file ? file.name : `-ls: ${arg}: No such file or directory`]
			}
		}
		if (word === 'cat') {
			if (!arg) {
				output = ['Usage: cat [file name]']
			} else if (!file) {
				output = [`-cat: ${arg}: No such file or directory`]
			} else {
				output = [file.text || `-cat: ${arg}: can’t parse binary file`]
			}
		}
		newContent.push({ input, output: output.join('\n') })
		this.setState({ content: newContent })
		this.texty.value = ''
	}
	handleFormClick(event) {
		this.texty.focus();
	}
	render(props, { content }) {
		return (
			<form class="terminal" onSubmit={ this.handleFormSubmit.bind(this) } onClick={ this.handleFormClick.bind(this) }>
				<p>Last login: Tue Jan 30 21:19 on ttys003</p>
				<p>Type <strong>help</strong> for a list of commands</p>
				<p>&nbsp;</p>
				{ content.map(item => (
					<pre>
						<p class="terminal__path">/Users/derp</p>
						<p class="terminal__command"><span>❯</span> { item.input }</p>
						<p class="terminal__output">{ item.output }</p>
					</pre>
				))}
				<p class="terminal__path">/Users/derp</p>
				<p class="terminal__command"><span>❯</span> <input autofocus type="text" ref={ el => this.texty = el } /></p>
			</form>
		)
	}
}
