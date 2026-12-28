import Chat from './chat'
import Redirect from './redirect'
import { getGame, saveGame, resetGame } from '../game'

const allowed = ({ when }) => !when || when(getGame())

// Plays one of the chats in src/content
export default function ChatScene({ content }) {
	const { id, day, chats, answers, end, next } = content
	const given = getGame().answers
	if (!allowed(content)) {
		return <Redirect key={ content.otherwise } to={ content.otherwise } />
	}
	return (
		<Chat
			key={ id }
			day={ day }
			chats={ chats.filter(allowed) }
			answers={ answers.filter(allowed) }
			answer={ answers.find(answer => answer.id === given[id]) }
			onAnswer={ answer => saveGame({ answers: { ...getGame().answers, [id]: answer.id } }) }>
			{ end && <p>{ end }</p> }
			{ next && <p><a href={ next.href }>{ next.text }</a></p> }
			{ end && <p><a href="/" onClick={ resetGame }>Play again</a></p> }
		</Chat>
	)
}
