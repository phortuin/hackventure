import { Router } from 'preact-router'
import Start from './start'
import MailOne from './mail-1'
import BrowserOne from './browser-1'
import InboxScene from './inbox-scene'
import ChatScene from './chat-scene'
import Terminal from './terminal'
import inboxOne from '../content/inbox-1'
import inboxTwo from '../content/inbox-2'
import chatOne from '../content/chat-1'
import chatTwo from '../content/chat-2'
import chatThree from '../content/chat-3'
import chatFour from '../content/chat-4'
import chatFive from '../content/chat-5'
import { getGame, saveGame } from '../game'
import hashHistory from '../hash-history'

const history = import.meta.env.MODE === 'preview' ? hashHistory : undefined

// Remember the last scene, so the start screen can offer to continue there
function rememberScene({ url }) {
	if (url !== '/' && url !== getGame().scene) {
		saveGame({ scene: url })
	}
}

export default function App() {
	return (
		<Router history={ history } onChange={ rememberScene }>
			<Start exact path="/" />
			<MailOne exact path="/mail-1" />
			<BrowserOne exact path="/browser-1" />
			<InboxScene exact path="/browser-2" content={ inboxOne } />
			<ChatScene exact path="/chat-1" content={ chatOne } />
			<ChatScene exact path="/chat-2" content={ chatTwo } />
			<ChatScene exact path="/chat-3" content={ chatThree } />
			<InboxScene exact path="/browser-3" content={ inboxTwo } />
			<ChatScene exact path="/chat-4" content={ chatFour } />
			<ChatScene exact path="/chat-5" content={ chatFive } />
			<Terminal exact path="/terminal" />
		</Router>
	)
}
