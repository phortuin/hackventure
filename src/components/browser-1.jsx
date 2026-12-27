import { Component } from 'preact'
import { route } from 'preact-router'
import Browser from './browser'
import { saveGame } from '../game'

export default class BrowserOne extends Component {
	constructor(props) {
		super(props)
		this.state = { wrong: false }
	}
	handleForm(event) {
		event.preventDefault()
		if (this.password.value === 'mrfluff123') {
			saveGame({ signedIn: true })
			route('/browser-2')
		} else {
			this.password.value = ''
			this.password.focus()
			this.setState({ wrong: true })
		}
	}
	render(props, { wrong }) {
		return (
			<section>
				<Browser title="Geemail">
					<form onSubmit={ this.handleForm.bind(this) }>
						<h1>Geemail</h1>
						<ul>
							<li class="form__user">
								<h2>Welcome back, Darlene</h2>
								<p>darlene.b@geemail.com</p>
							</li>
							<li class="form__field">
								<label for="password">Enter your password</label>
								<input id="password" ref={ el => { this.password = el } } type="password" />
								{ wrong && <p class="form__error" role="alert">Wrong password. Try again.</p> }
							</li>
							<li>
								<button>Sign in</button>
							</li>
						</ul>
					</form>
				</Browser>
				<p class="scene-back"><a class="inverted" href="/mail-1">← Back to Dicky’s mail</a></p>
			</section>
		)
	}
}
