import { Component } from 'preact'

// Plays `chats`, lets the player pick one of `answers`, then plays the replies.
// The children show up when the conversation is over.
// With an `answer` from an earlier visit, the whole conversation is there at once.
export default class Chat extends Component {
	constructor(props) {
		super(props)
		const { chats, answer } = props
		this.state = answer
			? { chatsActive: [...chats, ...answerChats(answer)], phase: 'done' }
			: { chatsActive: [], phase: 'opening' }
	}
	componentDidMount() {
		if (this.state.phase === 'opening') {
			this.play(this.props.chats, 'choosing')
		}
	}
	componentDidUpdate() {
		this.end.scrollIntoView({ block: 'nearest' })
	}
	componentWillUnmount() {
		clearTimeout(this.timer)
	}
	play([chat, ...rest], nextPhase) {
		this.setState(({ chatsActive }) => ({ chatsActive: [...chatsActive, chat] }))
		this.timer = setTimeout(() => {
			if (rest.length) {
				this.play(rest, nextPhase)
			} else {
				this.setState({ phase: nextPhase })
			}
		}, readingTime(chat) + 1000)
	}
	choose(answer) {
		this.props.onAnswer(answer)
		this.setState({ phase: 'replying' })
		this.play(answerChats(answer), 'done')
	}
	render({ day, answers, children }, { chatsActive, phase }) {
		// @todo bundle chats on theirs/mine
		// which makes CSS more readable & possible to show proper bubble
		return (
			<section class="chat">
				<p class="chat__day">{ day }</p>
				<ol class="chat__canvas" role="log">
					{ chatsActive.map(chat => (
						<ChatMessage chat={ chat } />
					)) }
				</ol>
				{ phase === 'choosing' && (
					<div class="chat__choices">
						{ answers.map(answer => (
							<button onClick={ () => this.choose(answer) }>{ answer.message }</button>
						)) }
					</div>
				) }
				{ phase === 'done' && <div class="chat__end">{ children }</div> }
				<div ref={ el => { this.end = el } } />
			</section>
		)
	}
}

function answerChats(answer) {
	return [{ message: answer.message, mine: true }, ...answer.replies]
}

function readingTime(chat) {
	const wordsPerSecond = 3.33 // 200wpm is reading average / 60
	return Math.max(chat.message.split(' ').length / wordsPerSecond * 1000, 1000)
}

function ChatMessage(props) {
	return (
		<li class={ props.chat.mine ? 'balloon balloon--mine' : 'balloon balloon--theirs' }>
			<span class="balloon__message">{ props.chat.message }</span>
		</li>
	)
}
