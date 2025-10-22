import { isValidNumber, parsePhoneNumber } from 'libphonenumber-js'

const phoneNumber = function (node: any): boolean {
	const value = node.value

	if (!value) return true

	try {
		const response = parsePhoneNumber(value)

		if (!response) return false

		return response.isValid() && response.isPossible() && value?.[0] === '+' && isValidNumber(value)
	} catch (e) {
		return false
	}
}

// Define validation behaviors
phoneNumber.skipEmpty = true // Skip validation if field is empty
phoneNumber.blocking = true // Block form submission if validation fails

export default phoneNumber
