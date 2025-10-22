const isCVV = function (node: any): boolean {
	const value = node.value

	if (!value) return true

	const regex = /^\d{3,4}$/
	return regex.test(value)
}

isCVV.skipEmpty = true
isCVV.blocking = true

export default isCVV
