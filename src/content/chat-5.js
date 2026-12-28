// The end of act two. The player ran Dicky's script, or left without running it.
const didRun = game => game.cleanup === 'run'
const didSkip = game => game.cleanup === 'skipped'

const cliffhanger = [
	{ message: 'oh and leave your mashbook on tonight ok?', mine: false },
	{ message: 'updates :)', mine: false },
]

const doesItHimself = { message: 'no problem. you trusted my server, so I can do it from here', mine: false }

export default {
	id: 'chat-5',
	day: 'Tuesday 30 January',
	when: game => game.cleanup,
	otherwise: '/chat-4',
	chats: [
		{ when: didRun, message: 'just saw it come through. you’re the best man', mine: false },
		{ when: didRun, message: 'you didn’t look at the other stuff in there, did you?', mine: false },
		{ when: didSkip, message: 'that was quick', mine: false },
		{ when: didSkip, message: 'did you run it?', mine: false },
	],
	answers: [
		{
			id: 'obeyed',
			when: didRun,
			message: 'No, just did what you said',
			replies: [
				{ message: 'that’s what I like about you', mine: false },
				...cliffhanger,
			],
		},
		{
			id: 'recipes',
			when: didRun,
			message: 'It deleted something of Darlene’s too. Recipes',
			replies: [
				{ message: 'did it?', mine: false },
				{ message: 'well, technically you did', mine: false },
				{ message: 'relax, it’s recipes. nobody calls the cops over a lasagna', mine: false },
				...cliffhanger,
			],
		},
		{
			id: 'lied',
			when: didSkip,
			message: 'Yep, all done',
			replies: [
				{ message: 'weird. it says here you didn’t', mine: false },
				doesItHimself,
				...cliffhanger,
			],
		},
		{
			id: 'refused',
			when: didSkip,
			message: 'No. What does it really do?',
			replies: [
				{ message: 'you ask a lot of questions for someone without a job', mine: false },
				doesItHimself,
				...cliffhanger,
			],
		},
		{
			id: 'confronted',
			when: game => game.filesRead.includes('list.txt'),
			message: 'There’s a list on your server. Who’s D.?',
			replies: [
				{ message: 'I said ignore the other files', mine: false },
				{ message: 'it’s for my birthday. D. is me, obviously', mine: false },
				{ message: 'you’re on the list too, don’t worry :)', mine: false },
				...cliffhanger,
			],
		},
	],
	end: 'End of act two',
	next: { href: '/phone-1', text: 'Continue to act three' },
}
