// Job two: have another look in Darlene's inbox
export default {
	id: 'chat-3',
	day: 'Tuesday 30 January',
	when: game => game.savedLogin,
	otherwise: '/chat-2',
	chats: [
		{ message: 'see? hacker :D', mine: false },
		{ message: 'ok while you’re at it', mine: false },
		{ message: 'can you check if she gets mail from people at work?', mine: false },
		{ message: 'you don’t have to do anything. just look', mine: false },
	],
	answers: [
		{
			id: 'fine',
			message: 'Fine. Just looking',
			replies: [
				{ message: 'legend', mine: false },
			],
		},
		{
			id: 'photos',
			message: 'What does that have to do with your photos?',
			replies: [
				{ message: 'nothing', mine: false },
				{ message: 'she’s telling people stuff about me. I just want to know what I’m up against', mine: false },
				{ message: 'you’d want to know too', mine: false },
			],
		},
		{
			id: 'priya',
			when: game => game.opened.includes('layoffs'),
			message: 'People at work? Like Priya?',
			replies: [
				{ message: 'who’s Priya', mine: false },
				{ message: 'oh, Priya from the third floor', mine: false },
				{ message: 'yeah. like Priya', mine: false },
			],
		},
	],
	next: { href: '/browser-3', text: 'Open Darlene’s inbox' },
}
