import { isIBAN } from 'validator'

const isIBANValidator = (node: any) => {
	try {
		// Validate the input value as an IBAN
		return isIBAN(node.value?.replace(/[^a-zA-Z0-9]/g, ''))
	} catch {
		return false
	}
}

// Skip validation for empty values (optional)
isIBANValidator.skipEmpty = true

export default isIBANValidator
