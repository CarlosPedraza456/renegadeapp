const isCardNumber = function (node: any): boolean {
	const value = node.value

	if (!value) return true

	const normalized = value.replace(/\s+/g, '')

	const regex = /^\d{12,19}$/
	return regex.test(normalized)
}

isCardNumber.skipEmpty = true
isCardNumber.blocking = true

export default isCardNumber
