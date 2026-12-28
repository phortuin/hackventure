import Phone from './phone'
import Redirect from './redirect'
import Links from './links'
import { allowed, getGame, saveAnswer } from '../game'

// Plays one of the calls in src/content
export default function PhoneScene({ content }) {
	const { id, time, outgoing, rounds, next } = content
	if (!allowed(content)) {
		return <Redirect key={ content.otherwise } to={ content.otherwise } />
	}
	const { answers } = rounds[rounds.length - 1]
	return (
		<Phone
			key={ id }
			time={ time }
			outgoing={ outgoing }
			rounds={ rounds.map(({ lines, answers }) => ({
				lines: lines.filter(allowed),
				answers: answers.filter(allowed)
			})) }
			answer={ answers.find(answer => answer.id === getGame().answers[id]) }
			onAnswer={ answer => !answer.undecided && saveAnswer(id, answer.id) }>
			{ answer => <Links links={ answer.next || next } /> }
		</Phone>
	)
}
