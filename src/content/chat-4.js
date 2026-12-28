import inboxTwo from './inbox-2'
import { SERVER } from './files'

// Job three: run the cleanup script on Dicky's server
const job = [
	{ message: 'ok last job. promise', mine: false },
	{ message: 'there’s a script on my server that takes my photos out of the family cloud', mine: false },
	{ message: `in your terminal, type ssh ${SERVER}`, mine: false },
	{ message: 'if it asks something, say yes', mine: false },
	{ message: 'then type run cleanup', mine: false },
	{ message: 'and ignore the other files, it’s a mess in there :)', mine: false },
]

export default {
	id: 'chat-4',
	day: 'Tuesday 30 January',
	when: inboxTwo.isDone,
	otherwise: '/browser-3',
	chats: [
		{ message: 'and?', mine: false },
		{ message: 'anyone from work in there?', mine: false },
	],
	answers: [
		{
			id: 'nothing',
			message: 'Nope. Just candles and juice',
			replies: [
				{ message: 'good', mine: false },
				{ message: 'good good', mine: false },
				...job,
			],
		},
		{
			id: 'recipes',
			when: game => game.opened.includes('folder'),
			message: 'Only something about a folder with old recipes',
			replies: [
				{ message: 'recipes?', mine: false },
				{ message: 'she burns toast', mine: false },
				{ message: 'yeah I saw that folder. thanks, that helps', mine: false },
				...job,
			],
		},
		{
			id: 'told',
			when: game => game.opened.includes('priya-author'),
			message: 'Priya found out that someone called D. made the layoff list',
			replies: [
				{ message: 'lots of people start with a D', mine: false },
				{ message: 'Darlene for example', mine: false },
				{ message: 'Derp for example :)', mine: false },
				...job,
			],
		},
	],
	next: { href: '/terminal', text: 'Open the terminal' },
}
