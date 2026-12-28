// How a chat works:
// - `when` decides if something is shown, based on the game so far (see src/game.js).
//   It works for a whole chat, a message in `chats` and an answer.
//   If the whole chat isn't allowed yet, the player goes to `otherwise`.
// - `chats` runs up to a question, the player picks one of `answers`,
//   Dicky replies, and then the link in `next` shows up.

// The first chat with Dicky. It runs up to a question, then the player answers.
const chats = [
	{ message: 'hey', mine: false },
	{ message: 'Derp', mine: false },
	{ message: 'everything ok?', mine: false },
	{ message: 'I got your message. seems like everything worked out, right?', mine: false },
	{ message: 'Ok', mine: true },
	{ message: 'cool', mine: false },
	{ message: 'did you see other interesting stuff?', mine: false },
]

const cliffhanger = [
	{ message: 'We have to move forward though. I got lots more work for you', mine: false },
]

const answers = [
	{
		id: 'nothing',
		message: 'No I don’t think so, might have missed something but her inbox was mostly marketing stuff',
		replies: [
			{ message: 'yeah, she always subscribes to everything 🙄', mine: false },
			...cliffhanger,
		],
	},
	{
		id: 'ask',
		message: 'Like what? Thought this was about your photos',
		replies: [
			{ message: 'it is', mine: false },
			{ message: 'just curious man. she talks about people', mine: false },
			{ message: 'forget I asked :)', mine: false },
			...cliffhanger,
		],
	},
	{
		id: 'told',
		when: game => game.opened.includes('layoffs'),
		message: 'There was a mail about the layoffs. My name was at the top of some list',
		replies: [
			{ message: 'huh', mine: false },
			{ message: 'who sent her that?', mine: false },
			{ message: 'never mind. people talk so much crap after layoffs, don’t let it get to you', mine: false },
			{ message: 'and don’t mention it to her ok? she’ll know you were in there', mine: false },
			...cliffhanger,
		],
	},
]

export default {
	id: 'chat-1',
	day: 'Saturday 27 January',
	when: game => game.verified,
	otherwise: '/browser-2',
	chats,
	answers,
	end: 'End of act one',
	next: { href: '/chat-2', text: 'Continue to act two' },
}
