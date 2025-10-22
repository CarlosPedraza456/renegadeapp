// validators/isSeniorAgeLimit.ts
const isSeniorAgeLimit = function (node: any): boolean {
	const str = node.value

	if (!str) return true

	const today = new Date()
	const birthDate = new Date(str)
	const age = today.getFullYear() - birthDate.getFullYear()
	const month = today.getMonth() - birthDate.getMonth()
	const date = today.getDate() >= birthDate.getDate()

	if (month > 0 || (month === 0 && date)) return age >= 18

	return age < 75
}

// Define validation behaviors
isSeniorAgeLimit.skipEmpty = true
isSeniorAgeLimit.blocking = true

export default isSeniorAgeLimit
