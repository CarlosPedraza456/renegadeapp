import { isIBAN } from 'validator'

const isIBANCountry = (node: any) => {
	try {
		// Applying the validator library's logic with whitelist of supported countries
		return isIBAN(node.value, {
			whitelist: ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'CH', 'NO', 'IS', 'LI', 'GB']
		})
	} catch {
		return false
	}
}

// Override default behaviors (optional)
isIBANCountry.skipEmpty = true // Skip validation for empty fields

export default isIBANCountry
