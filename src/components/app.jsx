import { Router } from 'preact-router'
import Start from './start'
import MailOne from './mail-1'
import BrowserOne from './browser-1'
import BrowserTwo from './browser-2'
import ChatOne from './chat-1'
import Terminal from './terminal'
import { getGame, saveGame } from '../game'

// Remember the last scene, so the start screen can offer to continue there
function rememberScene({ url }) {
	if (url !== '/' && url !== getGame().scene) {
		saveGame({ scene: url })
	}
}

export default function App() {
	return (
		<Router onChange={ rememberScene }>
			<Start exact path="/" />
			<MailOne exact path="/mail-1" />
			<BrowserOne exact path="/browser-1" />
			<BrowserTwo exact path="/browser-2" />
			<ChatOne exact path="/chat-1" />
			<Terminal exact path="/terminal" />
		</Router>
	)
}
