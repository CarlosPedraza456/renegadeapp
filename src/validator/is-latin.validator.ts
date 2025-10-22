// validators/isLatin.ts
const isLatin = function (node: any): boolean {
	const value = node.value

	if (!value) return true

	// Regular expression to match Latin characters, spaces, digits, commas, and periods
	const regex = /^[a-zA-Z0-9 ,.'-]+$/
	return regex.test(value)
}

// Define validation behaviors
isLatin.skipEmpty = true
isLatin.blocking = true

export default isLatin
