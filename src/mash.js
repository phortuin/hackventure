import { localFiles, serverFiles, SERVER } from './content/files'
import { getGame, saveGame } from './game'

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
	return {
		help: () => help([
			answers['chat-2'] && ['savepw', 'save your last used login'],
			answers['chat-4'] && ['ssh [address]', 'connect to a server'],
		]),
		...fileCommands(localFiles),
		// Commands only exist once Dicky has told you about them
		...(answers['chat-2'] && { savepw }),
		...(answers['chat-4'] && { ssh }),
	}
}

const serverCommands = {
	help: () => help([
		['run [file]', 'run a script'],
		['exit', 'disconnect'],
	]),
	...fileCommands(serverFiles),
	run,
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

function fileCommands(allFiles) {
	const visible = () => allFiles.filter(({ when }) => !when || when(getGame()))
	const find = arg => visible().find(({ name }) => name === arg.toLowerCase())
	const missing = (word, arg) => `-${word}: ${arg}: No such file or directory`
	return {
		ls(arg) {
			if (!arg) {
				return visible().map(({ name }) => name).join('     ')
			}
			return find(arg)?.name || missing('ls', arg)
		},
		cat(arg) {
			const file = find(arg)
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
	if (getGame().answers['chat-5']) {
		return `-ssh: ${arg}: connection refused`
	}
	if (getGame().trustedServer) {
		return connect()
	}
	return {
		output: `Mash has never seen ${SERVER} before.\nIf you trust it, it can also connect to you.\nTrust this server? (yes/no)`,
		session: { asking: true },
	}
}

function answerTrust(word) {
	if (word === 'yes' || word === 'y') {
		saveGame({ trustedServer: true })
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
	if (getGame().cleanup === 'run') {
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

function exit() {
	if (!getGame().cleanup) {
		saveGame({ cleanup: 'skipped' })
	}
	return { output: `Connection to ${SERVER} closed.`, session: {} }
}
