import Chat from './chat'
import Redirect from './redirect'
import { opening, answers } from '../content/chat-1'
import { getGame, saveGame, resetGame } from '../game'

export default function ChatOne() {
	const { verified, opened, answer } = getGame()
	if (!verified) {
		return <Redirect to="/browser-2" />
	}
	return (
		<Chat
			chats={ opening }
			answers={ answers.filter(({ needs }) => !needs || opened.includes(needs)) }
			answer={ answers.find(({ id }) => id === answer) }
			onAnswer={ ({ id }) => saveGame({ answer: id }) }>
			<p>End of act one</p>
			<a href="/" onClick={ resetGame }>Play again</a>
		</Chat>
	)
}
