// Everything the game remembers about the player, kept in the browser
const KEY = 'hackventure'

const newGame = {
	scene: null, // last visited url
	signedIn: false, // into Darlene's Geemail
	opened: [], // ids of the mails read in Darlene's inbox
	verified: false, // confirmed the Ample Cloud reset for Dicky
	answer: null, // what Derp told Dicky about the inbox
}

let game = load()

function load() {
	try {
		return { ...newGame, ...JSON.parse(localStorage.getItem(KEY)) }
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

export function resetGame() {
	return saveGame(newGame)
}
