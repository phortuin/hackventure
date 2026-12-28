import { Component } from 'preact'
import Browser from './browser'
import Redirect from './redirect'
import Notification from './notification'
import { getGame, saveGame } from '../game'

// Shows one of the inboxes in src/content
export default function InboxScene({ content }) {
	if (!content.when(getGame())) {
		return <Redirect key={ content.otherwise } to={ content.otherwise } />
	}
	return <Inbox key={ content.id } content={ content } />
}

class Inbox extends Component {
	constructor(props) {
		super(props)
		this.state = { current: null }
	}
	openMail(mail) {
		const { opened } = getGame()
		if (!opened.includes(mail.id)) {
			saveGame({ opened: [...opened, mail.id] })
		}
		this.setState({ current: mail })
	}
	verify() {
		saveGame({ verified: true })
		this.forceUpdate()
	}
	render({ content }, { current }) {
		const { opened, verified } = getGame()
		return (
			<div class="inbox-scene">
				<Browser title="Geemail – darlene.b@geemail.com">
					{ current
						? <InboxMail
							mail={ current }
							verified={ verified }
							onVerify={ () => this.verify() }
							onBack={ () => this.setState({ current: null }) } />
						: <InboxList mails={ content.mails } opened={ opened } onOpen={ mail => this.openMail(mail) } />
					}
				</Browser>
				<div role="status">
					{ content.isDone(getGame()) && <Notification href={ content.next } /> }
				</div>
			</div>
		)
	}
}

function InboxList({ mails, opened, onOpen }) {
	return (
		<div class="inbox">
			<h1>Inbox</h1>
			<ul>
				{ mails.map(mail => (
					<li key={ mail.id }>
						<button
							class={ opened.includes(mail.id) ? 'inbox__row' : 'inbox__row inbox__row--unread' }
							onClick={ () => onOpen(mail) }>
							<span class="inbox__from">{ mail.from }</span>
							<span class="inbox__subject">{ mail.subject }</span>
							<span class="inbox__sent">{ mail.sent }</span>
						</button>
					</li>
				)) }
			</ul>
		</div>
	)
}

function InboxMail({ mail, verified, onVerify, onBack }) {
	return (
		<article class="inbox">
			<button class="inbox__back" onClick={ onBack }>← Inbox</button>
			<h2>{ mail.subject }</h2>
			<p class="inbox__meta">{ mail.from } &lt;{ mail.address }&gt;, { mail.sent }</p>
			{ mail.body.map(text => <p>{ text }</p>) }
			{ mail.action === 'verify' && (verified
				? <p><strong>Verified. The password can now be changed.</strong></p>
				: <button onClick={ onVerify }>Yes, this was me</button>
			) }
		</article>
	)
}
