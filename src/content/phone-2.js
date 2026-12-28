// Derp calls Darlene back. The answer decides the ending (see endings.js).
const hasProof = game => game.copied.includes('boss_mail.txt')
const isClean = game => ['pw.txt', 'derp_plan.txt'].every(name => game.deleted.includes(name))

export default {
	id: 'phone-2',
	time: 'Wednesday 31 January, 11:56',
	outgoing: true,
	when: game => game.answers['phone-1'],
	otherwise: '/phone-1',
	rounds: [
		{
			lines: [
				{ text: 'Four minutes to lunch. You like it exciting.' },
				{ text: 'So. What did you find?' },
			],
			answers: [
				{
					id: 'proof',
					when: hasProof,
					text: 'Dicky set us both up. I have the mail that proves it',
					replies: [
						{ text: 'Read it to me.' },
						{ text: '…' },
						{ text: '“You didn’t get this from me.” Smiley face. That’s him.' },
						{ text: 'Send it to me and Priya. And Derp? Stay out of my mail.' },
					],
				},
				{
					id: 'honest',
					text: 'It was me. Dicky asked, and I didn’t ask enough questions',
					replies: [
						{ text: 'Thank you. That can’t have been easy to say.' },
						{ text: 'I believe you. But it’s your word against his, and he’s the one with a job.' },
					],
				},
				{
					id: 'clean',
					when: isClean,
					text: 'Nothing. My Mashbook is clean',
					replies: [
						{ text: 'Clean.' },
						{ text: 'It was clean on Saturday, Derp. Now it’s just empty.' },
					],
				},
				{
					id: 'later',
					undecided: true,
					when: game => !hasProof(game),
					text: 'Give me a minute. I want to look again',
					replies: [
						{ text: 'Look at everything. Also at who else was there.' },
					],
					next: { href: '/terminal', text: 'Back to the terminal' },
				},
				{
					id: 'silence',
					text: '(say nothing)',
					replies: [
						{ text: 'OK.' },
						{ text: 'That’s an answer too.' },
					],
				},
			],
		},
	],
	next: { href: '/mail-2', text: 'You have new mail' },
}
