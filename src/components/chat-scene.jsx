import Chat from './chat'
import Redirect from './redirect'
import Links from './links'
import { allowed, getGame, saveAnswer, resetGame } from '../game'

// Plays one of the chats in src/content
export default function ChatScene({ content }) {
	const { id, day, chats, answers, end, next } = content
	if (!allowed(content)) {
		return <Redirect key={ content.otherwise } to={ content.otherwise } />
	}
	return (
		<Chat
			key={ id }
			day={ day }
			chats={ chats.filter(allowed) }
			answers={ answers.filter(allowed) }
			answer={ answers.find(answer => answer.id === getGame().answers[id]) }
			onAnswer={ answer => saveAnswer(id, answer.id) }>
			{ answer => [
				end && <p>{ end }</p>,
				<Links links={ answer.next || next } />,
				end && <p><a href="/" onClick={ resetGame }>Play again</a></p>
			] }
		</Chat>
	)
}
