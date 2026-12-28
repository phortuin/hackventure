import inboxOne from './inbox-1'

// What came in since act one, newest first. The older mails are still below it.
const newMails = [
	{
		id: 'still-you',
		from: 'Geemail Security',
		address: 'security@geemail.com',
		sent: '30 Jan',
		subject: 'Still you?',
		body: [
			'Hi Darlene,',
			'That Mashbook near you is back in your account. We’re pretty sure it’s fine.',
			'Is it not fine? Then use the “This wasn’t me” button, which we removed in our latest redesign.',
		],
	},
	{
		id: 'candles-more',
		from: 'Wick & Wonder',
		address: 'hello@wickandwonder.com',
		sent: '30 Jan',
		subject: 'We were wrong. THIS is your last chance: 75% off',
		body: [
			'Last week we told you it was your last chance. We’re sorry. We didn’t know what last meant.',
			'We do now. 75% off all candles, until we think of something else.',
		],
	},
	{
		id: 'folder',
		from: 'Ample Cloud',
		address: 'noreply@amplecloud.com',
		sent: '29 Jan',
		subject: 'You added a folder to your Family Account',
		body: [
			'Hi Darlene,',
			'You added the folder “recipes (old)” with 3 files.',
			'Only you can open it. The rest of your family can see that it’s there, because sharing is caring.',
		],
	},
	{
		id: 'priya-author',
		from: 'Priya',
		address: 'priya.n@geemail.com',
		sent: '29 Jan',
		subject: 'Re: Re: Re: Re: lunch thursday?',
		body: [
			'I know I said Thursday, but this can’t wait.',
			'The list was a document, and documents remember who made them. No full name, just “D.”, and it’s from the other office. Does that ring a bell? Because it does here.',
			'I sent you the files. Please keep them somewhere that isn’t work, in a folder with a really boring name. They’re the only copies, mine are gone since this morning.',
			'Still noodles on Thursday. I’m having the dumplings.',
		],
	},
	{
		id: 'juice-end',
		from: 'Juicd',
		address: 'team@juicd.io',
		sent: '28 Jan',
		subject: 'Our incredible journey 💔',
		body: [
			'Hey Juicer,',
			'After six amazing days as a platform, Juicd is shutting down.',
			'Your JuiceCoin can be exchanged for juice at any shop that sells juice, using money.',
		],
	},
]

export default {
	id: 'browser-3',
	when: game => game.answers['chat-3'],
	otherwise: '/chat-3',
	mails: [...newMails, ...inboxOne.mails],
	// Dicky gets impatient as soon as you've read something new
	isDone: game => newMails.some(({ id }) => game.opened.includes(id)),
	next: '/chat-4',
}
