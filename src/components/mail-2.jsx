import Mail from './mail'
import Redirect from './redirect'
import { getEnding } from '../content/endings'
import { allowed, getGame, saveGame, resetGame } from '../game'

// The last mail, which depends on how the story ended
export default function MailTwo() {
	const ending = getEnding(getGame())
	if (!ending) {
		return <Redirect to="/phone-2" />
	}
	return (
		<Mail { ...ending.mail }>
			{ ending.body.filter(allowed).map(({ text }) => <p>{ text }</p>) }
			<div class="mail__end">
				<h2>The end: { ending.title }</h2>
				<p>This is one of four endings.</p>
				<p><a href="/terminal" onClick={ tryAgain }>Go back to Wednesday morning</a></p>
				<p><a href="/" onClick={ resetGame }>Play again from the start</a></p>
			</div>
		</Mail>
	)
}

function tryAgain() {
	const { 'chat-6': dicky, 'phone-2': darlene, ...answers } = getGame().answers
	saveGame({ answers })
}
