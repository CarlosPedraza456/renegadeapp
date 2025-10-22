// validators/isAdult.ts
const isAdult = function (node: any): boolean {
	const str = node.value

	if (!str) return true

	const today = new Date()
	const birthDate = new Date(str)
	const age = today.getFullYear() - birthDate.getFullYear()
	const month = today.getMonth() - birthDate.getMonth()
	const date = today.getDate() >= birthDate.getDate()

	if (month > 0 || (month === 0 && date)) return age >= 18

	return age > 18
}

// Define validation behaviors
isAdult.skipEmpty = true
isAdult.blocking = true

export default isAdult
