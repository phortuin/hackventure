export const SERVER = '489.30.253.113'

// `when` decides if a file is there, based on the game so far (see src/game.js).
// The player can delete files, and copy them from the server to the Mashbook.

export const isActThree = game => Boolean(game.answers['phone-1'])

// Derp's Mashbook. It starts out clean, the rest is there because of Dicky's jobs.
export const localFiles = [
	{
		name: 'pw.txt',
		when: game => game.savedLogin,
		text: 'darlene.b@geemail.com:mrfluff123',
	},
	{
		name: 'trusted_hosts',
		when: game => game.trustedServer,
		text: `${SERVER} ssh-rsa Gmdnm9tUDbO9IDSwBK6TbQa+PXYPCPy6rbTrTtw7PHkccKrpp0yVhp`,
	},
	{
		// Dicky puts this here during the night
		name: 'derp_plan.txt',
		when: isActThree,
		text: [
			'MY EVIL PLAN',
			'by me, Derp McDerpface',
			'',
			'1. get into Darlene’s mail',
			'2. delete her files, because I am angry about my job',
			'3. nobody helped me with this',
			'',
			'greetings, Derp :)',
		].join('\n'),
	},
	{
		name: 'dad.jpg',
	},
]

// Dicky's server
export const serverFiles = [
	{
		name: 'cleanup',
		text: [
			'# cleans up the family cloud',
			'sign in as derp@mashbook   # NOT me',
			'delete /family/dicky/photos',
			'delete /family/darlene/recipes (old)',
		].join('\n'),
	},
	{
		name: 'list.txt',
		text: [
			'FINAL version',
			'',
			'1. D.',
			'2. T.',
			'3. the other T.',
			'4 to 11: boss can pick',
		].join('\n'),
	},
	{
		name: 'me_on_boat.jpg',
	},
	{
		// The proof, in act three
		name: 'boss_mail.txt',
		when: isActThree,
		text: [
			'From: Dicky',
			'Subject: the list',
			'',
			'Hey boss, you asked who we can miss over there. My top 11:',
			'',
			'1. Derp McDerpface',
			'2. Tom from support',
			'3. the other Tom',
			'4 to 11: whoever, you pick',
			'',
			'You didn’t get this from me :)',
			'D.',
		].join('\n'),
	},
	{
		// What was in Darlene's recipes folder
		name: 'darlene_files.zip',
		when: isActThree,
	},
]
