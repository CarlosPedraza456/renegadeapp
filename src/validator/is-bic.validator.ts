import { isBIC } from 'validator'

const isBICValidator = (node: any) => {
	try {
		// Validate the input value as a BIC (Bank Identifier Code)
		return isBIC(node.value.replace(/[^a-zA-Z0-9]/g, ''))
	} catch {
		return false
	}
}

// Optional: Skip validation for empty values
isBICValidator.skipEmpty = true

export default isBICValidator
