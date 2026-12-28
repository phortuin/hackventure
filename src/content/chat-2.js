// Job one: put Darlene's login on the Mashbook
const job = [
	{ message: 'just don’t keep it in your mail. put it on your mashbook, much safer', mine: false },
	{ message: 'open the terminal and type savepw', mine: false },
	{ message: 'that’s all', mine: false },
]

export default {
	id: 'chat-2',
	day: 'Tuesday 30 January',
	when: game => game.answers['chat-1'],
	otherwise: '/chat-1',
	chats: [
		{ message: 'yo Derp', mine: false },
		{ when: game => game.answers['chat-1'] === 'told', message: 'not still thinking about that list are you? HR is always a mess', mine: false },
		{ message: 'photo thing is going great. but Ample Cloud wants to check a few more times if it’s really her', mine: false },
		{ message: 'so we might need her mail again this week', mine: false },
		{ message: 'you still have the login, right?', mine: false },
	],
	answers: [
		{
			id: 'yes',
			message: 'Yeah, it’s in the mail you sent me',
			replies: [
				{ message: 'perfect', mine: false },
				...job,
			],
		},
		{
			id: 'rather-not',
			message: 'I’d rather not go in there again',
			replies: [
				{ message: 'I get it. feels weird', mine: false },
				{ message: 'but you’re already in man. going in twice is not worse than once', mine: false },
				...job,
			],
		},
	],
	next: { href: '/terminal', text: 'Open the terminal' },
}
