// Dicky's offer. Taking it ends the story, otherwise the player still calls Darlene.
const callDarlene = [
	{ href: '/phone-2', text: 'Call Darlene' },
	{ href: '/terminal', text: 'Back to the terminal' },
]

export default {
	id: 'chat-6',
	day: 'Wednesday 31 January',
	when: game => game.answers['phone-1'] && game.filesRead.includes('derp_plan.txt'),
	otherwise: '/terminal',
	chats: [
		{ message: 'morning! slept well?', mine: false },
		{ message: 'if Darlene calls, don’t pick up. she gets dramatic', mine: false },
		{ message: 'thing is, her files are gone and it’s all in your name. looks bad man', mine: false },
		{ message: 'but good news. my office is hiring :)', mine: false },
		{ message: 'you say you did it alone, I tell my boss you’re a great guy. deal?', mine: false },
	],
	answers: [
		{
			id: 'deal',
			message: 'Deal. I did it alone',
			replies: [
				{ message: 'knew you were smart', mine: false },
				{ message: 'see you monday', mine: false },
			],
			next: { href: '/mail-2', text: 'You have new mail' },
		},
		{
			id: 'no',
			message: 'No. I’m calling Darlene',
			replies: [
				{ message: 'and tell her what?', mine: false },
				{ message: 'read your own plan. it has your name on it and everything', mine: false },
				{ message: 'you’ve got nothing with MY name on it', mine: false },
			],
			next: callDarlene,
		},
		{
			id: 'proof',
			when: game => game.copied.includes('boss_mail.txt'),
			message: 'You left your connection open. I have your mail to the boss',
			replies: [
				{ message: 'what mail', mine: false },
				{ message: 'oh', mine: false },
				{ message: 'ok let’s all stay calm', mine: false },
				{ message: 'do you want the boat? you can have the boat', mine: false },
			],
			next: callDarlene,
		},
	],
}
