// The last mail. Every ending has a title, the mail headers and the text.

const TO = 'Derp <derp.meister@293.49.189.25>'

const endings = {
	deal: {
		title: 'Employee of the month',
		mail: {
			from: 'Dicky <dicky@geemail.com>',
			sent: 'Mon Feb 05 2018 08:58:00 GMT+0100 (CET)',
			to: TO,
			subject: 'Welcome to the team!!',
		},
		body: [
			{ text: 'Hey man! Your desk is the one next to mine. It just became free, don’t ask.' },
			{ text: 'Darlene doesn’t work over there anymore, by the way. Something about losing company files. Sad.' },
			{ text: 'Here’s your first job. The boss wants to know who else we can miss. Just make a list. Eleven names, any order, but think about who’s first ;)' },
			{ text: 'Thanks buddy. I owe you one.' },
		],
	},
	silent: {
		title: 'As good as new',
		mail: {
			from: 'Mashbook <noreply@mashbook.com>',
			sent: 'Thu Feb 01 2018 09:00:00 GMT+0100 (CET)',
			to: TO,
			subject: 'Someone asked about your Mashbook',
		},
		body: [
			{ text: 'Dear Derp McDerpface,' },
			{ text: 'Someone asked us who used your Mashbook between January 27 and January 31. We told them it was you. After all, your account has been automatically verified and configured for you.' },
			{ when: game => game.deleted.length > 0, text: 'We also saw that you deleted some files. No worries! We always keep a copy.' },
			{ text: 'You don’t have to do anything. They know where to find you.' },
			{ text: 'Don’t hesitate to contact us for support at noreply@mashbook.com.' },
		],
	},
	honest: {
		title: 'Your word against his',
		mail: {
			from: 'Darlene <darlene.b@geemail.com>',
			sent: 'Thu Feb 01 2018 14:20:00 GMT+0100 (CET)',
			to: TO,
			subject: 'lunch',
		},
		body: [
			{ text: 'Hi Derp,' },
			{ text: 'I told Priya everything. Priya believes you, and so do I. The boss would like to see it on paper.' },
			{ text: 'Dicky says he never had a server. By noon yesterday that was true.' },
			{ text: 'So nothing is going to happen, except that three people now know. It’s not much. It’s more than on Tuesday.' },
			{ text: 'Mr. Fluff says hi. He doesn’t, he’s a cat. But you can come and feed him sometime.' },
		],
	},
	proof: {
		title: 'Noodles',
		mail: {
			from: 'Darlene <darlene.b@geemail.com>',
			sent: 'Thu Feb 01 2018 14:20:00 GMT+0100 (CET)',
			to: TO,
			subject: 'Re: Re: Re: Re: Re: lunch thursday?',
		},
		body: [
			{ text: 'Hi Derp,' },
			{ text: 'Priya printed Dicky’s mail and put it on the boss’s desk, with some noodles on top so it wouldn’t blow away. Dicky was asked to come in at one. At five past one he was carrying a box.' },
			{ text: 'They’re doing the whole list again, all eleven names. No promises, but someone asked me for your number.' },
			{ when: game => game.copied.includes('darlene_files.zip'), text: 'And thanks for bringing back my three files. They’re in a new folder now, called “taxes”. Nobody will ever open that.' },
			{ when: game => !game.copied.includes('darlene_files.zip'), text: 'My three files are gone, but his own mail turned out to be enough.' },
			{ text: 'You still went through my mail, twice. I’ll be angry about that until Sunday. After that, Mr. Fluff needs someone to feed him.' },
			{ text: 'PS: my new password is not the name of a cat.' },
		],
	},
}

export function getEnding({ answers }) {
	if (answers['chat-6'] === 'deal') {
		return endings.deal
	}
	return {
		proof: endings.proof,
		honest: endings.honest,
		clean: endings.silent,
		silence: endings.silent,
	}[answers['phone-2']]
}
