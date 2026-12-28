import { Component } from 'preact'
import MrFluff from './mr-fluff'
import readingTime from '../reading-time'

const NUDGE_AFTER = 12000

// A call with live captions: only the last words stay on screen.
// Each of `rounds` has lines and then a choice. The children, called with the
// last answer, show up when the call is over.
export default class Phone extends Component {
	constructor(props) {
		super(props)
		this.state = {
			phase: props.answer ? 'ended' : 'ringing',
			answer: props.answer,
			declined: 0,
			seconds: 0,
			round: 0,
			caption: null,
			previous: null
		}
	}
	componentDidMount() {
		if (this.state.phase === 'ringing' && this.props.outgoing) {
			this.timer = setTimeout(() => this.pickUp(), 3000)
		}
	}
	componentWillUnmount() {
		clearTimeout(this.timer)
		clearInterval(this.clock)
	}
	decline() {
		this.setState(({ declined }) => ({ phase: 'missed', declined: declined + 1 }))
		this.timer = setTimeout(() => this.setState({ phase: 'ringing' }), 2000)
	}
	pickUp() {
		this.clock = setInterval(() => this.setState(({ seconds }) => ({ seconds: seconds + 1 })), 1000)
		this.setState({ phase: 'talking' })
		this.say(this.props.rounds[0].lines, () => this.ask())
	}
	say([line, ...rest], whenDone) {
		this.setState(({ caption }) => ({ caption: line.text, previous: caption }))
		this.timer = setTimeout(() => {
			if (rest.length) {
				this.say(rest, whenDone)
			} else {
				whenDone()
			}
		}, readingTime(line.text) + 1000)
	}
	ask() {
		this.setState({ phase: 'choosing' })
		// She notices when it stays quiet, but there is no time limit
		this.timer = setTimeout(() => {
			this.setState(({ caption }) => ({ caption: 'Derp?', previous: caption }))
		}, NUDGE_AFTER)
	}
	choose(answer) {
		const { rounds, onAnswer } = this.props
		const { round } = this.state
		const nextRound = rounds[round + 1]
		clearTimeout(this.timer)
		this.setState({ phase: 'talking', answer })
		if (!nextRound) {
			onAnswer(answer)
		}
		this.say([...answer.replies, ...(nextRound ? nextRound.lines : [])], () => {
			if (nextRound) {
				this.setState({ round: round + 1 })
				this.ask()
			} else {
				clearInterval(this.clock)
				this.setState({ phase: 'ended' })
			}
		})
	}
	getStatus() {
		const { outgoing } = this.props
		const { phase, declined, seconds } = this.state
		switch (phase) {
			case 'ringing':
				return outgoing ? 'Calling…' : ['Incoming call', 'Calling again', 'Not giving up'][Math.min(declined, 2)]
			case 'missed':
				return 'Missed call'
			case 'ended':
				return 'Call ended'
			default:
				return `${pad(Math.floor(seconds / 60))}:${pad(seconds % 60)}`
		}
	}
	render({ time, rounds, outgoing, children }, { phase, round, caption, previous, answer }) {
		return (
			<section class={ `phone phone--${phase}` }>
				<p class="phone__time">{ time }</p>
				<div class="phone__avatar"><MrFluff /></div>
				<h1>Darlene</h1>
				<p class="phone__status">{ this.getStatus() }</p>

				{ (phase === 'talking' || phase === 'choosing') && (
					<div class="phone__captions">
						<p class="phone__previous" aria-hidden="true">{ previous }</p>
						<p class="phone__caption" aria-live="polite">{ caption }</p>
					</div>
				) }
				{ phase === 'choosing' && (
					<div class="phone__choices">
						{ rounds[round].answers.map(option => (
							<button onClick={ () => this.choose(option) }>{ option.text }</button>
						)) }
					</div>
				) }
				{ phase === 'ringing' && !outgoing && (
					<div class="phone__buttons">
						<button class="phone__decline" onClick={ () => this.decline() }>Decline</button>
						<button class="phone__accept" onClick={ () => this.pickUp() }>Accept</button>
					</div>
				) }
				{ phase === 'ended' && <div class="phone__end">{ children(answer) }</div> }
			</section>
		)
	}
}

function pad(number) {
	return String(number).padStart(2, '0')
}
