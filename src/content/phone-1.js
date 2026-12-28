// Darlene calls. Works like a chat (see chat-1.js), but in rounds:
// after each round of `lines` the player picks one of `answers`.
export default {
	id: 'phone-1',
	time: 'Wednesday 31 January, 07:48',
	when: game => game.answers['chat-5'],
	otherwise: '/chat-5',
	rounds: [
		{
			lines: [
				{ text: 'Derp? It’s Darlene.' },
				{ text: 'Yes, that Darlene. We shared a desk for two years. You fed my cat.' },
				{ text: 'Geemail says someone’s been in my mail all week, on a new Mashbook.' },
				{ text: 'It’s called “Derp’s Mashbook”.' },
			],
			answers: [
				{ id: 'explain', text: 'I can explain', replies: [{ text: 'I really hope so.' }] },
				{ id: 'deny', text: 'Lots of people are called Derp', replies: [{ text: 'Nobody is called Derp, Derp.' }] },
				{ id: 'silence', text: '(say nothing)', replies: [{ text: 'I can hear you breathing.' }] },
			],
		},
		{
			lines: [
				{ text: 'My recipes folder is gone. Ample Cloud says derp@mashbook deleted it.' },
				{ when: game => game.cleanup === 'run', text: 'Last night, while I was brushing my teeth.' },
				{ when: game => game.cleanup === 'skipped', text: 'At a quarter past three. In the middle of the night.' },
				{ text: 'There were no recipes in it, Derp. I burn toast.' },
				{ text: 'It was about the layoffs. You were number one on that list, and nobody could tell me why.' },
				{ text: 'I was trying to get your job back.' },
			],
			answers: [
				{
					id: 'dicky',
					text: 'Dicky asked me for a favour',
					replies: [{ text: 'Dicky.' }, { text: 'Of course it was Dicky.' }],
				},
				{
					id: 'asleep',
					when: game => game.cleanup === 'skipped',
					text: 'At three I was asleep. That wasn’t me',
					replies: [{ text: 'Then who was on your Mashbook at three?' }],
				},
				{
					id: 'for-me',
					text: 'You did that for me?',
					replies: [{ text: 'You looked after Mr. Fluff for three summers. He bites everyone else.' }],
				},
				{
					id: 'silence',
					text: '(say nothing)',
					replies: [{ text: 'Fine. Then just listen.' }],
				},
			].map(answer => ({
				...answer,
				replies: [
					...answer.replies,
					{ text: 'Go and look at your Mashbook. If Dicky was in there, he left a mess. He always does.' },
					{ text: 'And call me back before lunch. After that, I’m calling someone else.' },
				],
			})),
		},
	],
	next: { href: '/terminal', text: 'Open the terminal' },
}
