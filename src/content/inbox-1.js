// Darlene's inbox, newest first.
// `action: 'verify'` puts the button in the mail that Dicky is after.
const mails = [
	{
		id: 'reset',
		from: 'Ample Cloud',
		address: 'noreply@amplecloud.com',
		sent: '27 Jan',
		subject: 'Reset your Family Account password',
		body: [
			'Hi Darlene,',
			'Someone (hopefully you!) asked to reset the password of your Ample Cloud Family Account.',
			'Is that right? Then verify it below. You are the owner of this account, so this changes the password for the whole family.',
		],
		action: 'verify',
	},
	{
		id: 'sign-in',
		from: 'Geemail Security',
		address: 'security@geemail.com',
		sent: '27 Jan',
		subject: 'New sign-in on a Mashbook near you',
		body: [
			'Hi Darlene,',
			'Your account was just used on a new Mashbook. The location is close to where you usually sign in, so this was probably you.',
			'If it was, you don’t have to do anything. We’ll keep the details of this device on file, just in case.',
		],
	},
	{
		id: 'cat',
		from: 'Purrscription Box',
		address: 'meow@purrscriptionbox.com',
		sent: '26 Jan',
		subject: 'Mr. Fluff, your January box is on its way! 🐟',
		body: [
			'Dear MR. FLUFF,',
			'This month: a salmon-scented mouse, a mouse-scented salmon, and a cardboard box. We know you only want the cardboard box.',
		],
	},
	{
		id: 'yoga',
		from: 'Downward Doug',
		address: 'doug@downwarddoug.com',
		sent: '26 Jan',
		subject: 'We miss you on the mat, Darlene',
		body: [
			'It has been 211 days since your last class.',
			'We’re not angry. Anger lives in the hips. Come back this week and your first hip is free.',
		],
	},
	{
		id: 'candles',
		from: 'Wick & Wonder',
		address: 'hello@wickandwonder.com',
		sent: '25 Jan',
		subject: 'LAST CHANCE: 70% off all candles',
		body: [
			'This is really, truly your last chance to get 70% off.',
			'Until tomorrow, when we’ll send you another last chance.',
		],
	},
	{
		id: 'layoffs',
		from: 'Priya',
		address: 'priya.n@geemail.com',
		sent: '25 Jan',
		subject: 'Re: Re: Re: lunch thursday?',
		body: [
			'Thursday works! The noodle place?',
			'And about that other thing, not on my work mail please. You were right. The list for the layoffs was done weeks before anyone here was asked. Eleven names, in the order they were sent to us. Derp was at the top, and nobody on our floor would have done that.',
			'It came from outside our office. I’m trying to find out who sent it. I’ll bring what I have on Thursday, don’t reply to this.',
		],
	},
	{
		id: 'candles-again',
		from: 'Wick & Wonder',
		address: 'hello@wickandwonder.com',
		sent: '24 Jan',
		subject: 'LAST CHANCE: 70% off all candles',
		body: [
			'This is really, truly your last chance to get 70% off.',
			'Until tomorrow, when we’ll send you another last chance.',
		],
	},
	{
		id: 'juice',
		from: 'Juicd',
		address: 'team@juicd.io',
		sent: '23 Jan',
		subject: 'We’re pivoting! 🚀',
		body: [
			'Hey Juicer,',
			'Starting today, Juicd is no longer a juice delivery service. We are a platform for juice.',
			'Your remaining 14 juices have been converted to JuiceCoin.',
		],
	},
	{
		id: 'socks',
		from: 'Sock of the Month Club',
		address: 'left@sockofthemonth.com',
		sent: '22 Jan',
		subject: 'Your sock has shipped',
		body: [
			'Good news! Your January sock is on its way.',
			'Customers often ask when the other one comes. That’s February.',
		],
	},
]

export default {
	id: 'browser-2',
	when: game => game.signedIn,
	otherwise: '/browser-1',
	mails,
	// When this is true, Dicky's next message comes in
	isDone: game => game.verified,
	next: '/chat-1',
}
