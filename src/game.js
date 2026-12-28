// Everything the game remembers about the player, kept in the browser
const KEY = 'hackventure'

const newGame = {
	scene: null, // last visited url
	signedIn: false, // into Darlene's Geemail
	opened: [], // ids of the mails read in Darlene's inbox
	verified: false, // confirmed the Ample Cloud reset for Dicky
	answers: {}, // what Derp told Dicky, as the answer id per chat id
	savedLogin: false, // pw.txt is on the Mashbook
	trustedServer: false, // Dicky's server is in trusted_hosts
	filesRead: [], // names of the files shown with `cat`
	copied: [], // names of the files copied from Dicky's server
	deleted: [], // names of the files removed from the Mashbook
	cleanup: null, // Dicky's script: 'run', or 'skipped' when leaving without running it
}

let game = load()

function load() {
	try {
		const { answer, ...saved } = JSON.parse(localStorage.getItem(KEY)) || {}
		// Games saved before act two only had one answer
		const answers = answer ? { 'chat-1': answer } : {}
		return { ...newGame, answers, ...saved }
	} catch (err) {
		return { ...newGame }
	}
}

export function getGame() {
	return game
}

export function saveGame(changes) {
	game = { ...game, ...changes }
	try {
		localStorage.setItem(KEY, JSON.stringify(game))
	} catch (err) {
		// No storage available: the game still works until the page is closed
	}
	return game
}

export function saveAnswer(id, answer) {
	return saveGame({ answers: { ...game.answers, [id]: answer } })
}

// Content can have a `when` that decides if it's there, based on the game so far
export function allowed({ when }) {
	return !when || Boolean(when(game))
}

export function resetGame() {
	return saveGame(newGame)
}
