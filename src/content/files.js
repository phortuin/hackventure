export const SERVER = '489.30.253.113'

// `when` decides if a file is there, based on the game so far (see src/game.js)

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
		name: 'me_on_boat.jpg',
	},
]
