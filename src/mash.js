import { localFiles, serverFiles, isActThree, SERVER } from './content/files'
import { allowed, getGame, saveGame } from './game'

// Runs one line of input. `session` is where the player is in the terminal:
//   server: connected to Dicky's server
//   asking: about to answer whether to trust that server
// Returns the output and the new session.
export default function mash(input, session) {
	const [command = '', ...args] = input.trim().split(/\s+/)
	const word = command.toLowerCase()
	const arg = args.join(' ')

	if (session.asking) {
		return answerTrust(word)
	}
	if (!word) {
		return { output: '', session }
	}
	const commands = session.server ? serverCommands : localCommands()
	const result = Object.hasOwn(commands, word)
		? commands[word](arg)
		: `-mash: ${command}: command not found`
	return typeof result === 'string' ? { output: result, session } : result
}

function localCommands() {
	const { answers } = getGame()
	const actThree = isActThree(getGame())
	return {
		help: () => help([
			answers['chat-2'] && ['savepw', 'save your last used login'],
			answers['chat-4'] && ['ssh [address]', 'connect to a server'],
			actThree && ['history', 'show who did what'],
			actThree && ['rm [file]', 'delete a file'],
		]),
		...fileCommands(getLocalFiles),
		// Commands only exist once Dicky has told you about them
		...(answers['chat-2'] && { savepw }),
		...(answers['chat-4'] && { ssh }),
		...(actThree && { history, rm }),
	}
}

const serverCommands = {
	help: () => help([
		['run [file]', 'run a script'],
		['copy [file]', 'copy a file to your Mashbook'],
		['exit', 'disconnect'],
	]),
	...fileCommands(getServerFiles),
	run,
	copy,
	exit,
}

function help(extra) {
	const lines = [
		['ls', 'list files'],
		['help', 'show this help text'],
		['cat [file]', 'show text file contents'],
		...extra.filter(Boolean),
	]
	return [
		'Mash v0.9.9r392',
		'Some useful mash commands are:',
		'',
		...lines.map(([name, text]) => `  ${name.padEnd(15)}${text}`),
	].join('\n')
}

function getServerFiles() {
	return serverFiles.filter(allowed)
}

function getLocalFiles() {
	const { copied, deleted } = getGame()
	return [
		...localFiles.filter(allowed).filter(({ name }) => !deleted.includes(name)),
		...serverFiles.filter(({ name }) => copied.includes(name)),
	]
}

function findFile(files, arg) {
	return files.find(({ name }) => name === arg.toLowerCase())
}

function missing(word, arg) {
	return `-${word}: ${arg}: No such file or directory`
}

function fileCommands(getFiles) {
	return {
		ls(arg) {
			if (!arg) {
				return getFiles().map(({ name }) => name).join('     ')
			}
			return findFile(getFiles(), arg)?.name || missing('ls', arg)
		},
		cat(arg) {
			const file = findFile(getFiles(), arg)
			if (!arg) {
				return 'Usage: cat [file name]'
			}
			if (!file) {
				return missing('cat', arg)
			}
			const { filesRead } = getGame()
			if (!filesRead.includes(file.name)) {
				saveGame({ filesRead: [...filesRead, file.name] })
			}
			return file.text || `-cat: ${arg}: can’t parse binary file`
		},
	}
}

function savepw() {
	if (getGame().savedLogin) {
		return 'Nothing new to save'
	}
	saveGame({ savedLogin: true })
	return 'Saved 1 login to pw.txt\nMash does not recommend this.'
}

function ssh(arg) {
	if (!arg) {
		return 'Usage: ssh [address]'
	}
	if (arg !== SERVER) {
		return `-ssh: ${arg}: could not find this server`
	}
	const { answers, trustedServer, deleted } = getGame()
	const actThree = isActThree(getGame())
	if (answers['chat-5'] && !actThree) {
		return `-ssh: ${arg}: connection refused`
	}
	if (trustedServer && !deleted.includes('trusted_hosts')) {
		return connect(actThree ? 'Using the connection that is still open.\n' : '')
	}
	return {
		output: `Mash doesn’t know ${SERVER}.\nIf you trust it, it can also connect to you.\nTrust this server? (yes/no)`,
		session: { asking: true },
	}
}

function answerTrust(word) {
	if (word === 'yes' || word === 'y') {
		saveGame({
			trustedServer: true,
			deleted: getGame().deleted.filter(name => name !== 'trusted_hosts'),
		})
		return connect('Added to trusted_hosts.\n')
	}
	if (word === 'no' || word === 'n') {
		return { output: 'Not connected.', session: {} }
	}
	return { output: 'Please type yes or no', session: { asking: true } }
}

function connect(before = '') {
	return {
		output: `${before}Connected to ${SERVER}. Type help for a list of commands.`,
		session: { server: true },
	}
}

function run(arg) {
	if (!arg) {
		return 'Usage: run [file name]'
	}
	if (arg.toLowerCase() !== 'cleanup') {
		return `-run: ${arg}: not a script`
	}
	// In act three, Dicky has already run it himself
	if (getGame().cleanup === 'run' || isActThree(getGame())) {
		return 'Nothing left to delete'
	}
	saveGame({ cleanup: 'run' })
	return [
		'Signed in to Ample Cloud as derp@mashbook',
		'Deleting /family/dicky/photos ... 2314 files',
		'Deleting /family/darlene/recipes (old) ... 3 files',
		'Done. This can’t be undone.',
	].join('\n')
}

function copy(arg) {
	if (!arg) {
		return 'Usage: copy [file name]'
	}
	const file = findFile(getServerFiles(), arg)
	if (!file) {
		return missing('copy', arg)
	}
	const { copied } = getGame()
	if (!copied.includes(file.name)) {
		saveGame({ copied: [...copied, file.name] })
	}
	return `Copied ${file.name} to /Users/derp`
}

function rm(arg) {
	if (!arg) {
		return 'Usage: rm [file name]'
	}
	const file = findFile(getLocalFiles(), arg)
	if (!file) {
		return missing('rm', arg)
	}
	if (file.name === 'dad.jpg') {
		return 'Mash won’t do that. It’s your dad.'
	}
	const { copied, deleted } = getGame()
	if (copied.includes(file.name)) {
		saveGame({ copied: copied.filter(name => name !== file.name) })
	} else {
		saveGame({ deleted: [...deleted, file.name] })
	}
	return `Deleted ${file.name}`
}

function history() {
	const { cleanup } = getGame()
	return [
		'Tue 21:19  derp   savepw',
		`Tue 21:34  derp   ssh ${SERVER}`,
		cleanup === 'run' && 'Tue 21:36  derp   run cleanup',
		`Wed 03:12  dicky  connected from ${SERVER}`,
		'Wed 03:13  dicky  write derp_plan.txt',
		cleanup !== 'run' && 'Wed 03:15  dicky  run cleanup (as derp)',
		'Wed 03:16  dicky  left, connection still open',
	].filter(Boolean).join('\n')
}

function exit() {
	if (!getGame().cleanup) {
		saveGame({ cleanup: 'skipped' })
	}
	return { output: `Connection to ${SERVER} closed.`, session: {} }
}
