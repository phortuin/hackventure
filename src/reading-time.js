// How long it takes to read a text, in milliseconds
export default function readingTime(text) {
	const wordsPerSecond = 3.33 // 200wpm is reading average / 60
	return Math.max(text.split(' ').length / wordsPerSecond * 1000, 1000)
}
