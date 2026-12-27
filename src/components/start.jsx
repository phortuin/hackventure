import { getGame, resetGame } from '../game'

export default function Start() {
	const { scene } = getGame()
	return (
		<section>
			<h1 class="inverted">Your Mashbook set up is complete!</h1>
			<p class="inverted">Thanks for setting up your new Mashbook. Your e-mail account has been automatically verified and configured for you. Don’t hesitate to contact us for support at noreply@mashbook.com.</p>
			{ scene && <p><a class="inverted" href={ scene }>Continue where you left off</a></p> }
			<a class="inverted" href="/mail-1" onClick={ resetGame }>{ scene ? 'Start over' : 'You have new mail' }</a>
		</section>
	)
}
